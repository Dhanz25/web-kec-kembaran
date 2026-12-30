/**
 * Engine Peta Interaktif Kecamatan Kembaran (OpenLayers 10.7.0)
 * - Hanya 2 Peta Dasar bebas watermark: Peta Polos & Satelit
 * - Jumlah penduduk tiap desa tampil di kartu, inspektor, tooltip, dan popup
 * - Titik acuan Google Maps tersedia di SELURUH 16 desa (Kramat + 15 desa lainnya)
 * - Isolasi 1 desa saat fokus + zoom bertahap + warna RT hilang saat zoom bangunan
 */
(function (global) {
  'use strict';

  var formatGeoJSON = new ol.format.GeoJSON();

  var HOUSE_ICON_URI =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" fill="#ffffff">' +
        '<path d="M10 3L2.5 9.5H5V17h3.8v-4.5h2.4V17H15V9.5h2.5L10 3z"/>' +
      '</svg>'
    );

  // Ambang resolusi bertahap (meter/pixel)
  var RES_VILLAGE_DETAIL = 6.8;  // < 6.8 : Level Desa (RW, Jalan Utama, Titik Pemerintahan & Kesehatan)
  var RES_RT_LEVEL       = 4.2;  // < 4.2 : Level RT (RT berwarna, Pendidikan, Ibadah, Lapangan, TPU)
  var RES_ECONOMY_LEVEL  = 2.4;  // < 2.4 : Level Ekonomi (Kuliner, Pasar, Jasa, Wisata, Peternakan)
  var RES_BUILDING_LEVEL = 1.35; // < 1.35: Level Bangunan & Rumah (warna isi RT otomatis hilang)

  function hexToRgba(hex, alpha) {
    var clean = String(hex || '#14b8a6').replace('#', '');
    if (clean.length === 3) {
      clean = clean.split('').map(function (c) { return c + c; }).join('');
    }
    var num = parseInt(clean, 16);
    var r = (num >> 16) & 255;
    var g = (num >> 8) & 255;
    var b = num & 255;
    return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
  }

  function readFeaturesFromGeoJSON(raw, defaultDesa) {
    if (!raw || !raw.features) return [];
    var feats = formatGeoJSON.readFeatures(raw, {
      dataProjection: 'EPSG:4326',
      featureProjection: 'EPSG:3857'
    });
    feats.forEach(function (ft) {
      var d = ft.get('Desa') || defaultDesa || null;
      if (d) ft.set('_desa', d);
    });
    return feats;
  }

  function readLocalGeoJSON(globalVarName, defaultDesa) {
    return readFeaturesFromGeoJSON(global[globalVarName], defaultDesa);
  }

  function makeGeoJSONLayer(raw, options, filterFn) {
    var source = new ol.source.Vector();
    var feats = readFeaturesFromGeoJSON(raw, options.defaultDesa || null);
    if (filterFn) feats = feats.filter(filterFn);
    if (feats.length) source.addFeatures(feats);
    return new ol.layer.Vector(Object.assign({
      source: source,
      declutter: false
    }, options));
  }

  function makeTaggedVectorLayer(sourcesSpec, options, filterFn) {
    var source = new ol.source.Vector();
    sourcesSpec.forEach(function (spec) {
      var varName = typeof spec === 'string' ? spec : spec.varName;
      var desa = typeof spec === 'string' ? (options.defaultDesa || null) : spec.desa;
      var feats = readLocalGeoJSON(varName, desa);
      if (filterFn) feats = feats.filter(filterFn);
      if (feats.length) source.addFeatures(feats);
    });
    return new ol.layer.Vector(Object.assign({
      source: source,
      declutter: false
    }, options));
  }

  function formatFieldLabel(key) {
    var map = {
      NAMOBJ: 'Nama Desa',
      Desa: 'Desa',
      WADMKC: 'Kecamatan',
      WADMKK: 'Kabupaten',
      WADMPR: 'Provinsi',
      KDEPUM: 'Kode Kemendagri',
      LUASWH: 'Luas (km²)',
      Luas_Ha: 'Luas (Ha)',
      Penduduk: 'Jumlah Penduduk',
      Status: 'Status Batas',
      Nama: 'Nama Lokasi',
      NamaTempat: 'Nama Tempat',
      Alamat: 'Alamat',
      Jenis: 'Kategori / Jenis',
      Jenjang: 'Jenjang Pendidikan',
      NoTelp: 'Telepon / WA',
      Email: 'Email',
      Jam_Buka: 'Jam Operasional',
      Menu_Utama: 'Menu Utama',
      Kisaran: 'Kisaran Harga',
      Keterangan: 'Keterangan',
      Kondisi: 'Kondisi',
      SuratTanah: 'Status Tanah',
      Luas_m2: 'Luas Area (m²)',
      Luas: 'Luas',
      JmKeluarga: 'Jumlah KK',
      NJ: 'Nama Jalan',
      LJ: 'Lebar (m)',
      NS: 'Nama Sungai',
      KS: 'Kondisi Sungai',
      JI: 'Jaringan Irigasi',
      Kedalaman: 'Kedalaman (m)',
      Lebar: 'Lebar (m)',
      name: 'Nama Objek',
      amenity: 'Fasilitas',
      building: 'Tipe Bangunan',
      waterway: 'Aliran Air',
      Koordinat: 'Koordinat',
      Sumber: 'Sumber Data'
    };
    return map[key] || key;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPhone(raw) {
    if (!raw) return '';
    var s = String(raw).trim();
    if (/^[8]/.test(s)) s = '0' + s;
    return s;
  }

  function createKembaranMap(config) {
    var rootEl = typeof config.container === 'string'
      ? document.getElementById(config.container)
      : config.container;
    if (!rootEl) return null;

    var data = global.KEMBARAN_DATA;
    var villageMap = {};
    data.villages.forEach(function (v) {
      villageMap[v.name.toLowerCase()] = v;
    });

    var initialBm = config.defaultBasemap === 'esri_sat' ? 'esri_sat' : 'blank';
    var state = {
      selectedVillage: null,
      hoveredVillage: null,
      showVillageLabels: true,
      activeBasemap: initialBm,
      measureMode: null,
      legendVisible: false,
      isFullscreen: false
    };

    function isFeatureInActiveVillage(feature) {
      if (!state.selectedVillage) return true;
      var desa = feature.get('_desa');
      if (!desa) return true;
      return desa.toLowerCase() === state.selectedVillage.toLowerCase();
    }

    // ---------- 1. Basemaps: Hanya Peta Polos & Satelit (Tanpa OSM / Watermark) ----------
    var basemapSources = {
      blank: {
        label: 'Peta Polos',
        icon: 'fa-th-large',
        dark: false,
        layer: new ol.layer.Tile({
          visible: state.activeBasemap === 'blank'
        })
      },
      esri_sat: {
        label: 'Satelit',
        icon: 'fa-globe',
        dark: true,
        layer: new ol.layer.Tile({
          visible: state.activeBasemap === 'esri_sat',
          source: new ol.source.XYZ({
            url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            attributions: 'Citra Satelit &copy; Esri'
          })
        })
      }
    };

    var pgLayers = config.postgisData && config.postgisData.layers ? config.postgisData.layers : null;

    // ---------- 2. Vector Layers ----------
    var villageStyleCache = {};
    var lyrDesaKecamatanOpts = {
      zIndex: 5,
      visible: true,
      metaTitle: 'Batas 16 Desa',
      metaCategory: 'Administrasi',
      style: function (feature, resolution) {
        var name = feature.get('NAMOBJ') || '';
        var info = villageMap[name.toLowerCase()] || { color: '#14b8a6', penduduk: 0 };
        var isSelected = state.selectedVillage &&
          state.selectedVillage.toLowerCase() === name.toLowerCase();
        var isHovered = state.hoveredVillage &&
          state.hoveredVillage.toLowerCase() === name.toLowerCase();
        var isDark = basemapSources[state.activeBasemap].dark;
        var isZoomedIn = resolution < RES_VILLAGE_DETAIL;

        var fillAlpha = isZoomedIn ? 0 : (isDark ? 0.25 : 0.34);
        var strokeColor = isDark ? 'rgba(241,245,249,0.92)' : 'rgba(15,23,42,0.8)';
        var strokeWidth = 1.6;
        var textColor = isDark ? '#f8fafc' : '#0f172a';
        var haloColor = isDark ? 'rgba(9,17,28,0.92)' : 'rgba(255,255,255,0.96)';

        if (state.selectedVillage) {
          if (isSelected) {
            fillAlpha = isZoomedIn ? 0 : 0.26;
            strokeColor = '#e11d48';
            strokeWidth = 2.6;
          } else {
            fillAlpha = 0.03;
            strokeColor = isDark ? 'rgba(148,163,184,0.28)' : 'rgba(100,116,139,0.28)';
            strokeWidth = 0.9;
            textColor = isDark ? 'rgba(203,213,225,0.5)' : 'rgba(71,85,105,0.5)';
          }
        } else if (isHovered && !isZoomedIn) {
          fillAlpha = 0.48;
          strokeColor = '#0f967c';
          strokeWidth = 2.5;
        }

        var showLabel = state.showVillageLabels && resolution >= RES_RT_LEVEL && resolution < 50;
        var key = [name, fillAlpha, strokeColor, strokeWidth, showLabel, textColor].join('|');
        if (!villageStyleCache[key]) {
          villageStyleCache[key] = new ol.style.Style({
            fill: new ol.style.Fill({ color: hexToRgba(info.color, fillAlpha) }),
            stroke: new ol.style.Stroke({
              color: strokeColor,
              width: strokeWidth,
              lineDash: state.selectedVillage && !isSelected ? [4, 4] : undefined
            }),
            text: showLabel ? new ol.style.Text({
              text: name,
              font: (isSelected ? '800 12.5px' : '700 11.5px') + ' "Plus Jakarta Sans", "Segoe UI", sans-serif',
              fill: new ol.style.Fill({ color: textColor }),
              stroke: new ol.style.Stroke({ color: haloColor, width: 3.5 }),
              overflow: true
            }) : undefined
          });
        }
        return villageStyleCache[key];
      }
    };
    var lyrDesaKecamatan = pgLayers
      ? makeGeoJSONLayer(pgLayers.batasDesa, lyrDesaKecamatanOpts)
      : makeTaggedVectorLayer(['json_KecamatanKembaran_17'], lyrDesaKecamatanOpts);

    // RW (Tampil di zoom desa awal)
    var rwColors = {
      'RW 01': 'rgba(200, 230, 201, 0.72)',
      'RW 02': 'rgba(187, 222, 251, 0.72)',
      'RW 03': 'rgba(255, 224, 178, 0.72)'
    };
    var lyrRWOpts = {
      zIndex: 6,
      visible: true,
      defaultDesa: 'Kramat',
      maxResolution: RES_VILLAGE_DETAIL,
      minResolution: RES_RT_LEVEL,
      metaTitle: 'Batas RW',
      metaCategory: 'Administrasi',
      style: function (feature, resolution) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var label = feature.get('NamaTempat') || '';
        return new ol.style.Style({
          fill: new ol.style.Fill({ color: rwColors[label] || 'rgba(187,222,251,0.68)' }),
          stroke: new ol.style.Stroke({ color: '#0284c7', width: 1.4, lineDash: [5, 3] }),
          text: resolution < 6.4 ? new ol.style.Text({
            text: label,
            font: '700 11px "Plus Jakarta Sans", sans-serif',
            fill: new ol.style.Fill({ color: '#0f172a' }),
            stroke: new ol.style.Stroke({ color: '#ffffff', width: 3 })
          }) : undefined
        });
      }
    };
    var lyrRW = pgLayers
      ? makeGeoJSONLayer(pgLayers.rw, lyrRWOpts)
      : makeTaggedVectorLayer(['json_WilayahRW_2'], lyrRWOpts);

    // RT (Hilang warnanya saat zoom bangunan res < 1.35)
    var rtPalette = {
      'RT 01': 'rgba(186, 85, 220, 0.58)',
      'RT 02': 'rgba(102, 216, 186, 0.58)',
      'RT 03': 'rgba(133, 133, 248, 0.58)',
      'RT 04': 'rgba(73, 100, 153, 0.58)',
      'RT 05': 'rgba(101, 160, 196, 0.58)',
      'RT 06': 'rgba(76, 61, 146, 0.58)',
      'RT 07': 'rgba(133, 44, 57, 0.58)',
      'RT 08': 'rgba(134, 99, 230, 0.58)'
    };
    var lyrRTOpts = {
      zIndex: 7,
      visible: true,
      defaultDesa: 'Kramat',
      maxResolution: RES_RT_LEVEL,
      metaTitle: 'Batas RT',
      metaCategory: 'Administrasi',
      style: function (feature, resolution) {
        if (!isFeatureInActiveVillage(feature)) return null;
        if (resolution < RES_BUILDING_LEVEL) {
          return new ol.style.Style({
            stroke: new ol.style.Stroke({
              color: 'rgba(100, 116, 139, 0.45)',
              width: 1.0,
              lineDash: [5, 4]
            })
          });
        }
        var label = feature.get('NamaTempat') || '';
        return new ol.style.Style({
          fill: new ol.style.Fill({ color: rtPalette[label] || 'rgba(148,163,184,0.52)' }),
          stroke: new ol.style.Stroke({ color: 'rgba(51,65,85,0.75)', width: 0.8 }),
          text: resolution < 3.8 ? new ol.style.Text({
            text: label,
            font: '700 10.5px "Plus Jakarta Sans", sans-serif',
            fill: new ol.style.Fill({ color: '#0f172a' }),
            stroke: new ol.style.Stroke({ color: 'rgba(255,255,255,0.96)', width: 3 })
          }) : undefined
        });
      }
    };
    var lyrRT = pgLayers
      ? makeGeoJSONLayer(pgLayers.rt, lyrRTOpts)
      : makeTaggedVectorLayer(['json_WilayahRT_1'], lyrRTOpts);

    // Bangunan (Muncul saat res < RES_BUILDING_LEVEL; dalam mode PostGIS dimuat dinamis per desa/viewport)
    var lyrBangunanOpts = {
      zIndex: 8,
      visible: true,
      maxResolution: RES_BUILDING_LEVEL,
      metaTitle: 'Bangunan & Persil',
      metaCategory: 'Infrastruktur',
      style: function (feature) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var amenity = feature.get('amenity');
        var fill = 'rgba(189, 189, 189, 0.8)';
        var stroke = 'rgba(100, 116, 139, 0.85)';
        if (amenity === 'school' || amenity === 'college' || amenity === 'university') {
          fill = 'rgba(16, 185, 129, 0.65)';
          stroke = '#047857';
        } else if (amenity === 'place_of_worship') {
          fill = 'rgba(14, 165, 233, 0.65)';
          stroke = '#0369a1';
        } else if (amenity === 'hospital' || amenity === 'clinic') {
          fill = 'rgba(239, 68, 68, 0.6)';
          stroke = '#b91c1c';
        }
        return new ol.style.Style({
          fill: new ol.style.Fill({ color: fill }),
          stroke: new ol.style.Stroke({ color: stroke, width: 0.7 })
        });
      }
    };
    var lyrBangunan = pgLayers
      ? makeGeoJSONLayer({ type: 'FeatureCollection', features: [] }, lyrBangunanOpts)
      : makeTaggedVectorLayer([
          { varName: 'json_Bangunan_4', desa: 'Kramat' },
          { varName: 'json_DesaPurwodadi_poly_5', desa: 'Purwodadi' },
          { varName: 'json_DesaKarangtengah_poly_8', desa: 'Karang Tengah' },
          { varName: 'json_DesaSambengKulon_poly_11', desa: 'Sambeng Kulon' },
          { varName: 'json_DesaSambengWetan_poly_14', desa: 'Sambeng Wetan' },
          { varName: 'json_DesaLain_bangunan_40' }
        ], lyrBangunanOpts);

    var lyrFasilitasOpts = {
      zIndex: 9,
      visible: true,
      maxResolution: RES_VILLAGE_DETAIL,
      metaTitle: 'Lahan Fasilitas Umum',
      metaCategory: 'Infrastruktur',
      style: function (feature) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var nama = (feature.get('NamaTempat') || feature.get('Nama') || '').toLowerCase();
        var amenity = (feature.get('amenity') || '').toLowerCase();
        var fill = 'rgba(51, 160, 44, 0.55)';
        var stroke = '#166534';
        if (nama.indexOf('puskesmas') !== -1 || nama.indexOf('pkd') !== -1 || amenity === 'hospital') {
          fill = 'rgba(229, 115, 115, 0.6)';
          stroke = '#b91c1c';
        } else if (nama.indexOf('balai') !== -1 || amenity === 'college' || amenity === 'university' || amenity === 'school') {
          fill = 'rgba(59, 130, 246, 0.52)';
          stroke = '#1d4ed8';
        } else if (nama.indexOf('ibadah') !== -1 || amenity === 'place_of_worship') {
          fill = 'rgba(13, 148, 136, 0.52)';
          stroke = '#0f766e';
        } else if (nama.indexOf('tpu') !== -1 || nama.indexOf('makam') !== -1) {
          fill = 'rgba(250, 204, 21, 0.5)';
          stroke = '#a16207';
        }
        return new ol.style.Style({
          fill: new ol.style.Fill({ color: fill }),
          stroke: new ol.style.Stroke({ color: stroke, width: 1.0 })
        });
      }
    };
    var lyrFasilitasLahan = pgLayers
      ? makeGeoJSONLayer(pgLayers.lahanUmum, lyrFasilitasOpts)
      : makeTaggedVectorLayer([
          { varName: 'json_WilayahPemerintahan_21', desa: 'Kramat' },
          { varName: 'json_WilayahKesehatan_20', desa: 'Kramat' },
          { varName: 'json_WilayahLapangan_19', desa: 'Kramat' },
          { varName: 'json_WilayahKuburan_18', desa: 'Kramat' },
          { varName: 'json_DesaLain_lahan_42' }
        ], lyrFasilitasOpts);

    // Jaringan Jalan Seragam (2.0px) & Terisolasi Per Desa
    function makeUniformRoadStyle(colorHex) {
      return function (feature, resolution) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var label = feature.get('NJ') || feature.get('name') || '';
        return new ol.style.Style({
          stroke: new ol.style.Stroke({
            color: colorHex,
            width: 2.0,
            lineCap: 'round',
            lineJoin: 'round'
          }),
          text: (resolution < 3.6 && label) ? new ol.style.Text({
            text: label,
            placement: 'line',
            font: '600 9.5px "Plus Jakarta Sans", sans-serif',
            fill: new ol.style.Fill({ color: '#0f172a' }),
            stroke: new ol.style.Stroke({ color: 'rgba(255,255,255,0.96)', width: 2.6 }),
            maxAngle: Math.PI / 4
          }) : undefined
        });
      };
    }

    var osmLineSpecs = [
      { varName: 'json_DesaPurwodadi_line_6', desa: 'Purwodadi' },
      { varName: 'json_DesaKarangtengah_line_9', desa: 'Karang Tengah' },
      { varName: 'json_DesaSambengKulon_line_12', desa: 'Sambeng Kulon' },
      { varName: 'json_DesaSambengWetan_line_15', desa: 'Sambeng Wetan' },
      { varName: 'json_DesaLain_line_41' }
    ];

    function isWaterFeature(feature) {
      var ww = (feature.get('waterway') || '').toLowerCase();
      var nm = (feature.get('name') || '').toLowerCase();
      return !!ww || nm.indexOf('kali') !== -1 || nm.indexOf('sungai') !== -1;
    }

    var lyrJalanDesa = pgLayers
      ? makeGeoJSONLayer(pgLayers.jalanDesa, {
          zIndex: 13, visible: true, defaultDesa: 'Kramat', maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan Desa', style: makeUniformRoadStyle('#d84315')
        })
      : makeTaggedVectorLayer(['json_JalanDesa_26'], {
          zIndex: 13, visible: true, defaultDesa: 'Kramat', maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan Desa', style: makeUniformRoadStyle('#d84315')
        });

    var lyrJalanRW = pgLayers
      ? makeGeoJSONLayer(pgLayers.jalanRW, {
          zIndex: 12, visible: true, defaultDesa: 'Kramat', maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan RW', style: makeUniformRoadStyle('#f57c00')
        })
      : makeTaggedVectorLayer(['json_JalanRW_25'], {
          zIndex: 12, visible: true, defaultDesa: 'Kramat', maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan RW', style: makeUniformRoadStyle('#f57c00')
        });

    var lyrJalanRT = pgLayers
      ? makeGeoJSONLayer(pgLayers.jalanRT, {
          zIndex: 11, visible: true, defaultDesa: 'Kramat', maxResolution: RES_RT_LEVEL, metaTitle: 'Jalan RT', style: makeUniformRoadStyle('#64748b')
        })
      : makeTaggedVectorLayer(['json_JalanRT_24'], {
          zIndex: 11, visible: true, defaultDesa: 'Kramat', maxResolution: RES_RT_LEVEL, metaTitle: 'Jalan RT', style: makeUniformRoadStyle('#64748b')
        });

    var lyrJalanDesaLain = pgLayers
      ? makeGeoJSONLayer(pgLayers.jalanDesaLain, {
          zIndex: 11, visible: true, maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan Desa Lainnya', style: makeUniformRoadStyle('#e67e22')
        })
      : makeTaggedVectorLayer(osmLineSpecs, {
          zIndex: 11, visible: true, maxResolution: RES_VILLAGE_DETAIL, metaTitle: 'Jalan Desa Lainnya', style: makeUniformRoadStyle('#e67e22')
        }, function (f) { return !isWaterFeature(f); });

    var lyrSungaiOpts = {
      zIndex: 10,
      visible: true,
      maxResolution: RES_VILLAGE_DETAIL,
      metaTitle: 'Sungai & Irigasi',
      style: function (feature) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var isIrigasi = !!feature.get('JI');
        return new ol.style.Style({
          stroke: new ol.style.Stroke({
            color: isIrigasi ? '#38bdf8' : '#0284c7',
            width: isIrigasi ? 1.6 : 2.0
          })
        });
      }
    };
    var lyrSungai = pgLayers
      ? makeGeoJSONLayer(pgLayers.sungai, lyrSungaiOpts)
      : makeTaggedVectorLayer([
          { varName: 'json_sungai_23', desa: 'Kramat' },
          { varName: 'json_irigasi_22', desa: 'Kramat' }
        ], lyrSungaiOpts);
    if (!pgLayers) {
      osmLineSpecs.forEach(function (spec) {
        var waterFeats = readLocalGeoJSON(spec.varName, spec.desa).filter(isWaterFeature);
        if (waterFeats.length) lyrSungai.getSource().addFeatures(waterFeats);
      });
    }

    // Helper ikon titik kecil rapi + filter per desa
    function createCompactPoiStyleFn(circleColor, iconSrc, iconScale, radiusPx, minLabelRes) {
      var baseCircle = new ol.style.Circle({
        radius: radiusPx || 4.5,
        fill: new ol.style.Fill({ color: circleColor }),
        stroke: new ol.style.Stroke({ color: '#ffffff', width: 1.0 })
      });
      var baseIcon = new ol.style.Icon({
        src: iconSrc,
        scale: iconScale || 0.30,
        anchor: [0.5, 0.5]
      });
      return function (feature, resolution) {
        if (!isFeatureInActiveVillage(feature)) return null;
        var label = feature.get('Nama') || '';
        var showText = resolution < (minLabelRes || 2.2) && label;
        return [
          new ol.style.Style({ image: baseCircle }),
          new ol.style.Style({
            image: baseIcon,
            text: showText ? new ol.style.Text({
              text: label.length > 26 ? label.slice(0, 24) + '…' : label,
              font: '600 9px "Plus Jakarta Sans", sans-serif',
              textAlign: 'left',
              offsetX: (radiusPx || 4.5) + 4,
              fill: new ol.style.Fill({ color: '#0f172a' }),
              stroke: new ol.style.Stroke({ color: 'rgba(255,255,255,0.96)', width: 2.5 })
            }) : undefined
          })
        ];
      };
    }

    // Gabungkan PointWilayahDesaLain_39 ke kategori POI yang sesuai agar 16 desa memiliki titik acuan Google Maps
    function getExtraVillagePois(katKey) {
      return readLocalGeoJSON('json_PointWilayahDesaLain_39').filter(function (ft) {
        return ft.get('Kategori') === katKey;
      });
    }

    var poiDefs = [
      // Tahap 1 (Zoom Desa Awal < 6.8 + Pusat Wilayah tampil saat zoom >= 6.8 hanya jika diperlukan? Tetap bertahap < 8.5 untuk Pemerintahan agar acuan Google Maps tiap desa terlihat!)
      { key: 'pemerintahan', title: 'Pemerintahan & Pusat Desa', tierLabel: 'Zoom Desa', vars: ['json_PointPemerintahan_35'], color: '#1d4ed8', icon: 'styles/pemerintahan.svg', radius: 5.2, scale: 0.35, maxRes: 9.0, minLabelRes: 5.2, visible: true },
      { key: 'kesehatan', title: 'Kesehatan', tierLabel: 'Zoom Desa', vars: ['json_PointKesehatan_36'], color: '#dc2626', icon: 'styles/kesehatan.svg', radius: 5.2, scale: 0.35, maxRes: RES_VILLAGE_DETAIL, minLabelRes: 5.2, visible: true },

      // Tahap 2 (Zoom RT < 4.2): Fasilitas Pendidikan, Ibadah, Lapangan, TPU
      { key: 'pendidikan', title: 'Pendidikan', tierLabel: 'Zoom RT', vars: ['json_PointPendidikan_34'], color: '#16a34a', icon: 'styles/school.svg', radius: 4.5, scale: 0.30, maxRes: RES_RT_LEVEL, minLabelRes: 3.2, visible: true },
      { key: 'ibadah', title: 'Tempat Ibadah', tierLabel: 'Zoom RT', vars: ['json_PointTempatIbadah_28'], color: '#0f766e', icon: 'styles/masjid.svg', radius: 4.5, scale: 0.30, maxRes: RES_RT_LEVEL, minLabelRes: 2.5, visible: true },
      { key: 'lapangan', title: 'Lapangan', tierLabel: 'Zoom RT', vars: ['json_PointLapangan_37'], color: '#65a30d', icon: 'styles/lapangan.svg', radius: 4.5, scale: 0.30, maxRes: RES_RT_LEVEL, minLabelRes: 3.2, visible: true },
      { key: 'kuburan', title: 'TPU / Pemakaman', tierLabel: 'Zoom RT', vars: ['json_PointKuburan_38'], color: '#475569', icon: 'styles/kuburan.svg', radius: 4.2, scale: 0.28, maxRes: RES_RT_LEVEL, minLabelRes: 2.2, visible: true },

      // Tahap 3 (Zoom Dekat < 2.4): Ekonomi, Kuliner, Jasa, Wisata, Ternak
      { key: 'kuliner', title: 'Kuliner & Kafe', tierLabel: 'Zoom Dekat', vars: ['json_PointKuliner_29'], color: '#ea580c', icon: 'styles/kuliner.svg', radius: 4.2, scale: 0.28, maxRes: RES_ECONOMY_LEVEL, minLabelRes: 1.8, visible: true },
      { key: 'belanja', title: 'Pasar & Toko', tierLabel: 'Zoom Dekat', vars: ['json_PointPerbelanjaan_33'], color: '#d97706', icon: 'styles/shoping.svg', radius: 4.2, scale: 0.28, maxRes: RES_ECONOMY_LEVEL, minLabelRes: 1.8, visible: true },
      { key: 'jasa', title: 'Jasa & Usaha', tierLabel: 'Zoom Dekat', vars: ['json_PointJasa_30'], color: '#4f46e5', icon: 'styles/jasa.svg', radius: 4.2, scale: 0.28, maxRes: RES_ECONOMY_LEVEL, minLabelRes: 1.8, visible: true },
      { key: 'wisata', title: 'Wisata', tierLabel: 'Zoom Dekat', vars: ['json_PointWisata_31'], color: '#0284c7', icon: 'styles/pancing.svg', radius: 4.5, scale: 0.30, maxRes: RES_ECONOMY_LEVEL, minLabelRes: 2.2, visible: true },
      { key: 'peternakan', title: 'Peternakan', tierLabel: 'Zoom Dekat', vars: ['json_PointPeternakan_32'], color: '#b45309', icon: 'styles/warehouse.svg', radius: 4.2, scale: 0.28, maxRes: RES_ECONOMY_LEVEL, minLabelRes: 2.0, visible: true },

      // Tahap 4 (Zoom Bangunan < 1.35): Rumah Warga
      { key: 'rumah', title: 'Rumah Warga', tierLabel: 'Zoom Bangunan', vars: ['json_PointRumah_27'], color: '#f97316', icon: HOUSE_ICON_URI, radius: 4.2, scale: 0.28, maxRes: RES_BUILDING_LEVEL, minLabelRes: 1.25, visible: true }
    ];

    var poiLayers = {};
    poiDefs.forEach(function (def) {
      var layerOpts = {
        zIndex: 20,
        visible: def.visible,
        defaultDesa: 'Kramat',
        maxResolution: def.maxRes,
        metaTitle: def.title,
        metaColor: def.color,
        metaIcon: def.icon,
        style: createCompactPoiStyleFn(def.color, def.icon, def.scale, def.radius, def.minLabelRes)
      };
      var layer;
      if (pgLayers && pgLayers.poi && pgLayers.poi[def.key]) {
        layer = makeGeoJSONLayer(pgLayers.poi[def.key], layerOpts);
      } else {
        layer = makeTaggedVectorLayer(def.vars, layerOpts);
        var extras = getExtraVillagePois(def.key);
        if (extras.length) layer.getSource().addFeatures(extras);
      }
      poiLayers[def.key] = layer;
    });

    // ---------- 3. Highlight, Measure & Location Layers ----------
    var highlightSource = new ol.source.Vector();
    var lyrHighlight = new ol.layer.Vector({
      source: highlightSource,
      zIndex: 25,
      style: new ol.style.Style({
        stroke: new ol.style.Stroke({ color: '#f59e0b', width: 2.6 }),
        fill: new ol.style.Fill({ color: 'rgba(245, 158, 11, 0.16)' }),
        image: new ol.style.Circle({
          radius: 8,
          stroke: new ol.style.Stroke({ color: '#f59e0b', width: 2.2 }),
          fill: new ol.style.Fill({ color: 'rgba(245, 158, 11, 0.25)' })
        })
      })
    });

    var measureSource = new ol.source.Vector();
    var lyrMeasure = new ol.layer.Vector({
      source: measureSource,
      zIndex: 26,
      style: new ol.style.Style({
        fill: new ol.style.Fill({ color: 'rgba(20, 184, 154, 0.18)' }),
        stroke: new ol.style.Stroke({ color: '#0f967c', width: 2.0, lineDash: [6, 4] }),
        image: new ol.style.Circle({
          radius: 4.5,
          fill: new ol.style.Fill({ color: '#0f967c' }),
          stroke: new ol.style.Stroke({ color: '#fff', width: 1.5 })
        })
      })
    });

    var userLocationSource = new ol.source.Vector();
    var lyrUserLocation = new ol.layer.Vector({
      source: userLocationSource,
      zIndex: 27,
      style: new ol.style.Style({
        image: new ol.style.Circle({
          radius: 6.5,
          fill: new ol.style.Fill({ color: '#2563eb' }),
          stroke: new ol.style.Stroke({ color: '#ffffff', width: 2 })
        })
      })
    });

    var postgisTotalBuildings = 0;
    if (pgLayers) {
      data.villages.forEach(function (v) {
        if (typeof v.buildingCount === 'number') postgisTotalBuildings += v.buildingCount;
      });
    }

    // ---------- 4. Assemble Workbench DOM ----------
    var layerCounts = {
      jalan: lyrJalanDesa.getSource().getFeatures().length +
        lyrJalanRW.getSource().getFeatures().length +
        lyrJalanRT.getSource().getFeatures().length +
        lyrJalanDesaLain.getSource().getFeatures().length,
      sungai: lyrSungai.getSource().getFeatures().length,
      bangunan: pgLayers ? postgisTotalBuildings : lyrBangunan.getSource().getFeatures().length,
      lahan: lyrFasilitasLahan.getSource().getFeatures().length
    };
    rootEl.innerHTML = buildWorkbenchHtml(data, basemapSources, poiDefs, poiLayers, state, layerCounts);

    var mapStageEl = rootEl.querySelector('.gis-map-stage');
    var mapTarget = rootEl.querySelector('.gis-ol-canvas');
    var popupEl = rootEl.querySelector('.gis-popup');
    var popupBody = rootEl.querySelector('.gis-popup-body');
    var popupCloser = rootEl.querySelector('.gis-popup-closer');
    var tooltipEl = rootEl.querySelector('.gis-hover-tooltip');
    var coordEl = rootEl.querySelector('.gis-coord-pill');
    var measureBanner = rootEl.querySelector('.gis-measure-banner');
    var measureText = rootEl.querySelector('.gis-measure-result');
    var legendCard = rootEl.querySelector('.gis-legend-card');
    var activeChipEl = rootEl.querySelector('.gis-active-village-chip-text');

    if (mapStageEl) {
      mapStageEl.classList.toggle('is-blank-bg', state.activeBasemap === 'blank');
    }

    var allLayers = [
      basemapSources.blank.layer,
      basemapSources.esri_sat.layer,
      lyrDesaKecamatan,
      lyrRW,
      lyrRT,
      lyrBangunan,
      lyrFasilitasLahan,
      lyrSungai,
      lyrJalanDesaLain,
      lyrJalanRT,
      lyrJalanRW,
      lyrJalanDesa
    ];
    Object.keys(poiLayers).forEach(function (k) { allLayers.push(poiLayers[k]); });
    allLayers.push(lyrHighlight, lyrMeasure, lyrUserLocation);

    var initialExtent = lyrDesaKecamatan.getSource().getExtent();

    var attributionCtrl = new ol.control.Attribution({ collapsible: true, collapsed: true });
    var scaleSlotEl = rootEl.querySelector('.gis-scale-slot');
    var map = new ol.Map({
      target: mapTarget,
      layers: allLayers,
      controls: ol.control.defaults.defaults({
        zoom: false,
        rotate: false,
        attribution: false
      }).extend([
        new ol.control.ScaleLine({ units: 'metric', target: scaleSlotEl }),
        attributionCtrl
      ]),
      view: new ol.View({
        constrainResolution: false,
        maxZoom: 21,
        minZoom: 10
      })
    });

    function syncAttributionVisibility() {
      var el = attributionCtrl.element;
      if (el) el.style.display = state.activeBasemap === 'blank' ? 'none' : '';
    }
    syncAttributionVisibility();

    var targetZoomMemo = null;

    function refreshAllVectorLayers() {
      [
        lyrDesaKecamatan, lyrRW, lyrRT, lyrBangunan, lyrFasilitasLahan,
        lyrSungai, lyrJalanDesaLain, lyrJalanRT, lyrJalanRW, lyrJalanDesa
      ].forEach(function (l) { l.changed(); });
      Object.keys(poiLayers).forEach(function (k) { poiLayers[k].changed(); });
    }

    function fitKecamatan(animate) {
      targetZoomMemo = null;
      var view = map.getView();
      view.cancelAnimations();
      view.fit(initialExtent, {
        padding: [40, 40, 40, 40],
        duration: animate ? 500 : 0
      });
    }
    fitKecamatan(false);

    var popupOverlay = new ol.Overlay({
      element: popupEl,
      positioning: 'bottom-center',
      offset: [0, -10],
      autoPan: false
    });
    map.addOverlay(popupOverlay);

    function closePopup() {
      popupEl.style.display = 'none';
      popupOverlay.setPosition(undefined);
      highlightSource.clear();
    }
    popupCloser.addEventListener('click', closePopup);

    // ---------- 5. Search Index (Seluruh 16 Desa + Titik Lokasi Live) ----------
    var searchIndex = [];
    function rebuildSearchIndex() {
      searchIndex = [];
      lyrDesaKecamatan.getSource().getFeatures().forEach(function (f) {
        var name = f.get('NAMOBJ');
        var info = villageMap[name.toLowerCase()];
        searchIndex.push({
          type: 'Desa',
          title: 'Desa ' + name,
          sub: (info ? info.penduduk.toLocaleString('id-ID') + ' jiwa · ' : '') +
            'Luas ' + Number(f.get('LUASWH') || 0).toFixed(2) + ' km²',
          feature: f,
          layer: lyrDesaKecamatan,
          villageName: name
        });
      });

      poiDefs.forEach(function (def) {
        poiLayers[def.key].getSource().getFeatures().forEach(function (f) {
          var title = f.get('Nama');
          if (!title) return;
          var desaTag = f.get('_desa') ? 'Desa ' + f.get('_desa') + ' · ' : '';
          searchIndex.push({
            type: def.title,
            title: title,
            sub: desaTag + (f.get('Alamat') || f.get('Jenis') || def.title),
            feature: f,
            layer: poiLayers[def.key],
            layerKey: def.key
          });
        });
      });

      [lyrBangunan, lyrSungai, lyrJalanDesa, lyrJalanRW, lyrJalanRT, lyrJalanDesaLain].forEach(function (lyr) {
        lyr.getSource().getFeatures().forEach(function (f) {
          var nm = f.get('name') || f.get('NJ') || f.get('NS');
          if (!nm) return;
          searchIndex.push({
            type: lyr.get('metaTitle') || 'Lokasi',
            title: nm,
            sub: (f.get('_desa') ? 'Desa ' + f.get('_desa') + ' · ' : '') + (f.get('amenity') || f.get('waterway') || 'Infrastruktur Wilayah'),
            feature: f,
            layer: lyr
          });
        });
      });
    }
    rebuildSearchIndex();

    // Lazy-load bangunan PostGIS saat zoom bangunan (< RES_BUILDING_LEVEL)
    var loadedBuildingDesas = {};
    var lastBboxKey = '';
    var buildingLoading = false;

    function syncPostgisBuildings() {
      if (!pgLayers || typeof config.fetchBuildings !== 'function') return;
      if (!lyrBangunan.getVisible()) return;
      var res = map.getView().getResolution();
      if (typeof res !== 'number' || res >= RES_BUILDING_LEVEL) return;
      if (buildingLoading) return;

      if (state.selectedVillage) {
        var dvKey = state.selectedVillage.toLowerCase();
        if (loadedBuildingDesas[dvKey]) return;
        buildingLoading = true;
        config.fetchBuildings({ desa: state.selectedVillage })
          .then(function (fc) {
            var feats = readFeaturesFromGeoJSON(fc, state.selectedVillage);
            loadedBuildingDesas[dvKey] = true;
            lyrBangunan.getSource().clear();
            if (feats.length) lyrBangunan.getSource().addFeatures(feats);
          })
          .catch(function () {})
          .finally(function () { buildingLoading = false; });
      } else {
        var size = map.getSize();
        if (!size) return;
        var ext = map.getView().calculateExtent(size);
        var bbox = ol.proj.transformExtent(ext, 'EPSG:3857', 'EPSG:4326');
        var bboxKey = bbox.map(function (n) { return n.toFixed(4); }).join(',');
        if (bboxKey === lastBboxKey) return;
        lastBboxKey = bboxKey;
        buildingLoading = true;
        config.fetchBuildings({ bbox: bbox })
          .then(function (fc) {
            var feats = readFeaturesFromGeoJSON(fc, null);
            lyrBangunan.getSource().clear();
            if (feats.length) lyrBangunan.getSource().addFeatures(feats);
          })
          .catch(function () {})
          .finally(function () { buildingLoading = false; });
      }
    }

    map.on('moveend', syncPostgisBuildings);

    // ---------- 6. Village Selection & Inspector ----------
    function selectVillage(villageName, opts) {
      opts = opts || {};
      state.selectedVillage = villageName || null;
      refreshAllVectorLayers();

      var selectEl = rootEl.querySelector('#gis-village-select');
      if (selectEl) selectEl.value = villageName || '';

      rootEl.querySelectorAll('.gis-village-pill').forEach(function (btn) {
        btn.classList.toggle('active', btn.dataset.village === (villageName || ''));
      });

      if (!villageName) {
        activeChipEl.textContent = 'Semua Wilayah';
        if (opts.zoom !== false) fitKecamatan(true);
        renderVillageInspector(null);
        closePopup();
        if (typeof config.onVillageChange === 'function') config.onVillageChange(null);
        return;
      }

      activeChipEl.textContent = 'Desa ' + villageName;

      var targetFeature = lyrDesaKecamatan.getSource().getFeatures().find(function (f) {
        return (f.get('NAMOBJ') || '').toLowerCase() === villageName.toLowerCase();
      });

      if (targetFeature && opts.zoom !== false) {
        targetZoomMemo = null;
        var view = map.getView();
        view.cancelAnimations();
        var ext = targetFeature.getGeometry().getExtent();
        view.fit(ext, {
          padding: [130, 55, 50, 55],
          duration: 500,
          maxZoom: 15.8
        });
      }

      renderVillageInspector(villageName);
      if (typeof config.onVillageChange === 'function') config.onVillageChange(villageName);
    }

    function renderVillageInspector(villageName) {
      var box = rootEl.querySelector('.gis-village-info-card');
      if (!box) return;

      if (!villageName) {
        box.innerHTML =
          '<div class="gis-village-head">' +
            '<div>' +
              '<h4 class="gis-village-name">Kecamatan Kembaran</h4>' +
              '<div class="gis-village-code">Kode Kemendagri: ' + data.kecamatan.kodeKemendagri + '</div>' +
            '</div>' +
            '<span class="gis-badge">16 Desa</span>' +
          '</div>' +
          '<div class="gis-stats-mini">' +
            '<div class="gis-stat-box"><span>Total Penduduk</span><strong>' + data.kecamatan.pendudukTotal.toLocaleString('id-ID') + ' jiwa</strong></div>' +
            '<div class="gis-stat-box"><span>Luas Wilayah</span><strong>' + data.kecamatan.luasGisKm2 + ' km²</strong></div>' +
          '</div>' +
          '<p class="gis-village-desc" style="margin-bottom:0">Pilih salah satu desa melalui daftar di atas, akses cepat di bawah, atau klik langsung wilayah desa di peta.</p>' +
          '<div class="gis-download-bar">' +
            '<div class="gis-download-label"><i class="fas fa-download"></i> Unduh Data Kecamatan</div>' +
            '<div class="gis-btn-row">' +
              '<button type="button" class="gis-btn gis-btn-ghost" data-action="dl-all-csv"><i class="fas fa-file-csv"></i> Tabel 16 Desa</button>' +
              '<button type="button" class="gis-btn gis-btn-ghost" data-action="dl-all-geojson"><i class="fas fa-file-code"></i> Batas GeoJSON</button>' +
            '</div>' +
          '</div>';
        box.querySelector('[data-action="dl-all-csv"]').addEventListener('click', downloadAllVillagesCSV);
        box.querySelector('[data-action="dl-all-geojson"]').addEventListener('click', downloadAllVillagesGeoJSON);
        return;
      }

      var info = villageMap[villageName.toLowerCase()] || {
        name: villageName,
        kdepum: '33.02.20',
        luasKm2: 0,
        luasHa: 0,
        penduduk: 0,
        pendudukLaki: 0,
        pendudukPerempuan: 0,
        detailBadge: 'Wilayah Desa',
        karakter: 'Wilayah administrasi resmi Kecamatan Kembaran, Kabupaten Banyumas.',
        tags: ['Batas Resmi']
      };

      var kepadatan = info.luasKm2 > 0 ? Math.round(info.penduduk / info.luasKm2) : 0;
      var targetFeature = lyrDesaKecamatan.getSource().getFeatures().find(function (f) {
        return (f.get('NAMOBJ') || '').toLowerCase() === info.name.toLowerCase();
      });
      var centerLonLat = targetFeature
        ? ol.proj.toLonLat(ol.extent.getCenter(targetFeature.getGeometry().getExtent()))
        : [data.kecamatan.koordinat.lon, data.kecamatan.koordinat.lat];
      var gmapsVillageUrl = 'https://www.google.com/maps/search/?api=1&query=' +
        centerLonLat[1].toFixed(6) + ',' + centerLonLat[0].toFixed(6);

      box.innerHTML =
        '<div class="gis-village-head">' +
          '<div>' +
            '<h4 class="gis-village-name">Desa ' + escapeHtml(info.name) + '</h4>' +
            '<div class="gis-village-code">KDEPUM: ' + escapeHtml(info.kdepum) + '</div>' +
          '</div>' +
          '<span class="gis-badge ' + (info.hasDetailedGis ? '' : 'amber') + '">' + escapeHtml(info.detailBadge) + '</span>' +
        '</div>' +
        '<div class="gis-stats-mini">' +
          '<div class="gis-stat-box full"><span>Jumlah Penduduk</span><strong>' + info.penduduk.toLocaleString('id-ID') + ' jiwa</strong> <small style="color:var(--muted)">(L: ' + info.pendudukLaki.toLocaleString('id-ID') + ' · P: ' + info.pendudukPerempuan.toLocaleString('id-ID') + ')</small></div>' +
          '<div class="gis-stat-box"><span>Luas Wilayah</span><strong>' + info.luasKm2.toFixed(2) + ' km² (' + info.luasHa.toFixed(0) + ' Ha)</strong></div>' +
          '<div class="gis-stat-box"><span>Kepadatan</span><strong>' + kepadatan.toLocaleString('id-ID') + ' /km²</strong></div>' +
        '</div>' +
        '<p class="gis-village-desc">' + escapeHtml(info.karakter) + '</p>' +
        '<div class="gis-btn-row">' +
          '<a class="gis-btn gis-btn-primary" href="' + gmapsVillageUrl + '" target="_blank" rel="noopener"><i class="fas fa-location-arrow"></i> Acuan Google Maps</a>' +
          '<button type="button" class="gis-btn gis-btn-ghost" data-action="reset-village"><i class="fas fa-globe"></i> Semua Desa</button>' +
        '</div>' +
        '<div class="gis-download-bar">' +
          '<div class="gis-download-label"><i class="fas fa-download"></i> Unduh Data Desa ' + escapeHtml(info.name) + '</div>' +
          '<div class="gis-btn-row">' +
            '<button type="button" class="gis-btn gis-btn-ghost" data-action="dl-desa-geojson"><i class="fas fa-map-marked-alt"></i> Peta GeoJSON</button>' +
            '<button type="button" class="gis-btn gis-btn-ghost" data-action="dl-desa-csv"><i class="fas fa-file-csv"></i> Profil &amp; Lokasi CSV</button>' +
          '</div>' +
        '</div>';

      box.querySelector('[data-action="reset-village"]').addEventListener('click', function () {
        selectVillage(null);
      });
      box.querySelector('[data-action="dl-desa-geojson"]').addEventListener('click', function (e) {
        downloadVillageGeoJSON(info.name, e.currentTarget);
      });
      box.querySelector('[data-action="dl-desa-csv"]').addEventListener('click', function () {
        downloadVillageCSV(info.name);
      });
    }

    // ---------- 6b. Unduh Data Desa & Kecamatan (GeoJSON + CSV) ----------
    function slugifyName(name) {
      return String(name || 'wilayah').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    }

    function triggerFileDownload(filename, content, mimeType) {
      var blob = new Blob([content], { type: mimeType });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 250);
    }

    function csvCell(val) {
      var s = val == null ? '' : String(val);
      if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
      return s;
    }

    function featureMatchesDesa(ft, desaName) {
      var target = String(desaName || '').toLowerCase();
      if (!target) return true;
      var d = ft.get('_desa') || ft.get('Desa') || ft.get('NAMOBJ') || '';
      return String(d).toLowerCase() === target;
    }

    function toExportFeature(olFt, layerLabel, desaFallback) {
      var gj = formatGeoJSON.writeFeatureObject(olFt, {
        dataProjection: 'EPSG:4326',
        featureProjection: 'EPSG:3857'
      });
      var props = Object.assign({}, gj.properties || {});
      var desa = props.Desa || props.NAMOBJ || props._desa || desaFallback || '';
      delete props._desa;
      if (desa && !props.Desa) props.Desa = desa;
      props.Layer = layerLabel;
      gj.properties = props;
      return gj;
    }

    function downloadAllVillagesCSV() {
      var rows = [
        ['Kode KDEPUM', 'Nama Desa', 'Laki-laki', 'Perempuan', 'Total Penduduk (Jiwa)', 'Luas (km2)', 'Luas (Ha)', 'Kepadatan (/km2)']
      ];
      data.villages.forEach(function (v) {
        var dens = v.luasKm2 > 0 ? Math.round(v.penduduk / v.luasKm2) : 0;
        rows.push([v.kdepum, 'Desa ' + v.name, v.pendudukLaki, v.pendudukPerempuan, v.penduduk, v.luasKm2.toFixed(2), v.luasHa.toFixed(2), dens]);
      });
      var kecDens = data.kecamatan.luasGisKm2 > 0 ? Math.round(data.kecamatan.pendudukTotal / data.kecamatan.luasGisKm2) : 0;
      rows.push([data.kecamatan.kodeKemendagri, 'TOTAL KECAMATAN KEMBARAN', data.kecamatan.pendudukLaki, data.kecamatan.pendudukPerempuan, data.kecamatan.pendudukTotal, data.kecamatan.luasGisKm2.toFixed(2), (data.kecamatan.luasGisKm2 * 100).toFixed(2), kecDens]);
      var csvText = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
      triggerFileDownload('data-16-desa-kecamatan-kembaran.csv', csvText, 'text/csv;charset=utf-8;');
    }

    function downloadAllVillagesGeoJSON() {
      var features = lyrDesaKecamatan.getSource().getFeatures().map(function (ft) {
        var gj = toExportFeature(ft, 'Batas Desa', null);
        var nm = String((gj.properties && (gj.properties.NAMOBJ || gj.properties.Desa)) || '').toLowerCase();
        var vInfo = villageMap[nm];
        if (vInfo) {
          gj.properties.Desa = vInfo.name;
          gj.properties.KDEPUM = vInfo.kdepum;
          gj.properties.Penduduk = vInfo.penduduk;
          gj.properties.Penduduk_L = vInfo.pendudukLaki;
          gj.properties.Penduduk_P = vInfo.pendudukPerempuan;
          gj.properties.Luas_Km2 = vInfo.luasKm2;
          gj.properties.Luas_Ha = vInfo.luasHa;
        }
        return gj;
      });
      triggerFileDownload(
        'batas-16-desa-kecamatan-kembaran.geojson',
        JSON.stringify({ type: 'FeatureCollection', name: 'Kecamatan_Kembaran_16_Desa', features: features }),
        'application/geo+json;charset=utf-8;'
      );
    }

    function downloadVillageCSV(villageName) {
      var info = villageMap[String(villageName || '').toLowerCase()];
      if (!info) return;
      var dens = info.luasKm2 > 0 ? Math.round(info.penduduk / info.luasKm2) : 0;
      var rows = [
        ['Profil Wilayah Desa', 'Nilai'],
        ['Nama Desa', 'Desa ' + info.name],
        ['Kode KDEPUM', info.kdepum],
        ['Jumlah Penduduk (Jiwa)', info.penduduk],
        ['Penduduk Laki-laki', info.pendudukLaki],
        ['Penduduk Perempuan', info.pendudukPerempuan],
        ['Luas Wilayah (km2)', info.luasKm2.toFixed(2)],
        ['Luas Wilayah (Ha)', info.luasHa.toFixed(2)],
        ['Kepadatan (/km2)', dens],
        [],
        ['Kategori Lokasi', 'Nama Lokasi', 'Jenis', 'Alamat', 'No. Telepon', 'Desa', 'Latitude', 'Longitude', 'Acuan Google Maps']
      ];

      poiDefs.forEach(function (def) {
        poiLayers[def.key].getSource().getFeatures().forEach(function (ft) {
          if (!featureMatchesDesa(ft, info.name)) return;
          var geom = ft.getGeometry();
          if (!geom) return;
          var ll = ol.proj.toLonLat(ol.extent.getCenter(geom.getExtent()));
          var p = ft.getProperties();
          var gUrl = 'https://www.google.com/maps/search/?api=1&query=' + ll[1].toFixed(6) + ',' + ll[0].toFixed(6);
          rows.push([
            def.title,
            p.Nama || p.NamaTempat || '-',
            p.Jenis || p.Jenjang || def.title,
            p.Alamat || '-',
            formatPhone(p.NoTelp) || '-',
            info.name,
            ll[1].toFixed(6),
            ll[0].toFixed(6),
            gUrl
          ]);
        });
      });

      var csvText = '\uFEFF' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
      triggerFileDownload('data-desa-' + slugifyName(info.name) + '.csv', csvText, 'text/csv;charset=utf-8;');
    }

    function downloadVillageGeoJSON(villageName, btnEl) {
      var info = villageMap[String(villageName || '').toLowerCase()];
      if (!info) return;
      var out = [];
      var layerPairs = [
        [lyrDesaKecamatan, 'Batas Desa'],
        [lyrRW, 'Batas RW'],
        [lyrRT, 'Batas RT'],
        [lyrFasilitasLahan, 'Lahan Fasilitas Umum'],
        [lyrJalanDesa, 'Jalan Desa'],
        [lyrJalanRW, 'Jalan RW'],
        [lyrJalanRT, 'Jalan RT'],
        [lyrJalanDesaLain, 'Jaringan Jalan'],
        [lyrSungai, 'Sungai & Irigasi']
      ];
      poiDefs.forEach(function (def) {
        layerPairs.push([poiLayers[def.key], def.title]);
      });

      layerPairs.forEach(function (pair) {
        pair[0].getSource().getFeatures().forEach(function (ft) {
          if (featureMatchesDesa(ft, info.name)) {
            out.push(toExportFeature(ft, pair[1], info.name));
          }
        });
      });

      var hasVillageBuildings = lyrBangunan.getSource().getFeatures().some(function (ft) {
        return featureMatchesDesa(ft, info.name);
      });
      function finishDownload() {
        triggerFileDownload(
          'peta-desa-' + slugifyName(info.name) + '.geojson',
          JSON.stringify({ type: 'FeatureCollection', name: 'Desa_' + slugifyName(info.name), features: out }),
          'application/geo+json;charset=utf-8;'
        );
      }

      if (pgLayers && typeof config.fetchBuildings === 'function' && !hasVillageBuildings) {
        var prevHtml = btnEl ? btnEl.innerHTML : '';
        if (btnEl) {
          btnEl.disabled = true;
          btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengambil...';
        }
        config.fetchBuildings({ desa: info.name })
          .then(function (fc) {
            (fc && fc.features ? fc.features : []).forEach(function (f) {
              var copy = {
                type: 'Feature',
                geometry: f.geometry,
                properties: Object.assign({}, f.properties || {}, { Desa: info.name, Layer: 'Bangunan' })
              };
              delete copy.properties._desa;
              out.push(copy);
            });
            finishDownload();
          })
          .catch(function () {
            lyrBangunan.getSource().getFeatures().forEach(function (ft) {
              if (featureMatchesDesa(ft, info.name)) out.push(toExportFeature(ft, 'Bangunan', info.name));
            });
            finishDownload();
          })
          .finally(function () {
            if (btnEl) {
              btnEl.disabled = false;
              btnEl.innerHTML = prevHtml;
            }
          });
      } else {
        lyrBangunan.getSource().getFeatures().forEach(function (ft) {
          if (featureMatchesDesa(ft, info.name)) out.push(toExportFeature(ft, 'Bangunan', info.name));
        });
        finishDownload();
      }
    }

    // ---------- 7. Pointer Hover & Click (Auto-Zoom + Popup + Google Maps Ref) ----------
    map.on('pointermove', function (evt) {
      if (evt.dragging) return;
      var lonLat = ol.proj.toLonLat(evt.coordinate);
      if (coordEl) {
        coordEl.textContent = lonLat[1].toFixed(5) + ', ' + lonLat[0].toFixed(5);
      }
      if (state.measureMode) {
        tooltipEl.style.display = 'none';
        return;
      }

      var hitPoi = null;
      var hitVillage = null;
      map.forEachFeatureAtPixel(evt.pixel, function (feature, layer) {
        if (!layer || layer === lyrHighlight || layer === lyrMeasure || layer === lyrUserLocation) return;
        if (layer !== lyrDesaKecamatan && !isFeatureInActiveVillage(feature)) return;

        if (layer !== lyrDesaKecamatan && layer !== lyrRW && layer !== lyrRT && layer !== lyrBangunan && !hitPoi) {
          if (feature.get('Nama') || feature.get('NamaTempat') || feature.get('NJ') || feature.get('NS') || feature.get('name')) {
            hitPoi = { feature: feature, layer: layer };
          }
        }
        if (layer === lyrDesaKecamatan && !hitVillage) {
          hitVillage = feature.get('NAMOBJ');
        }
      }, { hitTolerance: 6 });

      if (hitVillage !== state.hoveredVillage) {
        state.hoveredVillage = hitVillage;
        lyrDesaKecamatan.changed();
      }

      map.getViewport().style.cursor = (hitPoi || hitVillage) ? 'pointer' : '';

      if (hitPoi) {
        var title = hitPoi.feature.get('Nama') || hitPoi.feature.get('NamaTempat') ||
          hitPoi.feature.get('name') || hitPoi.feature.get('NJ') || hitPoi.feature.get('NS');
        var cat = hitPoi.layer.get('metaTitle') || 'Lokasi';
        tooltipEl.innerHTML = '<strong>' + escapeHtml(title) + '</strong> · ' + escapeHtml(cat);
        tooltipEl.style.left = evt.pixel[0] + 'px';
        tooltipEl.style.top = evt.pixel[1] + 'px';
        tooltipEl.style.display = 'block';
      } else if (hitVillage && map.getView().getResolution() >= RES_VILLAGE_DETAIL) {
        var vInfo = villageMap[hitVillage.toLowerCase()];
        tooltipEl.innerHTML = '<strong>Desa ' + escapeHtml(hitVillage) + '</strong>' +
          (vInfo ? ' · ' + vInfo.penduduk.toLocaleString('id-ID') + ' jiwa · ' + vInfo.luasKm2.toFixed(2) + ' km²' : '');
        tooltipEl.style.left = evt.pixel[0] + 'px';
        tooltipEl.style.top = evt.pixel[1] + 'px';
        tooltipEl.style.display = 'block';
      } else {
        tooltipEl.style.display = 'none';
      }
    });

    function showFeaturePopup(feature, layer, coord) {
      highlightSource.clear();
      highlightSource.addFeature(feature);

      var props = feature.getProperties();
      var title = props.Nama || props.NamaTempat || props.NAMOBJ || props.name || props.NJ || props.NS || props.JI || 'Detail Objek';
      var cat = layer.get('metaTitle') || (layer === lyrDesaKecamatan ? 'Wilayah Desa' : 'Informasi Spasial');
      if (layer === lyrDesaKecamatan) title = 'Desa ' + title;

      var ignoreKeys = {
        geometry: true, gid: true, fid: true, OBJECTID: true, FCODE: true, METADATA: true, SRS_ID: true,
        KDBBPS: true, KDCBPS: true, KDEBPS: true, KDPBPS: true, KDPKAB: true, KDPPUM: true,
        KDCPUM: true, TIPADM: true, WIADKC: true, WIADKK: true, WIADPR: true, WIADKD: true,
        UUPP: true, SHAPE_Leng: true, SHAPE_Area: true, id: true, osm_id: true, osm_type: true,
        WADMKD: true, Long: true, Lat: true, long: true, lat: true, REMARK: true, _desa: true,
        Kategori: true, AcuanGMaps: true, Sumber: true, Warna_Hex: true, Luas_Km2: true,
        Penduduk: true, Penduduk_L: true, Penduduk_P: true
      };

      var lonLat = ol.proj.toLonLat(coord);
      var coordStr = lonLat[1].toFixed(6) + ', ' + lonLat[0].toFixed(6);

      var rows = '';
      if (layer === lyrDesaKecamatan && props.NAMOBJ) {
        var vInfo = villageMap[props.NAMOBJ.toLowerCase()];
        if (vInfo) {
          rows += '<tr><td>Jumlah Penduduk</td><td><strong>' + vInfo.penduduk.toLocaleString('id-ID') + ' jiwa</strong> (L: ' +
            vInfo.pendudukLaki.toLocaleString('id-ID') + ' · P: ' + vInfo.pendudukPerempuan.toLocaleString('id-ID') + ')</td></tr>';
        }
      } else if (props._desa && !props.Desa) {
        rows += '<tr><td>Desa</td><td>Desa ' + escapeHtml(props._desa) + '</td></tr>';
      }

      Object.keys(props).forEach(function (k) {
        if (ignoreKeys[k]) return;
        var val = props[k];
        if (val === null || val === undefined || val === '') return;
        var displayVal = escapeHtml(val);
        if (k === 'NoTelp') {
          var phone = formatPhone(val);
          displayVal = '<a href="tel:' + escapeHtml(phone) + '" style="color:#0f967c;font-weight:700">' + escapeHtml(phone) + '</a>';
        } else if (k === 'Email') {
          displayVal = '<a href="mailto:' + escapeHtml(val) + '" style="color:#0f967c;font-weight:700">' + escapeHtml(val) + '</a>';
        } else if (k === 'LUASWH') {
          displayVal = Number(val).toFixed(2) + ' km² (' + (Number(val) * 100).toFixed(1) + ' Ha)';
        }
        rows += '<tr><td>' + escapeHtml(formatFieldLabel(k)) + '</td><td>' + displayVal + '</td></tr>';
      });

      if (!props.Koordinat) {
        rows += '<tr><td>Koordinat</td><td><code>' + coordStr + '</code></td></tr>';
      }

      var gmapsUrl = props.AcuanGMaps ||
        ('https://www.google.com/maps/search/?api=1&query=' + lonLat[1].toFixed(6) + ',' + lonLat[0].toFixed(6));
      var focusVillageBtn = layer === lyrDesaKecamatan && props.NAMOBJ
        ? '<button type="button" class="gis-popup-link secondary" data-popup-focus="' + escapeHtml(props.NAMOBJ) + '">Fokus Desa</button>'
        : '<button type="button" class="gis-popup-link secondary" data-copy-coord="' + coordStr + '"><i class="fas fa-copy"></i> Salin Titik</button>';

      popupBody.innerHTML =
        '<span class="gis-popup-cat">' + escapeHtml(cat) + '</span>' +
        '<h4 class="gis-popup-title">' + escapeHtml(title) + '</h4>' +
        (rows ? '<table class="gis-popup-table">' + rows + '</table>' : '') +
        '<div class="gis-popup-actions">' +
          '<a class="gis-popup-link" href="' + gmapsUrl + '" target="_blank" rel="noopener"><i class="fas fa-location-arrow"></i> Buka Google Maps</a>' +
          focusVillageBtn +
        '</div>';

      var btnFocus = popupBody.querySelector('[data-popup-focus]');
      if (btnFocus) {
        btnFocus.addEventListener('click', function () {
          selectVillage(btnFocus.getAttribute('data-popup-focus'));
        });
      }
      var btnCopy = popupBody.querySelector('[data-copy-coord]');
      if (btnCopy) {
        btnCopy.addEventListener('click', function () {
          var txt = btnCopy.getAttribute('data-copy-coord');
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(function () {
              btnCopy.innerHTML = '<i class="fas fa-check"></i> Tersalin!';
            });
          } else {
            btnCopy.innerHTML = txt;
          }
        });
      }

      popupEl.style.display = 'block';
      popupOverlay.setPosition(coord);
    }

    function zoomAndOpenPopup(feature, layer, clickCoord) {
      var geom = feature.getGeometry();
      var ext = geom.getExtent();
      var targetCoord = geom.getType() === 'Point'
        ? geom.getCoordinates()
        : (clickCoord || ol.extent.getCenter(ext));

      var view = map.getView();
      var curZoom = view.getZoom() || 15;
      var targetZoom = curZoom;
      if (geom.getType() === 'Point') {
        targetZoom = layer === poiLayers.rumah
          ? Math.max(curZoom, 18.4)
          : Math.max(curZoom, 17.4);
      } else {
        targetZoom = Math.max(curZoom, 16.8);
      }
      targetZoom = Math.min(19.5, targetZoom);

      targetZoomMemo = null;
      view.cancelAnimations();
      var targetRes = view.getResolutionForZoom(targetZoom);
      var offsetCenter = [targetCoord[0], targetCoord[1] + targetRes * 80];

      view.animate({
        center: offsetCenter,
        zoom: targetZoom,
        duration: 420
      });
      showFeaturePopup(feature, layer, targetCoord);
    }

    map.on('singleclick', function (evt) {
      if (state.measureMode) return;

      var picked = null;
      var pickedArea = null;
      var villageHit = null;

      map.forEachFeatureAtPixel(evt.pixel, function (feature, layer) {
        if (!layer || layer === lyrHighlight || layer === lyrMeasure || layer === lyrUserLocation) return;
        if (layer !== lyrDesaKecamatan && !isFeatureInActiveVillage(feature)) return;

        var isPointLayer = feature.getGeometry() && feature.getGeometry().getType() === 'Point';
        if (isPointLayer && !picked) {
          picked = { feature: feature, layer: layer };
        } else if (!pickedArea && layer !== lyrDesaKecamatan && layer !== lyrRW && layer !== lyrRT) {
          if (feature.get('Nama') || feature.get('NamaTempat') || feature.get('name') || feature.get('NJ') || feature.get('NS') || feature.get('JI')) {
            pickedArea = { feature: feature, layer: layer };
          }
        }
        if (!villageHit && layer === lyrDesaKecamatan) {
          villageHit = { feature: feature, layer: layer };
        }
      }, { hitTolerance: 6 });

      if (picked) {
        zoomAndOpenPopup(picked.feature, picked.layer);
      } else if (pickedArea) {
        zoomAndOpenPopup(pickedArea.feature, pickedArea.layer, evt.coordinate);
      } else if (villageHit) {
        var vName = villageHit.feature.get('NAMOBJ');
        var vCenter = ol.extent.getCenter(villageHit.feature.getGeometry().getExtent());
        var alreadySelected = state.selectedVillage &&
          state.selectedVillage.toLowerCase() === String(vName || '').toLowerCase();
        var isPopupOpen = popupEl.style.display === 'block';
        if (alreadySelected && isPopupOpen) {
          closePopup();
        } else {
          selectVillage(vName, { zoom: !alreadySelected });
          showFeaturePopup(villageHit.feature, villageHit.layer, alreadySelected ? evt.coordinate : vCenter);
        }
      } else {
        closePopup();
      }
    });

    // ---------- 8. Measure Interaction ----------
    var drawInteraction = null;
    function setMeasureMode(mode) {
      if (drawInteraction) {
        map.removeInteraction(drawInteraction);
        drawInteraction = null;
      }
      if (state.measureMode === mode || !mode) {
        state.measureMode = null;
        measureBanner.classList.remove('visible');
        rootEl.querySelectorAll('[data-measure]').forEach(function (b) { b.classList.remove('active'); });
        return;
      }
      state.measureMode = mode;
      closePopup();
      rootEl.querySelectorAll('[data-measure]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.measure === mode);
      });
      measureBanner.classList.add('visible');
      measureText.textContent = mode === 'LineString'
        ? 'Klik beberapa titik untuk mengukur jarak (klik ganda selesai).'
        : 'Klik sudut area untuk mengukur luas (klik ganda selesai).';

      drawInteraction = new ol.interaction.Draw({
        source: measureSource,
        type: mode
      });
      drawInteraction.on('drawstart', function (evt) {
        measureSource.clear();
        evt.feature.getGeometry().on('change', function (geomEvt) {
          var geom = geomEvt.target;
          if (geom instanceof ol.geom.Polygon) {
            var area = ol.sphere.getArea(geom);
            measureText.textContent = area > 10000
              ? 'Luas: ' + (area / 10000).toFixed(2) + ' Ha (' + Math.round(area).toLocaleString('id-ID') + ' m²)'
              : 'Luas: ' + Math.round(area).toLocaleString('id-ID') + ' m²';
          } else if (geom instanceof ol.geom.LineString) {
            var len = ol.sphere.getLength(geom);
            measureText.textContent = len > 1000
              ? 'Jarak: ' + (len / 1000).toFixed(2) + ' km'
              : 'Jarak: ' + Math.round(len).toLocaleString('id-ID') + ' meter';
          }
        });
      });
      map.addInteraction(drawInteraction);
    }

    // ---------- 9. Legend Sync ----------
    function renderLegend() {
      var container = rootEl.querySelector('.gis-legend-body');
      if (!container) return;
      var items = [];
      if (lyrDesaKecamatan.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch" style="background:rgba(20,184,154,0.35);border:1.5px solid #14b8a6"></span><span>Batas 16 Desa</span></div>');
      }
      if (lyrRW.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch" style="background:rgba(187,222,251,0.7);border:1px dashed #0284c7"></span><span>Batas RW</span></div>');
      }
      if (lyrRT.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch" style="background:rgba(133,133,248,0.65);border:1px solid #475569"></span><span>Batas RT</span></div>');
      }
      if (lyrBangunan.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch" style="background:rgba(189,189,189,0.8);border:1px solid #64748b"></span><span>Bangunan</span></div>');
      }
      if (lyrJalanDesa.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch line" style="background:#d84315"></span><span>Jalan Desa / RW / RT</span></div>');
      }
      if (lyrSungai.getVisible()) {
        items.push('<div class="gis-legend-item"><span class="gis-swatch line" style="background:#0284c7"></span><span>Sungai &amp; Irigasi</span></div>');
      }
      poiDefs.forEach(function (def) {
        if (poiLayers[def.key].getVisible()) {
          items.push(
            '<div class="gis-legend-item">' +
              '<span class="gis-swatch icon-circle" style="background:' + def.color + '">' +
                '<img src="' + def.icon + '" alt="">' +
              '</span>' +
              '<span>' + escapeHtml(def.title) + '</span>' +
            '</div>'
          );
        }
      });
      container.innerHTML = items.join('') || '<span style="opacity:0.7">Tidak ada layer aktif</span>';
    }
    renderLegend();

    var zoomStageEl = rootEl.querySelector('.gis-zoom-stage-pill');
    function updateZoomStagePill() {
      if (!zoomStageEl) return;
      var res = map.getView().getResolution();
      var z = map.getView().getZoom();
      var label = 'Wilayah Kecamatan';
      if (res < RES_BUILDING_LEVEL) label = 'Bangunan & Rumah';
      else if (res < RES_ECONOMY_LEVEL) label = 'Jalan RT & Titik Usaha';
      else if (res < RES_RT_LEVEL) label = 'Batas RT & Pendidikan/Ibadah';
      else if (res < RES_VILLAGE_DETAIL) label = 'Wilayah Desa, RW & Pusat Desa';
      zoomStageEl.textContent = 'Zoom ' + (typeof z === 'number' ? z.toFixed(1) : '14') + ' · ' + label;
    }
    map.getView().on('change:resolution', updateZoomStagePill);
    updateZoomStagePill();

    // ---------- 10. Reliable Zoom Controls ----------
    function stepZoom(delta) {
      var view = map.getView();
      var base = (targetZoomMemo !== null && view.getAnimating())
        ? targetZoomMemo
        : view.getZoom();
      if (typeof base !== 'number' || isNaN(base)) base = 14;
      targetZoomMemo = Math.max(10, Math.min(21, base + delta));
      view.cancelAnimations();
      view.animate({ zoom: targetZoomMemo, duration: 200 }, function () {
        targetZoomMemo = null;
      });
    }

    rootEl.querySelectorAll('[data-tool="zoom-in"]').forEach(function (btn) {
      btn.addEventListener('click', function () { stepZoom(1); });
    });
    rootEl.querySelectorAll('[data-tool="zoom-out"]').forEach(function (btn) {
      btn.addEventListener('click', function () { stepZoom(-1); });
    });
    rootEl.querySelectorAll('[data-tool="reset"]').forEach(function (btn) {
      btn.addEventListener('click', function () { selectVillage(null); });
    });

    // Tabs
    rootEl.querySelectorAll('.gis-tab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tab = btn.dataset.tab;
        rootEl.querySelectorAll('.gis-tab-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
        rootEl.querySelectorAll('.gis-tab-panel').forEach(function (p) {
          p.classList.toggle('active', p.dataset.panel === tab);
        });
      });
    });

    // Accordions
    rootEl.querySelectorAll('.gis-layer-group-head').forEach(function (head) {
      head.addEventListener('click', function () {
        head.parentElement.classList.toggle('collapsed');
      });
    });

    // Mobile drawer
    var sidebarEl = rootEl.querySelector('.gis-sidebar');
    var mobileBackdropEl = rootEl.querySelector('.gis-mobile-backdrop');
    function setMobileDrawer(isOpen) {
      if (!sidebarEl) return;
      sidebarEl.classList.toggle('open-mobile', !!isOpen);
      if (mobileBackdropEl) mobileBackdropEl.classList.toggle('visible', !!isOpen);
    }
    rootEl.querySelector('.gis-mobile-panel-toggle').addEventListener('click', function () {
      setMobileDrawer(true);
    });
    rootEl.querySelector('.gis-sidebar-close-mobile').addEventListener('click', function () {
      setMobileDrawer(false);
    });
    if (mobileBackdropEl) {
      mobileBackdropEl.addEventListener('click', function () {
        setMobileDrawer(false);
      });
    }

    // Village dropdown & pills
    var villageSelectEl = rootEl.querySelector('#gis-village-select');
    villageSelectEl.addEventListener('change', function () {
      selectVillage(villageSelectEl.value || null);
    });
    rootEl.querySelectorAll('.gis-village-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectVillage(btn.dataset.village || null);
        if (window.innerWidth <= 960) setMobileDrawer(false);
      });
    });

    // Basemap switching (Hanya Polos & Satelit)
    rootEl.querySelectorAll('.gis-basemap-opt').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bm = btn.dataset.basemap;
        state.activeBasemap = bm;
        Object.keys(basemapSources).forEach(function (k) {
          basemapSources[k].layer.setVisible(k === bm);
        });
        if (mapStageEl) mapStageEl.classList.toggle('is-blank-bg', bm === 'blank');
        syncAttributionVisibility();
        rootEl.querySelectorAll('.gis-basemap-opt').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        lyrDesaKecamatan.changed();
      });
    });

    // Layer checkboxes
    var layerBindMap = {
      'batas-desa': lyrDesaKecamatan,
      'rw': lyrRW,
      'rt': lyrRT,
      'bangunan': lyrBangunan,
      'lahan-umum': lyrFasilitasLahan,
      'jalan': [lyrJalanDesa, lyrJalanRW, lyrJalanRT, lyrJalanDesaLain],
      'sungai': lyrSungai
    };
    rootEl.querySelectorAll('[data-layer-toggle]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        var key = cb.dataset.layerToggle;
        if (key === 'label-desa') {
          state.showVillageLabels = cb.checked;
          lyrDesaKecamatan.changed();
          return;
        }
        var target = layerBindMap[key] || poiLayers[key];
        if (Array.isArray(target)) {
          target.forEach(function (l) { l.setVisible(cb.checked); });
        } else if (target) {
          target.setVisible(cb.checked);
        }
        renderLegend();
      });
    });

    // Map tools
    rootEl.querySelector('[data-tool="geolocate"]').addEventListener('click', function () {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(function (pos) {
        var coord = ol.proj.fromLonLat([pos.coords.longitude, pos.coords.latitude]);
        userLocationSource.clear();
        userLocationSource.addFeature(new ol.Feature(new ol.geom.Point(coord)));
        var v = map.getView();
        v.cancelAnimations();
        v.animate({ center: coord, zoom: 16.5, duration: 500 });
      });
    });
    rootEl.querySelectorAll('[data-measure]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMeasureMode(btn.dataset.measure);
      });
    });
    rootEl.querySelector('[data-tool="clear-measure"]').addEventListener('click', function () {
      measureSource.clear();
      setMeasureMode(null);
    });
    rootEl.querySelector('[data-tool="legend"]').addEventListener('click', function (e) {
      state.legendVisible = !state.legendVisible;
      legendCard.classList.toggle('visible', state.legendVisible);
      e.currentTarget.classList.toggle('active', state.legendVisible);
    });
    rootEl.querySelector('[data-tool="legend-close"]').addEventListener('click', function () {
      state.legendVisible = false;
      legendCard.classList.remove('visible');
      rootEl.querySelector('[data-tool="legend"]').classList.remove('active');
    });
    rootEl.querySelector('[data-tool="download"]').addEventListener('click', function (e) {
      if (state.selectedVillage) {
        downloadVillageGeoJSON(state.selectedVillage, e.currentTarget);
      } else {
        downloadAllVillagesGeoJSON();
      }
    });
    rootEl.querySelector('[data-tool="fullscreen"]').addEventListener('click', function (e) {
      state.isFullscreen = !state.isFullscreen;
      rootEl.classList.toggle('is-fullscreen', state.isFullscreen);
      e.currentTarget.classList.toggle('active', state.isFullscreen);
      setTimeout(function () { map.updateSize(); }, 80);
    });

    // Search input
    var searchInputEl = rootEl.querySelector('#gis-search-input');
    var searchListEl = rootEl.querySelector('.gis-search-results');

    function renderSearchResults(query) {
      var q = (query || '').trim().toLowerCase();
      var matches = q
        ? searchIndex.filter(function (item) {
            return item.title.toLowerCase().indexOf(q) !== -1 ||
              item.sub.toLowerCase().indexOf(q) !== -1 ||
              item.type.toLowerCase().indexOf(q) !== -1;
          }).slice(0, 20)
        : searchIndex.slice(0, 10);

      if (!matches.length) {
        searchListEl.innerHTML = '<div class="gis-village-desc" style="opacity:0.75">Tidak ada lokasi yang cocok dengan "' + escapeHtml(query) + '".</div>';
        return;
      }

      searchListEl.innerHTML = matches.map(function (item, idx) {
        return '<button type="button" class="gis-search-item" data-idx="' + idx + '">' +
          '<div class="gis-search-item-title"><span>' + escapeHtml(item.title) + '</span><span class="gis-count-pill">' + escapeHtml(item.type) + '</span></div>' +
          '<div class="gis-search-item-sub">' + escapeHtml(item.sub) + '</div>' +
        '</button>';
      }).join('');

      searchListEl.querySelectorAll('.gis-search-item').forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          var item = matches[idx];
          if (item.layerKey && !item.layer.getVisible()) {
            item.layer.setVisible(true);
            var cb = rootEl.querySelector('[data-layer-toggle="' + item.layerKey + '"]');
            if (cb) cb.checked = true;
            renderLegend();
          }
          if (item.villageName) {
            selectVillage(item.villageName, { zoom: true });
          } else {
            var targetDesa = item.feature.get('_desa');
            if (targetDesa && (!state.selectedVillage ||
                state.selectedVillage.toLowerCase() !== targetDesa.toLowerCase())) {
              selectVillage(targetDesa, { zoom: false });
            }
            zoomAndOpenPopup(item.feature, item.layer);
          }
          if (window.innerWidth <= 960) setMobileDrawer(false);
        });
      });
    }

    searchInputEl.addEventListener('input', function () {
      renderSearchResults(searchInputEl.value);
    });
    renderSearchResults('');
    renderVillageInspector(null);

    var resizeTimer = null;
    global.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { map.updateSize(); }, 150);
    });

    function reloadData(freshPayload) {
      if (!freshPayload || !freshPayload.layers) return;
      pgLayers = freshPayload.layers;
      data.villages.forEach(function (v) { villageMap[v.name.toLowerCase()] = v; });

      function replaceSource(layer, gj, defDesa) {
        var src = layer.getSource();
        src.clear();
        var fts = readFeaturesFromGeoJSON(gj, defDesa || null);
        if (fts.length) src.addFeatures(fts);
      }

      replaceSource(lyrDesaKecamatan, pgLayers.batasDesa);
      replaceSource(lyrRW, pgLayers.rw, 'Kramat');
      replaceSource(lyrRT, pgLayers.rt, 'Kramat');
      replaceSource(lyrFasilitasLahan, pgLayers.lahanUmum);
      replaceSource(lyrJalanDesa, pgLayers.jalanDesa, 'Kramat');
      replaceSource(lyrJalanRW, pgLayers.jalanRW, 'Kramat');
      replaceSource(lyrJalanRT, pgLayers.jalanRT, 'Kramat');
      replaceSource(lyrJalanDesaLain, pgLayers.jalanDesaLain);
      replaceSource(lyrSungai, pgLayers.sungai);
      poiDefs.forEach(function (def) {
        if (pgLayers.poi && pgLayers.poi[def.key]) {
          replaceSource(poiLayers[def.key], pgLayers.poi[def.key], def.key === 'rumah' ? 'Kramat' : null);
        }
      });

      loadedBuildingDesas = {};
      lastBboxKey = '';
      lyrBangunan.getSource().clear();
      syncPostgisBuildings();
      rebuildSearchIndex();
      renderSearchResults(searchInputEl.value);
      selectVillage(state.selectedVillage, { zoom: false });
      refreshAllVectorLayers();
    }

    return {
      map: map,
      selectVillage: selectVillage,
      resetView: function () { selectVillage(null); },
      search: function (q) {
        rootEl.querySelector('[data-tab="search"]').click();
        searchInputEl.value = q;
        renderSearchResults(q);
      },
      setBasemap: function (bmKey) {
        var btn = rootEl.querySelector('.gis-basemap-opt[data-basemap="' + bmKey + '"]');
        if (btn) btn.click();
      },
      reloadData: reloadData,
      updateSize: function () { map.updateSize(); }
    };
  }

  function buildWorkbenchHtml(data, basemaps, poiDefs, poiLayers, state, layerCounts) {
    var villageOptions = '<option value="">— Semua Wilayah Kecamatan —</option>' +
      data.villages.map(function (v) {
        return '<option value="' + escapeHtml(v.name) + '">' + escapeHtml(v.name) + '</option>';
      }).join('');

    var villagePills = data.villages.map(function (v) {
      return '<button type="button" class="gis-village-pill" data-village="' + escapeHtml(v.name) + '">' +
        '<span class="gis-dot" style="background:' + v.color + '"></span>' +
        '<span>' + escapeHtml(v.name) + '</span>' +
      '</button>';
    }).join('');

    var basemapBtns = Object.keys(basemaps).map(function (k) {
      var bm = basemaps[k];
      return '<button type="button" class="gis-basemap-opt ' + (state.activeBasemap === k ? 'active' : '') + '" data-basemap="' + k + '">' +
        '<i class="fas ' + bm.icon + '"></i><span>' + bm.label + '</span>' +
      '</button>';
    }).join('');

    var poiRows = poiDefs.map(function (def) {
      var cnt = poiLayers[def.key].getSource().getFeatures().length;
      return '<label class="gis-check-row">' +
        '<span class="gis-check-left">' +
          '<input type="checkbox" data-layer-toggle="' + def.key + '" ' + (def.visible ? 'checked' : '') + '>' +
          '<span class="gis-swatch icon-circle" style="background:' + def.color + '"><img src="' + def.icon + '" alt=""></span>' +
          '<span>' + escapeHtml(def.title) + '</span>' +
        '</span>' +
        '<span class="gis-count-pill" title="' + def.tierLabel + '">' + cnt + '</span>' +
      '</label>';
    }).join('');

    return '' +
      '<aside class="gis-sidebar">' +
        '<div class="gis-sidebar-header">' +
          '<div class="gis-sidebar-title-row">' +
            '<div class="gis-sidebar-title"><i class="fas fa-map"></i> Explorer Peta Wilayah</div>' +
            '<button type="button" class="gis-sidebar-close-mobile" aria-label="Tutup Panel"><i class="fas fa-times"></i></button>' +
          '</div>' +
          '<div class="gis-tabs">' +
            '<button type="button" class="gis-tab-btn active" data-tab="villages"><i class="fas fa-th-large"></i> Desa</button>' +
            '<button type="button" class="gis-tab-btn" data-tab="layers"><i class="fas fa-clone"></i> Layer</button>' +
            '<button type="button" class="gis-tab-btn" data-tab="search"><i class="fas fa-search"></i> Cari</button>' +
          '</div>' +
        '</div>' +
        '<div class="gis-sidebar-body">' +
          '<div class="gis-tab-panel active" data-panel="villages">' +
            '<label class="gis-label" for="gis-village-select">Pilih Wilayah Desa</label>' +
            '<select id="gis-village-select" class="gis-select">' + villageOptions + '</select>' +
            '<div class="gis-village-info-card"></div>' +
            '<div style="margin-top:14px">' +
              '<span class="gis-label">Akses Cepat Desa</span>' +
              '<div class="gis-village-pills">' + villagePills + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="gis-tab-panel" data-panel="layers">' +
            '<div class="gis-layer-group">' +
              '<button type="button" class="gis-layer-group-head"><span><i class="fas fa-globe"></i> Peta Dasar</span><i class="fas fa-chevron-down gis-chevron"></i></button>' +
              '<div class="gis-layer-group-body"><div class="gis-basemap-grid">' + basemapBtns + '</div></div>' +
            '</div>' +
            '<div class="gis-layer-group">' +
              '<button type="button" class="gis-layer-group-head"><span><i class="fas fa-th"></i> Batas Administrasi</span><i class="fas fa-chevron-down gis-chevron"></i></button>' +
              '<div class="gis-layer-group-body">' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="batas-desa" checked><span class="gis-swatch" style="background:rgba(20,184,154,0.35);border:1.5px solid #14b8a6"></span><span>Batas 16 Desa</span></span><span class="gis-count-pill">16</span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="label-desa" checked><span class="gis-swatch" style="background:transparent;border:1px solid #94a3b8;font-size:9px;font-weight:800">Aa</span><span>Label Nama Desa</span></span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="rw" checked><span class="gis-swatch" style="background:rgba(187,222,251,0.7);border:1px dashed #0284c7"></span><span>Batas RW</span></span><span class="gis-count-pill">3</span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="rt" checked><span class="gis-swatch" style="background:rgba(133,133,248,0.65);border:1px solid #475569"></span><span>Batas RT</span></span><span class="gis-count-pill">19</span></label>' +
              '</div>' +
            '</div>' +
            '<div class="gis-layer-group">' +
              '<button type="button" class="gis-layer-group-head"><span><i class="fas fa-road"></i> Infrastruktur &amp; Lahan</span><i class="fas fa-chevron-down gis-chevron"></i></button>' +
              '<div class="gis-layer-group-body">' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="jalan" checked><span class="gis-swatch line" style="background:#d84315"></span><span>Jaringan Jalan</span></span><span class="gis-count-pill">' + layerCounts.jalan.toLocaleString('id-ID') + '</span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="sungai" checked><span class="gis-swatch line" style="background:#0284c7"></span><span>Sungai &amp; Irigasi</span></span><span class="gis-count-pill">' + layerCounts.sungai.toLocaleString('id-ID') + '</span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="bangunan" checked><span class="gis-swatch" style="background:rgba(189,189,189,0.75);border:1px solid #64748b"></span><span>Bangunan</span></span><span class="gis-count-pill">' + layerCounts.bangunan.toLocaleString('id-ID') + '</span></label>' +
                '<label class="gis-check-row"><span class="gis-check-left"><input type="checkbox" data-layer-toggle="lahan-umum" checked><span class="gis-swatch" style="background:rgba(51,160,44,0.6);border:1px solid #166534"></span><span>Lahan Fasilitas Umum</span></span><span class="gis-count-pill">' + layerCounts.lahan + '</span></label>' +
              '</div>' +
            '</div>' +
            '<div class="gis-layer-group">' +
              '<button type="button" class="gis-layer-group-head"><span><i class="fas fa-map-pin"></i> Titik Acuan 16 Desa</span><i class="fas fa-chevron-down gis-chevron"></i></button>' +
              '<div class="gis-layer-group-body">' + poiRows + '</div>' +
            '</div>' +
          '</div>' +

          '<div class="gis-tab-panel" data-panel="search">' +
            '<div class="gis-search-wrap">' +
              '<i class="fas fa-search"></i>' +
              '<input id="gis-search-input" class="gis-input" type="text" placeholder="Cari desa, balai desa, SD, UMP, masjid...">' +
            '</div>' +
            '<div class="gis-search-results"></div>' +
          '</div>' +
        '</div>' +
      '</aside>' +
      '<div class="gis-mobile-backdrop" aria-hidden="true"></div>' +

      '<div class="gis-map-stage">' +
        '<div class="gis-ol-canvas"></div>' +
        '<div class="gis-map-top-bar">' +
          '<div class="gis-map-pill-bar">' +
            '<button type="button" class="gis-mobile-panel-toggle"><i class="fas fa-sliders-h"></i> Desa &amp; Layer</button>' +
            '<div class="gis-active-village-chip"><i class="fas fa-map-marker-alt" style="color:#0f967c"></i> <span class="gis-active-village-chip-text">Semua Wilayah</span></div>' +
          '</div>' +
          '<div class="gis-map-toolbar">' +
            '<button type="button" class="gis-tool-btn" data-tool="reset" title="Reset Peta Kecamatan"><i class="fas fa-compress"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-tool="geolocate" title="Lokasi Saya"><i class="fas fa-location-arrow"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-measure="LineString" title="Ukur Jarak"><i class="fas fa-ruler"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-measure="Polygon" title="Ukur Luas"><i class="fas fa-th-large"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-tool="legend" title="Legenda Peta"><i class="fas fa-list-ul"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-tool="download" title="Unduh Data Peta GeoJSON"><i class="fas fa-download"></i></button>' +
            '<button type="button" class="gis-tool-btn" data-tool="fullscreen" title="Layar Penuh"><i class="fas fa-expand"></i></button>' +
          '</div>' +
        '</div>' +

        '<div class="gis-zoom-stack" aria-label="Kontrol Zoom">' +
          '<button type="button" data-tool="zoom-in" title="Perbesar Peta"><i class="fas fa-plus"></i></button>' +
          '<button type="button" data-tool="zoom-out" title="Perkecil Peta"><i class="fas fa-minus"></i></button>' +
          '<button type="button" data-tool="reset" title="Tampilkan Semua Wilayah"><i class="fas fa-home"></i></button>' +
        '</div>' +

        '<div class="gis-measure-banner">' +
          '<span class="gis-measure-result"></span>' +
          '<button type="button" class="gis-tool-btn" data-tool="clear-measure" title="Selesai / Hapus Pengukuran" style="width:24px;height:24px;color:#fff"><i class="fas fa-times"></i></button>' +
        '</div>' +

        '<div class="gis-hover-tooltip"></div>' +

        '<div class="gis-legend-card">' +
          '<div class="gis-legend-title"><span>Legenda Peta Aktif</span><button type="button" data-tool="legend-close" style="background:none;border:none;color:inherit;cursor:pointer"><i class="fas fa-times"></i></button></div>' +
          '<div class="gis-legend-body"></div>' +
        '</div>' +

        '<div class="gis-bottom-meta">' +
          '<div class="gis-coord-pill">-7.41060, 109.28820</div>' +
          '<div class="gis-scale-slot"></div>' +
          '<div class="gis-coord-pill gis-zoom-stage-pill">Wilayah Kecamatan</div>' +
        '</div>' +

        '<div class="gis-popup">' +
          '<button type="button" class="gis-popup-closer" aria-label="Tutup"><i class="fas fa-times"></i></button>' +
          '<div class="gis-popup-body"></div>' +
        '</div>' +
      '</div>';
  }

  global.createKembaranMap = createKembaranMap;
})(window);
