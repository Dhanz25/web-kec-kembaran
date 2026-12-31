'use strict';

require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const {
  pool,
  DB_SCHEMA,
  VILLAGE_BOUNDARY_TABLES,
  VILLAGE_LINE_TABLES,
  VILLAGE_BUILDING_TABLES,
  POI_TABLES,
  loadStaticVillageMeta,
  getSchemaCatalog,
  queryTableFeatures,
  normalizeProps,
  geomTo4326Expr,
  quoteIdent
} = require('./db/kembaran-postgis');

const app = express();
const PORT = parseInt(process.env.PORT || '8085', 10);
const HOST = process.env.HOST || '0.0.0.0';
const IS_SERVERLESS = Boolean(process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME);
const staticMeta = loadStaticVillageMeta();

app.disable('x-powered-by');
if (!IS_SERVERLESS) {
  app.use(compression());
}
app.use(cors());
app.use(express.json());

// Samakan prefix path bila dipanggil lewat Netlify Functions rewrite (/.netlify/functions/api/*)
app.use((req, _res, next) => {
  if (req.url && req.url.startsWith('/.netlify/functions/api')) {
    req.url = '/api' + req.url.slice('/.netlify/functions/api'.length);
    if (req.url === '/api') req.url = '/api/';
  }
  next();
});

// Lindungi file konfigurasi & server dari akses statis langsung
app.use((req, res, next) => {
  const reqPath = (req.path || '').toLowerCase();
  const blocked =
    reqPath === '/.env' ||
    reqPath === '/.env.example' ||
    reqPath === '/.gitignore' ||
    reqPath === '/render.yaml' ||
    reqPath === '/netlify.toml' ||
    reqPath === '/server.js' ||
    reqPath === '/package.json' ||
    reqPath === '/package-lock.json' ||
    reqPath.startsWith('/.git') ||
    reqPath.startsWith('/netlify/') ||
    reqPath.startsWith('/db/') ||
    reqPath.startsWith('/node_modules/');
  if (blocked) {
    return res.status(404).json({ ok: false, error: 'Not found' });
  }
  return next();
});

function formatDbError(err) {
  const msg = err && err.message ? err.message : 'Database error';
  const code = err && err.code ? err.code : '';
  let hint = 'Periksa koneksi PostgreSQL pada file .env.';
  if (msg.includes('client password must be a string')) {
    hint = 'DB_PASSWORD pada file .env masih kosong. Silakan isi password user postgres di file .env lalu restart server (npm start).';
  } else if (code === '28P01' || msg.includes('password authentication failed')) {
    hint = 'Password PostgreSQL salah atau tidak cocok pada DB_PASSWORD di file .env.';
  } else if (code === '3D000') {
    hint = 'Database tidak ditemukan. Pastikan DB_NAME di .env bernilai db_kembaran.';
  } else if (code === 'ECONNREFUSED') {
    hint = 'Server PostgreSQL belum aktif atau DB_HOST/DB_PORT tidak sesuai.';
  }
  return { ok: false, error: msg, code, hint };
}

function toFeatureCollection(features) {
  return { type: 'FeatureCollection', features };
}

function isWaterProps(props) {
  const ww = String((props && props.waterway) || '').toLowerCase();
  const nm = String((props && (props.name || props.NS)) || '').toLowerCase();
  return Boolean(ww) || nm.includes('kali') || nm.includes('sungai');
}

// Health check
app.get('/api/health', async (_req, res) => {
  try {
    const [verRes, catalog] = await Promise.all([
      pool.query('SELECT current_database() AS database, PostGIS_Version() AS postgis, NOW() AS server_time'),
      getSchemaCatalog(true)
    ]);
    const tbCount = Array.from(catalog.keys()).filter((n) => n.toLowerCase().startsWith('tb_')).length;
    res.set('Cache-Control', 'no-store');
    return res.json({
      ok: true,
      database: verRes.rows[0].database,
      postgis: verRes.rows[0].postgis,
      schema: DB_SCHEMA,
      tablesFound: tbCount,
      serverTime: verRes.rows[0].server_time
    });
  } catch (err) {
    return res.status(503).json(formatDbError(err));
  }
});

// Helper query paralel kelompok tabel
async function queryGroup(catalog, specs) {
  const results = await Promise.all(
    specs.map((sp) => queryTableFeatures(catalog, sp.table, { defaultDesa: sp.desa || sp.defaultDesa }))
  );
  return results.flat();
}

