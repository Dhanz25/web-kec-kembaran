'use strict';

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

const DB_SCHEMA = (process.env.DB_SCHEMA || 'public').replace(/[^a-zA-Z0-9_]/g, '') || 'public';

function buildPool() {
  const connStr = (process.env.DATABASE_URL || '').trim();
  const useSsl = String(process.env.DB_SSL || '').toLowerCase() === 'true';
  const sslOpt = useSsl ? { rejectUnauthorized: false } : false;

  if (connStr) {
    const needsSsl = useSsl || /sslmode=(require|verify-full|verify-ca)/i.test(connStr);
    return new Pool({
      connectionString: connStr,
      ssl: needsSsl ? { rejectUnauthorized: false } : false,
      max: 12,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 15000
    });
  }

  return new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME || 'db_kembaran',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    ssl: sslOpt,
    max: 12,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000
  });
}

const pool = buildPool();
pool.on('error', (err) => {
  console.error('PostgreSQL pool idle error:', err && err.message ? err.message : err);
});

// Pemetaan persis 70 tabel spasial di PostgreSQL db_kembaran
const VILLAGE_BOUNDARY_TABLES = [
  { desa: 'Ledug', table: 'tb_dsLedug' },
  { desa: 'Bantarwuni', table: 'tb_dsbantarwuni' },
  { desa: 'Bojongsari', table: 'tb_dsbojongsari' },
  { desa: 'Dukuhwaluh', table: 'tb_dsdukuhwaluh' },
  { desa: 'Karangsari', table: 'tb_dskarangsari' },
  { desa: 'Karangsoka', table: 'tb_dskarangsoka' },
  { desa: 'Karang Tengah', table: 'tb_dskarangtengah' },
  { desa: 'Kembaran', table: 'tb_dskembaran' },
  { desa: 'Kramat', table: 'tb_dskramat' },
  { desa: 'Linggasari', table: 'tb_dslinggasari' },
  { desa: 'Pliken', table: 'tb_dspliken' },
  { desa: 'Purbadana', table: 'tb_dspurbadana' },
  { desa: 'Purwodadi', table: 'tb_dspurwodadi' },
  { desa: 'Sambeng Kulon', table: 'tb_dssambengkulon' },
  { desa: 'Sambeng Wetan', table: 'tb_dssambengwetan' },
  { desa: 'Tambaksari Kidul', table: 'tb_dstambaksarikidul' }
];

const VILLAGE_LINE_TABLES = [
  { desa: 'Bantarwuni', table: 'tb_line_bantarwuni' },
  { desa: 'Bojongsari', table: 'tb_line_bojongsari' },
  { desa: 'Linggasari', table: 'tb_line_desalinggasari' },
  { desa: 'Dukuhwaluh', table: 'tb_line_dukuhwaluh' },
  { desa: 'Karangsari', table: 'tb_line_karangsari' },
  { desa: 'Karangsoka', table: 'tb_line_karangsoka' },
  { desa: 'Karang Tengah', table: 'tb_line_karangtengah' },
  { desa: 'Kembaran', table: 'tb_line_kembaran' },
  { desa: 'Ledug', table: 'tb_line_ledug' },
  { desa: 'Pliken', table: 'tb_line_pliken' },
  { desa: 'Purbadana', table: 'tb_line_purbadana' },
  { desa: 'Purwodadi', table: 'tb_line_purwodadi' },
  { desa: 'Sambeng Kulon', table: 'tb_line_sambengkulon' },
  { desa: 'Sambeng Wetan', table: 'tb_line_sambengwetan' },
  { desa: 'Tambaksari Kidul', table: 'tb_line_tambaksarikidul' }
];

const VILLAGE_BUILDING_TABLES = [
  { desa: 'Bantarwuni', table: 'tb_poly_bantarwuni' },
  { desa: 'Bojongsari', table: 'tb_poly_bojongsari' },
  { desa: 'Linggasari', table: 'tb_poly_desalinggasari' },
  { desa: 'Purbadana', table: 'tb_poly_desapurbadana' },
  { desa: 'Dukuhwaluh', table: 'tb_poly_dukuhwaluh' },
  { desa: 'Karangsari', table: 'tb_poly_karangsari' },
  { desa: 'Karangsoka', table: 'tb_poly_karangsoka' },
  { desa: 'Karang Tengah', table: 'tb_poly_karangtengah' },
  { desa: 'Kembaran', table: 'tb_poly_kembaran' },
  { desa: 'Kramat', table: 'tb_poly_kramat' },
  { desa: 'Ledug', table: 'tb_poly_ledug' },
  { desa: 'Pliken', table: 'tb_poly_pliken' },
  { desa: 'Purwodadi', table: 'tb_poly_purwodadi' },
  { desa: 'Sambeng Kulon', table: 'tb_poly_sambengkulon' },
  { desa: 'Sambeng Wetan', table: 'tb_poly_sambengwetan' },
  { desa: 'Tambaksari Kidul', table: 'tb_poly_tambaksarikidul' }
];

