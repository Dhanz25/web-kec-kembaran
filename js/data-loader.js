/**
 * Loader Data Dual-Mode WebGIS Kecamatan Kembaran
 * - Saat diakses lewat server HTTP/HTTPS (Node.js + PostGIS): membaca data real-time dari /api/bootstrap & /api/layers/bangunan
 * - Saat dibuka langsung via file:// (offline): memuat layer lokal layers/*.js sebagai cadangan
 */
(function (global) {
  'use strict';

  var STATIC_LAYER_SCRIPTS = [
    'layers/WilayahRT_1.js',
    'layers/WilayahRW_2.js',
    'layers/WilayahDesaKramat_3.js',
    'layers/Bangunan_4.js',
    'layers/DesaPurwodadi_poly_5.js',
    'layers/DesaPurwodadi_line_6.js',
    'layers/DesaPurwodadi_7.js',
    'layers/DesaKarangtengah_poly_8.js',
    'layers/DesaKarangtengah_line_9.js',
    'layers/DesaKarangTengah_10.js',
    'layers/DesaSambengKulon_poly_11.js',
    'layers/DesaSambengKulon_line_12.js',
    'layers/DesaSambengKulon_13.js',
    'layers/DesaSambengWetan_poly_14.js',
    'layers/DesaSambengWetan_line_15.js',
    'layers/DesaSambengWetan_16.js',
    'layers/KecamatanKembaran_17.js',
    'layers/WilayahKuburan_18.js',
    'layers/WilayahLapangan_19.js',
    'layers/WilayahKesehatan_20.js',
    'layers/WilayahPemerintahan_21.js',
    'layers/irigasi_22.js',
    'layers/sungai_23.js',
    'layers/JalanRT_24.js',
    'layers/JalanRW_25.js',
    'layers/JalanDesa_26.js',
    'layers/PointRumah_27.js',
    'layers/PointTempatIbadah_28.js',
    'layers/PointKuliner_29.js',
    'layers/PointJasa_30.js',
    'layers/PointWisata_31.js',
    'layers/PointPeternakan_32.js',
    'layers/PointPerbelanjaan_33.js',
    'layers/PointPendidikan_34.js',
    'layers/PointPemerintahan_35.js',
    'layers/PointKesehatan_36.js',
    'layers/PointLapangan_37.js',
    'layers/PointKuburan_38.js',
    'layers/PointWilayahDesaLain_39.js',
    'layers/DesaLain_bangunan_40.js',
    'layers/DesaLain_line_41.js',
    'layers/DesaLain_lahan_42.js'
  ];

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Gagal memuat ' + src)); };
      document.head.appendChild(s);
    });
  }

  function loadStaticLayersSequentially() {
    return Promise.all(STATIC_LAYER_SCRIPTS.map(loadScript)).then(function () {
      return { mode: 'static' };
    });
  }

  function loadKembaranMapData() {
    if (global.location && global.location.protocol === 'file:') {
      return loadStaticLayersSequentially();
    }
    return fetch('/api/bootstrap', { cache: 'no-store' })
      .then(function (res) {
        return res.json().then(function (json) {
          if (res.ok && json && json.ok) {
            return { mode: 'postgis', payload: json };
          }
          return {
            mode: 'db-error',
            error: (json && json.error) || ('HTTP ' + res.status),
            hint: (json && json.hint) || 'Periksa konfigurasi database PostgreSQL di file .env.'
          };
        });
      })
      .catch(function (err) {
        return {
          mode: 'db-error',
          error: err && err.message ? err.message : 'Gagal menghubungi server API /api/bootstrap',
          hint: 'Pastikan server Node.js berjalan (npm start) dan database db_kembaran aktif.'
        };
      });
  }

  function fetchKembaranBuildings(opts) {
    opts = opts || {};
    var qs = [];
    if (opts.desa) qs.push('desa=' + encodeURIComponent(opts.desa));
    if (opts.bbox && opts.bbox.length === 4) {
      qs.push('bbox=' + opts.bbox.map(function (n) { return Number(n).toFixed(6); }).join(','));
    }
    var url = '/api/layers/bangunan' + (qs.length ? '?' + qs.join('&') : '');
    return fetch(url, { cache: 'no-store' })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (!json || !json.ok) {
          throw new Error((json && json.error) || 'Gagal mengambil data bangunan PostGIS');
        }
        return json;
      });
  }

  function syncKembaranDataFromPayload(payload) {
    var data = global.KEMBARAN_DATA;
    if (!data || !payload || !Array.isArray(payload.villages) || !payload.villages.length) return;

    var liveMap = {};
    payload.villages.forEach(function (v) {
      liveMap[v.name.toLowerCase()] = v;
    });

    var sumPop = 0;
    var sumL = 0;
    var sumP = 0;
    var sumKm2 = 0;

    data.villages.forEach(function (v) {
      var lv = liveMap[v.name.toLowerCase()];
      if (!lv) return;
      if (typeof lv.penduduk === 'number' && lv.penduduk > 0) v.penduduk = lv.penduduk;
      if (typeof lv.pendudukLaki === 'number' && lv.pendudukLaki > 0) v.pendudukLaki = lv.pendudukLaki;
      if (typeof lv.pendudukPerempuan === 'number' && lv.pendudukPerempuan > 0) v.pendudukPerempuan = lv.pendudukPerempuan;
      if (typeof lv.luasKm2 === 'number' && lv.luasKm2 > 0) v.luasKm2 = lv.luasKm2;
      if (typeof lv.luasHa === 'number' && lv.luasHa > 0) v.luasHa = lv.luasHa;
      if (lv.kdepum) v.kdepum = lv.kdepum;
      if (typeof lv.buildingCount === 'number') v.buildingCount = lv.buildingCount;

      sumPop += Number(v.penduduk || 0);
      sumL += Number(v.pendudukLaki || 0);
      sumP += Number(v.pendudukPerempuan || 0);
      sumKm2 += Number(v.luasKm2 || 0);
    });

    if (sumKm2 > 0) data.kecamatan.luasGisKm2 = Number(sumKm2.toFixed(2));
    if (sumPop > 0 && sumL > 0 && sumP > 0) {
      data.kecamatan.pendudukTotal = sumPop;
      data.kecamatan.pendudukLaki = sumL;
      data.kecamatan.pendudukPerempuan = sumP;
    }
  }

  function renderKembaranDbBanner(containerEl, statusObj, onRetry) {
    if (!containerEl) return;
    if (!statusObj || statusObj.mode === 'static' || statusObj.mode === 'postgis') {
      containerEl.innerHTML = '';
      return;
    }
    if (statusObj.mode === 'db-error') {
      containerEl.innerHTML =
        '<div class="db-status-bar is-error">' +
          '<div class="db-status-left">' +
            '<i class="fas fa-exclamation-triangle"></i>' +
            '<div>' +
              '<strong>Koneksi PostgreSQL (<code>db_kembaran</code>) Belum Terhubung</strong>' +
              '<div style="font-size:0.78rem;opacity:0.9">' +
                String(statusObj.hint || '') + ' (' + String(statusObj.error || '') + ')' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="db-refresh-pill" data-db-retry>' +
            '<i class="fas fa-sync-alt"></i> Coba Lagi' +
          '</button>' +
        '</div>';
    }
    var btn = containerEl.querySelector('[data-db-retry]');
    if (btn && typeof onRetry === 'function') {
      btn.addEventListener('click', onRetry);
    }
  }

  global.loadKembaranMapData = loadKembaranMapData;
  global.fetchKembaranBuildings = fetchKembaranBuildings;
  global.syncKembaranDataFromPayload = syncKembaranDataFromPayload;
  global.renderKembaranDbBanner = renderKembaranDbBanner;
})(window);