// Hitung luas & bangun array ringkasan 16 desa langsung dari PostGIS tb_ds*
async function loadVillagesBundle(catalog) {
  const staticByName = new Map(
    staticMeta.villages.map((v) => [v.name.toLowerCase(), v])
  );

  const perVillageResults = await Promise.all(
    VILLAGE_BOUNDARY_TABLES.map(async (item) => {
      const feats = await queryTableFeatures(catalog, item.table, { defaultDesa: item.desa });
      return { spec: item, feats };
    })
  );

  const boundaryFeatures = [];
  const villagesSummary = [];

  // Hitung bangunan per desa cepat dari tabel tb_poly_* tanpa tarik geometri
  const buildingCountMap = new Map();
  await Promise.all(
    VILLAGE_BUILDING_TABLES.map(async (item) => {
      const exists = catalog.has(item.table) || Array.from(catalog.keys()).some((k) => k.toLowerCase() === item.table.toLowerCase());
      if (!exists) return;
      const exact = catalog.get(item.table)?.exactName || item.table;
      try {
        const cntRes = await pool.query(`SELECT COUNT(*)::int AS cnt FROM "${DB_SCHEMA}"."${exact}"`);
        buildingCountMap.set(item.desa.toLowerCase(), cntRes.rows[0].cnt);
      } catch (_e) {
        // Lewati jika tabel belum ada
      }
    })
  );

  for (const { spec, feats } of perVillageResults) {
    const base = staticByName.get(spec.desa.toLowerCase()) || {
      name: spec.desa,
      kdepum: '',
      luasKm2: 0,
      luasHa: 0,
      penduduk: 0,
      pendudukLaki: 0,
      pendudukPerempuan: 0,
      color: '#14b8a6',
      hasDetailedGis: true,
      hasRtRw: spec.desa === 'Kramat',
      detailBadge: 'Wilayah Desa',
      karakter: `Wilayah Desa ${spec.desa}, Kecamatan Kembaran.`,
      tags: []
    };

    const ft = feats[0];
    if (ft) {
      if (!ft.properties.NAMOBJ) ft.properties.NAMOBJ = spec.desa;
      boundaryFeatures.push(ft);
    }

    const p = (ft && ft.properties) || {};
    const penduduk = Number(p.Penduduk) > 0 ? Number(p.Penduduk) : base.penduduk;
    const pendudukLaki = Number(p.Penduduk_L) > 0 ? Number(p.Penduduk_L) : base.pendudukLaki;
    const pendudukPerempuan = Number(p.Penduduk_P) > 0 ? Number(p.Penduduk_P) : base.pendudukPerempuan;
    const luasKm2 = Number(p.Luas_Km2 || p.LUASWH) > 0 ? Number(p.Luas_Km2 || p.LUASWH) : base.luasKm2;
    const luasHa = Number(p.Luas_Ha) > 0 ? Number(p.Luas_Ha) : Number((luasKm2 * 100).toFixed(2));
    const bldgCnt = buildingCountMap.get(spec.desa.toLowerCase());

    villagesSummary.push({
      ...base,
      name: p.NAMOBJ || base.name,
      kdepum: p.KDEPUM || base.kdepum,
      luasKm2: Number(luasKm2.toFixed(2)),
      luasHa: Number(luasHa.toFixed(2)),
      penduduk,
      pendudukLaki,
      pendudukPerempuan,
      buildingCount: typeof bldgCnt === 'number' ? bldgCnt : undefined
    });
  }

  return {
    batasDesa: toFeatureCollection(boundaryFeatures),
    villages: villagesSummary
  };
}