const POI_TABLES = [
  { key: 'pemerintahan', table: 'tb_pemerintahan' },
  { key: 'kesehatan', table: 'tb_kesehatan' },
  { key: 'pendidikan', table: 'tb_pendidikan' },
  { key: 'ibadah', table: 'tb_tempatibadah' },
  { key: 'lapangan', table: 'tb_lapangan' },
  { key: 'kuburan', table: 'tb_kuburan' },
  { key: 'kuliner', table: 'tb_kuliner' },
  { key: 'belanja', table: 'tb_perbelanjaan' },
  { key: 'jasa', table: 'tb_jasa' },
  { key: 'wisata', table: 'tb_wisata' },
  { key: 'peternakan', table: 'tb_peternakan' },
  { key: 'rumah', table: 'tb_rumah', defaultDesa: 'Kramat' }
];

const PROP_KEY_MAP = {
  nama: 'Nama',
  desa: 'Desa',
  namobj: 'NAMOBJ',
  wadmkd: 'WADMKD',
  wadmkc: 'WADMKC',
  wadmkk: 'WADMKK',
  wadmpr: 'WADMPR',
  kdepum: 'KDEPUM',
  luaswh: 'LUASWH',
  luas_km2: 'Luas_Km2',
  luas_ha: 'Luas_Ha',
  luas_m2: 'Luas_m2',
  penduduk: 'Penduduk',
  penduduk_l: 'Penduduk_L',
  penduduk_p: 'Penduduk_P',
  namatempat: 'NamaTempat',
  jenis: 'Jenis',
  jenjang: 'Jenjang',
  kondisi: 'Kondisi',
  alamat: 'Alamat',
  notelp: 'NoTelp',
  email: 'Email',
  menu_utama: 'Menu_Utama',
  jam_buka: 'Jam_Buka',
  kisaran: 'Kisaran',
  keterangan: 'Keterangan',
  jmkeluarga: 'JmKeluarga',
  luas: 'Luas',
  lebar: 'Lebar',
  panjang: 'Panjang',
  surattanah: 'SuratTanah',
  kedalaman: 'Kedalaman',
  nj: 'NJ',
  lj: 'LJ',
  ns: 'NS',
  ks: 'KS',
  ji: 'JI',
  objectid: 'OBJECTID',
  fcode: 'FCODE',
  remark: 'REMARK',
  metadata: 'METADATA',
  srs_id: 'SRS_ID',
  kdbbps: 'KDBBPS',
  kdcbps: 'KDCBPS',
  kdcpum: 'KDCPUM',
  kdebps: 'KDEBPS',
  kdpbps: 'KDPBPS',
  kdpkab: 'KDPKAB',
  kdppum: 'KDPPUM',
  tipadm: 'TIPADM',
  wiadkc: 'WIADKC',
  wiadkk: 'WIADKK',
  wiadpr: 'WIADPR',
  wiadkd: 'WIADKD',
  uupp: 'UUPP',
  status: 'Status',
  shape_leng: 'SHAPE_Leng',
  shape_area: 'SHAPE_Area',
  long: 'Long',
  lat: 'Lat'
};