// Endpoint bootstrap utama: seluruh peta (kecuali 22rb bangunan yang di-load on-demand) + metadata desa real-time
app.get('/api/bootstrap', async (_req, res) => {
  try {
    const catalog = await getSchemaCatalog();

    const [
      villagesBundle,
      rwFeats,
      rtFeats,
      lahanPem,
      lahanKes,
      lahanLap,
      lahanKub,
      jalanDesa,
      jalanRW,
      jalanRT,
      sungaiKramat,
      irigasiKramat,
      villageLines,
      ...poiLists
    ] = await Promise.all([
      loadVillagesBundle(catalog),
      queryTableFeatures(catalog, 'tb_rwkramat', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_wilayahrt', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_wilayahpemerintahan', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_wilayahkesehatan', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_wilayahlapangan', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_wilayahkuburan', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_jalandesa', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_jalanrw', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_jalanrt', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_sungai', { defaultDesa: 'Kramat' }),
      queryTableFeatures(catalog, 'tb_irigasi', { defaultDesa: 'Kramat' }),
      queryGroup(catalog, VILLAGE_LINE_TABLES),
      ...POI_TABLES.map((pt) =>
        queryTableFeatures(catalog, pt.table, { defaultDesa: pt.defaultDesa })
      )
    ]);

    const poi = {};
    POI_TABLES.forEach((pt, idx) => {
      poi[pt.key] = toFeatureCollection(poiLists[idx]);
    });

    const roadsLain = [];
    const waterLain = [];
    for (const ft of villageLines) {
      if (isWaterProps(ft.properties)) {
        waterLain.push(ft);
      } else {
        roadsLain.push(ft);
      }
    }

    res.set('Cache-Control', 'no-store');
    return res.json({
      ok: true,
      source: 'postgis',
      database: process.env.DB_NAME || 'db_kembaran',
      villages: villagesBundle.villages,
      layers: {
        batasDesa: villagesBundle.batasDesa,
        rw: toFeatureCollection(rwFeats),
        rt: toFeatureCollection(rtFeats),
        lahanUmum: toFeatureCollection([...lahanPem, ...lahanKes, ...lahanLap, ...lahanKub]),
        jalanDesa: toFeatureCollection(jalanDesa),
        jalanRW: toFeatureCollection(jalanRW),
        jalanRT: toFeatureCollection(jalanRT),
        jalanDesaLain: toFeatureCollection(roadsLain),
        sungai: toFeatureCollection([...sungaiKramat, ...irigasiKramat, ...waterLain]),
        poi
      }
    });
  } catch (err) {
    return res.status(503).json(formatDbError(err));
  }
});

// Lazy-load bangunan (tb_poly_*) berdasarkan desa ATAU bounding box peta aktif di PostGIS
app.get('/api/layers/bangunan', async (req, res) => {
  try {
    const catalog = await getSchemaCatalog();
    const desaParam = String(req.query.desa || '').trim().toLowerCase();
    const bboxParam = String(req.query.bbox || '').trim();

    let bbox = null;
    if (bboxParam) {
      const nums = bboxParam.split(',').map(Number);
      if (nums.length === 4 && nums.every(Number.isFinite)) {
        bbox = nums;
      }
    }

    if (IS_SERVERLESS && !desaParam && !bbox) {
      return res.status(400).json({
        ok: false,
        error: 'Parameter desa atau bbox wajib diisi saat mengakses endpoint bangunan.'
      });
    }

    const targets = desaParam
      ? VILLAGE_BUILDING_TABLES.filter((t) => t.desa.toLowerCase() === desaParam)
      : VILLAGE_BUILDING_TABLES;

    const lists = await Promise.all(
      targets.map((t) => queryTableFeatures(catalog, t.table, { defaultDesa: t.desa, bbox }))
    );

    res.set('Cache-Control', 'no-store');
    return res.json({
      ok: true,
      type: 'FeatureCollection',
      features: lists.flat()
    });
  } catch (err) {
    return res.status(503).json(formatDbError(err));
  }
});

// Pencarian langsung via PostgreSQL (POI + jalan + sungai)
app.get('/api/search', async (req, res) => {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json({ ok: true, results: [] });

    const catalog = await getSchemaCatalog();
    const likePattern = `%${q}%`;
    const hits = [];

    await Promise.all(
      POI_TABLES.map(async (pt) => {
        const meta = catalog.get(pt.table) || Array.from(catalog.values()).find((v) => v.exactName.toLowerCase() === pt.table.toLowerCase());
        if (!meta) return;
        const conds = ['nama', 'alamat', 'desa', 'jenis']
          .filter((c) => meta.cols && meta.cols.has(c))
          .map((c) => `COALESCE(${quoteIdent(c)}, '') ILIKE $1`);
        if (!conds.length) return;
        const g4326 = geomTo4326Expr(meta.geomCol, meta.srid);
        const sql = `
          SELECT ST_AsGeoJSON(${g4326}, 6)::json AS geometry,
                 (to_jsonb(t) - '${meta.geomCol.replace(/'/g, "''")}') AS props
          FROM ${quoteIdent(DB_SCHEMA)}.${quoteIdent(meta.exactName)} t
          WHERE ${conds.join(' OR ')}
          LIMIT 10
        `;
        const { rows } = await pool.query(sql, [likePattern]);
        for (const r of rows) {
          const props = normalizeProps(r.props, pt.defaultDesa ? { Desa: pt.defaultDesa } : null);
          if (props.Desa && !props._desa) props._desa = props.Desa;
          hits.push({
            category: pt.key,
            feature: {
              type: 'Feature',
              geometry: r.geometry,
              properties: props
            }
          });
        }
      })
    );

    res.set('Cache-Control', 'no-store');
    return res.json({ ok: true, results: hits.slice(0, 25) });
  } catch (err) {
    return res.status(503).json(formatDbError(err));
  }
});

// Static frontend files
app.use(express.static(__dirname, { index: 'index.html' }));

if (require.main === module) {
  const httpServer = app.listen(PORT, HOST, async () => {
    console.log(`Server WebGIS Kembaran aktif di http://localhost:${PORT}`);
    console.log(`Mode Peta Layar Penuh: http://localhost:${PORT}/peta.html`);
    try {
      const r = await pool.query('SELECT current_database() AS db, PostGIS_Version() AS pgis');
      console.log(`PostGIS terhubung: ${r.rows[0].db} (${r.rows[0].pgis})`);
    } catch (err) {
      const info = formatDbError(err);
      console.error(`Peringatan koneksi DB: ${info.hint} [${info.error}]`);
    }
  });

  httpServer.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} sudah dipakai proses lain. Ubah PORT pada file .env (misal PORT=8090) lalu jalankan npm start lagi.`);
    } else {
      console.error('Server error:', err);
    }
    process.exit(1);
  });
}

module.exports = app;