function quoteIdent(ident) {
  return '"' + String(ident).replace(/"/g, '""') + '"';
}

function normalizeProps(rowProps, extraProps) {
  const out = {};
  if (rowProps && typeof rowProps === 'object') {
    for (const [k, v] of Object.entries(rowProps)) {
      if (v === null || v === undefined || v === '') continue;
      if (k === 'gid' || k === 'fid') continue;
      const mapped = PROP_KEY_MAP[k.toLowerCase()] || k;
      out[mapped] = v;
    }
  }
  if (extraProps) {
    for (const [k, v] of Object.entries(extraProps)) {
      if (v !== null && v !== undefined && v !== '' && out[k] === undefined) {
        out[k] = v;
      }
    }
  }
  return out;
}

// Muat metadata statis js/kembaran-data.js sebagai baseline warna/penduduk bila tabel tb_ds* belum punya kolom penduduk
function loadStaticVillageMeta() {
  const candidates = [
    path.join(__dirname, '..', 'js', 'kembaran-data.js'),
    process.env.LAMBDA_TASK_ROOT ? path.join(process.env.LAMBDA_TASK_ROOT, 'js', 'kembaran-data.js') : '',
    path.join(process.cwd(), 'js', 'kembaran-data.js')
  ];
  const dataPath = candidates.find((p) => p && fs.existsSync(p));
  if (!dataPath) {
    throw new Error('Tidak menemukan file metadata js/kembaran-data.js');
  }
  const txt = fs.readFileSync(dataPath, 'utf8');
  const fn = new Function('window', txt + '; return window.KEMBARAN_DATA;');
  return fn({});
}

let cachedSchemaCatalog = null;

async function getSchemaCatalog(forceRefresh = false) {
  if (cachedSchemaCatalog && !forceRefresh) return cachedSchemaCatalog;
  const sql = `
    SELECT c.table_name::text AS table_name,
           MAX(CASE WHEN c.udt_name = 'geometry' THEN c.column_name::text END) AS geom_col,
           MAX(gc.srid) AS srid,
           array_agg(c.column_name::text ORDER BY c.ordinal_position) AS cols
    FROM information_schema.columns c
    LEFT JOIN public.geometry_columns gc
      ON gc.f_table_schema = c.table_schema
     AND gc.f_table_name = c.table_name
     AND gc.f_geometry_column = c.column_name
    WHERE c.table_schema = $1
    GROUP BY c.table_name
  `;
  const { rows } = await pool.query(sql, [DB_SCHEMA]);
  const map = new Map();
  for (const r of rows) {
    const parsedSrid = r.srid !== null && r.srid !== undefined ? parseInt(r.srid, 10) : 0;
    const rawCols = Array.isArray(r.cols)
      ? r.cols
      : typeof r.cols === 'string' && r.cols.startsWith('{') && r.cols.endsWith('}')
        ? r.cols.slice(1, -1).split(',').filter(Boolean)
        : [];
    map.set(r.table_name, {
      exactName: r.table_name,
      geomCol: r.geom_col || 'geom',
      srid: Number.isNaN(parsedSrid) ? 0 : parsedSrid,
      cols: new Set(rawCols)
    });
  }
  cachedSchemaCatalog = map;
  return map;
}

function resolveTableMeta(catalog, tableName) {
  if (catalog.has(tableName)) return catalog.get(tableName);
  const low = tableName.toLowerCase();
  for (const [k, v] of catalog.entries()) {
    if (k.toLowerCase() === low) return v;
  }
  return null;
}

function geomTo4326Expr(geomCol, _srid) {
  const qg = quoteIdent(geomCol);
  return `CASE WHEN ST_SRID(${qg}) = 0 THEN ST_SetSRID(${qg}, 4326) WHEN ST_SRID(${qg}) = 4326 THEN ${qg} ELSE ST_Transform(${qg}, 4326) END`;
}

async function queryTableFeatures(catalog, tableName, options = {}) {
  const meta = resolveTableMeta(catalog, tableName);
  if (!meta) return [];

  const qSchema = quoteIdent(DB_SCHEMA);
  const qTable = quoteIdent(meta.exactName);
  const qGeom = quoteIdent(meta.geomCol);
  const geom4326 = geomTo4326Expr(meta.geomCol, meta.srid);

  const whereParts = [`${qGeom} IS NOT NULL`, `NOT ST_IsEmpty(${qGeom})`];
  const params = [];

  if (options.bbox && options.bbox.length === 4) {
    const [minLon, minLat, maxLon, maxLat] = options.bbox;
    params.push(minLon, minLat, maxLon, maxLat);
    whereParts.push(
      `ST_Intersects(${geom4326}, ST_MakeEnvelope($1, $2, $3, $4, 4326))`
    );
  }

  const sql = `
    SELECT ST_AsGeoJSON(${geom4326}, 6)::json AS geometry,
           (to_jsonb(t) - '${meta.geomCol.replace(/'/g, "''")}') AS props
    FROM ${qSchema}.${qTable} t
    WHERE ${whereParts.join(' AND ')}
  `;

  const { rows } = await pool.query(sql, params);
  return rows.map((r) => {
    const extra = options.defaultDesa ? { Desa: options.defaultDesa, _desa: options.defaultDesa } : null;
    const props = normalizeProps(r.props, extra);
    if (props.Desa && !props._desa) props._desa = props.Desa;
    return {
      type: 'Feature',
      geometry: r.geometry,
      properties: props
    };
  });
}

module.exports = {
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
};
