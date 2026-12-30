/**
 * Logika Landing Page Wilayah Kecamatan Kembaran
 * Fokus penuh pada pemilihan 16 desa, peta interaktif, pencarian lokasi, dan statistik luas.
 */
(function () {
  'use strict';

  var data = window.KEMBARAN_DATA;
  if (!data) return;

  var mapController = null;

  function syncHeaderHeightVar() {
    var header = document.querySelector('.site-header');
    var nav = document.getElementById('header-nav-bar');
    if (!header || (nav && nav.classList.contains('mobile-open'))) return;
    document.documentElement.style.setProperty('--site-header-h', header.offsetHeight + 'px');
  }
  syncHeaderHeightVar();
  window.addEventListener('resize', syncHeaderHeightVar);

  // ---------- 1. Theme Toggle ----------
  var htmlEl = document.documentElement;
  var savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('kembaran_theme') || 'dark'; } catch (e) {}
  htmlEl.setAttribute('data-theme', savedTheme);

  function syncThemeIcons() {
    var isLight = htmlEl.getAttribute('data-theme') === 'light';
    document.querySelectorAll('.theme-toggle-thumb i').forEach(function (icon) {
      icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
    });
  }
  syncThemeIcons();

  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      htmlEl.setAttribute('data-theme', next);
      try { localStorage.setItem('kembaran_theme', next); } catch (e) {}
      syncThemeIcons();
    });
  });

  // ---------- 2. Live Weather (Fallback Aman Offline) ----------
  function loadLiveWeather() {
    var tempEl = document.getElementById('weather-temp');
    var descEl = document.getElementById('weather-desc');
    var iconEl = document.getElementById('weather-icon');
    if (!tempEl || typeof fetch !== 'function') return;

    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + data.kecamatan.koordinat.lat +
      '&longitude=' + data.kecamatan.koordinat.lon + '&current_weather=true';
    fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (res) {
        if (!res || !res.current_weather) return;
        var cw = res.current_weather;
        tempEl.textContent = Math.round(cw.temperature) + '°C';
        var code = cw.weathercode;
        var label = 'Berawan';
        var icon = 'fas fa-cloud';
        if (code === 0) { label = 'Cerah'; icon = 'fas fa-sun'; }
        else if (code >= 51 && code <= 82) { label = 'Hujan Ringan'; icon = 'fas fa-umbrella'; }
        else if (code >= 95) { label = 'Hujan Petir'; icon = 'fas fa-bolt'; }
        if (descEl) descEl.textContent = label;
        if (iconEl) iconEl.className = icon;
      })
      .catch(function () {});
  }
  loadLiveWeather();

  // ---------- 3. Mobile Nav & Villages Dropdown ----------
  var navBar = document.getElementById('header-nav-bar');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn && navBar) {
    mobileMenuBtn.addEventListener('click', function () {
      navBar.classList.toggle('mobile-open');
    });
  }

  document.querySelectorAll('.nav-item > .nav-link[data-dropdown]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        btn.parentElement.classList.toggle('open');
      }
    });
  });

  var navVillagesMenu = document.getElementById('nav-villages-dropdown');
  if (navVillagesMenu) {
    navVillagesMenu.innerHTML = data.villages.map(function (v) {
      return '<a href="#peta-wilayah" class="nav-drop-link" data-jump-village="' + v.name + '">' +
        '<span>Desa ' + v.name + '</span>' +
        '<small style="opacity:0.7">' + v.luasKm2.toFixed(2) + ' km²</small>' +
      '</a>';
    }).join('');
  }

  // ---------- 3b. Sinkronisasi Menu Aktif Navbar (Klik & Scroll) ----------
  var navSectionIds = ['beranda', 'peta-wilayah', 'statistik-wilayah', 'batas-wilayah'];
  var manualNavLockUntil = 0;

  function setActiveNav(target) {
    var links = document.querySelectorAll('#header-nav-bar .nav-link');
    links.forEach(function (el) { el.classList.remove('active'); });
    if (target === 'dropdown') {
      var ddBtn = document.querySelector('#header-nav-bar .nav-link[data-dropdown]');
      if (ddBtn) ddBtn.classList.add('active');
      return;
    }
    var hrefTarget = target && target.charAt(0) === '#' ? target : '#' + (target || 'beranda');
    var matched = document.querySelector('#header-nav-bar a.nav-link[href="' + hrefTarget + '"]');
    if (matched) matched.classList.add('active');
  }

  function scrollToSectionId(sectionId) {
    var el = document.getElementById(sectionId);
    if (!el) return;
    var header = document.querySelector('.site-header');
    var headerH = header ? header.offsetHeight : 0;
    var top = sectionId === 'beranda'
      ? 0
      : Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - headerH - 8);
    manualNavLockUntil = Date.now() + 750;
    setActiveNav('#' + sectionId);
    window.scrollTo({ top: top, behavior: 'smooth' });
    if (window.history && typeof window.history.replaceState === 'function') {
      try { window.history.replaceState(null, '', '#' + sectionId); } catch (e) {}
    }
  }

  function updateActiveNavFromScroll() {
    if (Date.now() < manualNavLockUntil) return;
    var header = document.querySelector('.site-header');
    var headerH = header ? header.offsetHeight : 0;
    var winBottom = (window.pageYOffset || document.documentElement.scrollTop || 0) + window.innerHeight;
    var docHeight = document.documentElement.scrollHeight;
    if (winBottom >= docHeight - 48) {
      setActiveNav('#batas-wilayah');
      return;
    }
    var probeY = (window.pageYOffset || document.documentElement.scrollTop || 0) + headerH + 110;
    var activeId = 'beranda';
    for (var i = 0; i < navSectionIds.length; i++) {
      var sec = document.getElementById(navSectionIds[i]);
      if (sec && sec.offsetTop <= probeY) {
        activeId = navSectionIds[i];
      }
    }
    setActiveNav('#' + activeId);
  }

  document.addEventListener('click', function (e) {
    var jumpVillageLink = e.target.closest('[data-jump-village]');
    if (jumpVillageLink) return; // ditangani blok jump village
    var anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    var hash = anchor.getAttribute('href');
    if (!hash || hash === '#') return;
    var id = hash.slice(1);
    if (navSectionIds.indexOf(id) !== -1) {
      e.preventDefault();
      if (navBar) navBar.classList.remove('mobile-open');
      scrollToSectionId(id);
    }
  });

  window.addEventListener('scroll', updateActiveNavFromScroll, { passive: true });
  window.addEventListener('hashchange', function () {
    var h = (window.location.hash || '#beranda').slice(1);
    if (navSectionIds.indexOf(h) !== -1) setActiveNav('#' + h);
  });
  (function initActiveNavOnLoad() {
    var h = (window.location.hash || '').slice(1);
    if (h && navSectionIds.indexOf(h) !== -1) {
      setActiveNav('#' + h);
    } else {
      updateActiveNavFromScroll();
    }
  })();

  // ---------- 4. Hero Slider ----------
  var heroContainer = document.getElementById('hero-slides');
  var heroDots = document.getElementById('hero-dots');
  var activeSlideIdx = 0;
  var heroTimer = null;

  if (heroContainer && heroDots) {
    heroContainer.innerHTML = data.heroSlides.map(function (s, idx) {
      return '<div class="hero-slide ' + (idx === 0 ? 'active' : '') + '">' +
        '<img class="hero-slide-img" src="' + s.image + '" alt="' + s.title + '">' +
        '<div class="hero-overlay"></div>' +
        '<div class="hero-content">' +
          '<div class="hero-meta">' + s.badge + '</div>' +
          '<h2 class="hero-title">' + s.title + '</h2>' +
          '<p class="hero-sub">' + s.subtitle + '</p>' +
          '<div class="hero-cta-row">' +
            '<a href="' + s.ctaHref + '" class="btn-pill-teal">' +
              '<span>' + s.ctaText + '</span>' +
              '<span class="btn-pill-arrow"><i class="fas fa-arrow-right"></i></span>' +
            '</a>' +
            '<a href="peta.html" class="btn-pill-outline">' +
              '<i class="fas fa-expand"></i> Mode Layar Penuh' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    }).join('');

    heroDots.innerHTML = data.heroSlides.map(function (s, idx) {
      return '<button type="button" class="hero-dot ' + (idx === 0 ? 'active' : '') +
        '" data-slide-idx="' + idx + '" aria-label="Slide ' + (idx + 1) + '"></button>';
    }).join('');

    function goToSlide(idx) {
      var slides = heroContainer.querySelectorAll('.hero-slide');
      var dots = heroDots.querySelectorAll('.hero-dot');
      activeSlideIdx = (idx + slides.length) % slides.length;
      slides.forEach(function (el, i) { el.classList.toggle('active', i === activeSlideIdx); });
      dots.forEach(function (el, i) { el.classList.toggle('active', i === activeSlideIdx); });
    }

    function startHeroAuto() {
      clearInterval(heroTimer);
      heroTimer = setInterval(function () { goToSlide(activeSlideIdx + 1); }, 6500);
    }
    startHeroAuto();

    document.getElementById('hero-prev').addEventListener('click', function () {
      goToSlide(activeSlideIdx - 1);
      startHeroAuto();
    });
    document.getElementById('hero-next').addEventListener('click', function () {
      goToSlide(activeSlideIdx + 1);
      startHeroAuto();
    });
    heroDots.querySelectorAll('.hero-dot').forEach(function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(parseInt(dot.dataset.slideIdx, 10));
        startHeroAuto();
      });
    });
  }

  // ---------- 5. Scroll Helper (Tidak Tertutup Header Sticky) ----------
  function scrollToMapSmooth() {
    var mapEl = document.getElementById('kembaran-map-workbench');
    if (!mapEl) return;
    var header = document.querySelector('.site-header');
    var headerH = header ? header.offsetHeight : 0;
    var y = mapEl.getBoundingClientRect().top + window.pageYOffset - headerH - 12;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }

  // ---------- 6. Village Cards & Map Controller ----------
  var villageGrid = document.getElementById('village-cards-grid');
  var currentFilter = 'all';

  function renderVillageCards(filterMode, activeVillageName) {
    if (!villageGrid) return;
    currentFilter = filterMode || currentFilter;
    var list = data.villages.slice();
    if (currentFilter === 'detail') {
      list = list.filter(function (v) { return !!v.hasRtRw; });
    } else if (currentFilter === 'area') {
      list.sort(function (a, b) { return b.luasKm2 - a.luasKm2; });
    } else if (currentFilter === 'pop') {
      list.sort(function (a, b) { return b.penduduk - a.penduduk; });
    } else {
      list.sort(function (a, b) { return a.kdepum.localeCompare(b.kdepum); });
    }

    villageGrid.innerHTML = list.map(function (v) {
      var isActive = activeVillageName && activeVillageName.toLowerCase() === v.name.toLowerCase();
      return '<button type="button" class="village-card ' + (isActive ? 'active' : '') +
        '" data-select-village="' + v.name + '" style="--v-color:' + v.color + '">' +
        '<div class="village-card-top">' +
          '<strong>Desa ' + v.name + '</strong>' +
          '<span class="village-mini-tag ' + (v.hasDetailedGis ? 'detail' : '') + '">' + v.detailBadge + '</span>' +
        '</div>' +
        '<div class="village-card-meta">' +
          '<span><i class="fas fa-users" style="color:var(--accent-light)"></i> ' + v.penduduk.toLocaleString('id-ID') + ' jiwa</span>' +
          '<strong>' + v.luasKm2.toFixed(2) + ' km² (' + v.luasHa.toFixed(0) + ' Ha)</strong>' +
        '</div>' +
      '</button>';
    }).join('');

    villageGrid.querySelectorAll('[data-select-village]').forEach(function (card) {
      card.addEventListener('click', function () {
        focusVillageOnMap(card.dataset.selectVillage);
      });
    });
  }

  function focusVillageOnMap(name) {
    if (mapController) {
      mapController.selectVillage(name, { zoom: true });
    }
    scrollToMapSmooth();
  }

  var dbBannerEl = document.getElementById('db-status-banner');
  var workbenchEl = document.getElementById('kembaran-map-workbench');
  var currentChartMetric = 'pop';

  function updateKpiStats() {
    var sortedArea = data.villages.slice().sort(function (a, b) { return b.luasKm2 - a.luasKm2; });
    var sortedPop = data.villages.slice().sort(function (a, b) { return b.penduduk - a.penduduk; });
    var topArea = sortedArea[0];
    var topPop = sortedPop[0];

    var elDesaVal = document.getElementById('kpi-val-desa');
    var elDesaSub = document.getElementById('kpi-sub-desa');
    var elPopVal = document.getElementById('kpi-val-pop');
    var elPopSub = document.getElementById('kpi-sub-pop');
    var elLuasVal = document.getElementById('kpi-val-luas');
    var elLuasSub = document.getElementById('kpi-sub-luas');
    var elTopVal = document.getElementById('kpi-val-top');
    var elTopSub = document.getElementById('kpi-sub-top');

    if (elDesaVal) elDesaVal.textContent = data.villages.length + ' Desa';
    if (elDesaSub && topArea) elDesaSub.textContent = 'Terluas: Desa ' + topArea.name + ' (' + topArea.luasHa.toFixed(2) + ' Ha)';
    if (elPopVal) elPopVal.textContent = data.kecamatan.pendudukTotal.toLocaleString('id-ID');
    if (elPopSub) elPopSub.textContent = data.kecamatan.pendudukLaki.toLocaleString('id-ID') + ' Laki-laki · ' + data.kecamatan.pendudukPerempuan.toLocaleString('id-ID') + ' Perempuan';
    if (elLuasVal) elLuasVal.textContent = data.kecamatan.luasGisKm2.toFixed(2).replace('.', ',') + ' km²';
    if (elLuasSub && data.kecamatan.luasGisKm2 > 0) {
      elLuasSub.textContent = 'Kepadatan rata-rata ~' + Math.round(data.kecamatan.pendudukTotal / data.kecamatan.luasGisKm2).toLocaleString('id-ID') + ' jiwa/km²';
    }
    if (elTopVal && topPop) elTopVal.textContent = topPop.name;
    if (elTopSub && topPop) {
      elTopSub.textContent = topPop.penduduk.toLocaleString('id-ID') + ' jiwa (' + topPop.pendudukLaki.toLocaleString('id-ID') + ' L · ' + topPop.pendudukPerempuan.toLocaleString('id-ID') + ' P)';
    }
  }

  renderVillageCards('all', null);

  document.querySelectorAll('[data-village-filter]').forEach(function (pill) {
    pill.addEventListener('click', function () {
      document.querySelectorAll('[data-village-filter]').forEach(function (p) {
        p.classList.toggle('active', p === pill);
      });
      var selected = null;
      var activeCard = villageGrid.querySelector('.village-card.active');
      if (activeCard) selected = activeCard.dataset.selectVillage;
      renderVillageCards(pill.dataset.villageFilter, selected);
    });
  });

  var resetMapTopBtn = document.getElementById('btn-reset-all-villages');
  if (resetMapTopBtn) {
    resetMapTopBtn.addEventListener('click', function () {
      if (mapController) mapController.resetView();
      renderVillageCards(currentFilter, null);
    });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-jump-village]');
    if (link) {
      e.preventDefault();
      if (navBar) navBar.classList.remove('mobile-open');
      document.querySelectorAll('#header-nav-bar .nav-item.open').forEach(function (it) {
        it.classList.remove('open');
      });
      manualNavLockUntil = Date.now() + 850;
      setActiveNav(link.closest('#nav-villages-dropdown') ? 'dropdown' : '#peta-wilayah');
      focusVillageOnMap(link.dataset.jumpVillage);
    }
  });

  // ---------- 7. Statistics Bar Chart (Penduduk & Luas) ----------
  var areaChartEl = document.getElementById('area-bars-grid');
  var chartTitleEl = document.getElementById('chart-title-text');
  var chartSourceEl = document.getElementById('chart-source-text');

  function renderStatsChart(metric) {
    currentChartMetric = metric || currentChartMetric;
    if (!areaChartEl) return;
    if (currentChartMetric === 'area') {
      if (chartTitleEl) chartTitleEl.textContent = 'Perbandingan Luas Wilayah 16 Desa (Klik desa untuk fokus di peta)';
      if (chartSourceEl) chartSourceEl.textContent = 'Sumber: PostGIS Poligon Batas Administrasi';
      var byArea = data.villages.slice().sort(function (a, b) { return b.luasKm2 - a.luasKm2; });
      var maxKm2 = byArea[0].luasKm2 || 1;
      areaChartEl.innerHTML = byArea.map(function (v) {
        var pct = Math.round((v.luasKm2 / maxKm2) * 100);
        return '<div class="area-bar-row" data-jump-village="' + v.name + '" title="Klik untuk melihat Desa ' + v.name + ' di peta">' +
          '<div class="area-bar-head">' +
            '<span>Desa ' + v.name + '</span>' +
            '<span>' + v.luasKm2.toFixed(2) + ' km² (' + v.luasHa.toFixed(1) + ' Ha)</span>' +
          '</div>' +
          '<div class="area-bar-track">' +
            '<div class="area-bar-fill" style="width:' + pct + '%;background:' + v.color + '"></div>' +
          '</div>' +
        '</div>';
      }).join('');
    } else {
      if (chartTitleEl) chartTitleEl.textContent = 'Perbandingan Jumlah Penduduk 16 Desa (Klik desa untuk fokus di peta)';
      if (chartSourceEl) chartSourceEl.textContent = 'Sumber: Dindukcapil Kab. Banyumas (Semester 1 2025)';
      var byPop = data.villages.slice().sort(function (a, b) { return b.penduduk - a.penduduk; });
      var maxPop = byPop[0].penduduk || 1;
      areaChartEl.innerHTML = byPop.map(function (v) {
        var pct = Math.round((v.penduduk / maxPop) * 100);
        return '<div class="area-bar-row" data-jump-village="' + v.name + '" title="Klik untuk melihat Desa ' + v.name + ' di peta">' +
          '<div class="area-bar-head">' +
            '<span>Desa ' + v.name + '</span>' +
            '<span>' + v.penduduk.toLocaleString('id-ID') + ' jiwa (' + v.luasKm2.toFixed(2) + ' km²)</span>' +
          '</div>' +
          '<div class="area-bar-track">' +
            '<div class="area-bar-fill" style="width:' + pct + '%;background:' + v.color + '"></div>' +
          '</div>' +
        '</div>';
      }).join('');
    }
  }
  renderStatsChart('pop');

  document.querySelectorAll('[data-chart-metric]').forEach(function (pill) {
    pill.addEventListener('click', function () {
      document.querySelectorAll('[data-chart-metric]').forEach(function (p) {
        p.classList.toggle('active', p === pill);
      });
      renderStatsChart(pill.dataset.chartMetric);
    });
  });

  // ---------- 8. Global Search (Desa & Titik Lokasi Live) ----------
  var globalSearchInput = document.getElementById('global-search-input');
  var globalSearchDrop = document.getElementById('global-search-dropdown');
  var globalIndex = [];

  function rebuildGlobalSearchIndex(postgisPayload) {
    globalIndex = [];
    data.villages.forEach(function (item) {
      globalIndex.push({
        title: 'Desa ' + item.name,
        sub: item.penduduk.toLocaleString('id-ID') + ' jiwa · ' + item.luasKm2.toFixed(2) + ' km²',
        village: item.name
      });
    });

    var poiCats = [
      { key: 'pemerintahan', v: 'json_PointPemerintahan_35', cat: 'Pemerintahan' },
      { key: 'kesehatan', v: 'json_PointKesehatan_36', cat: 'Kesehatan' },
      { key: 'pendidikan', v: 'json_PointPendidikan_34', cat: 'Pendidikan' },
      { key: 'ibadah', v: 'json_PointTempatIbadah_28', cat: 'Tempat Ibadah' },
      { key: 'kuliner', v: 'json_PointKuliner_29', cat: 'Kuliner' },
      { key: 'belanja', v: 'json_PointPerbelanjaan_33', cat: 'Pasar & Toko' },
      { key: 'jasa', v: 'json_PointJasa_30', cat: 'Jasa' },
      { key: 'wisata', v: 'json_PointWisata_31', cat: 'Wisata' },
      { key: 'lapangan', v: 'json_PointLapangan_37', cat: 'Lapangan' },
      { key: 'kuburan', v: 'json_PointKuburan_38', cat: 'TPU / Pemakaman' },
      { key: 'peternakan', v: 'json_PointPeternakan_32', cat: 'Peternakan' },
      { key: 'rumah', v: 'json_PointRumah_27', cat: 'Rumah Warga' }
    ];

    if (postgisPayload && postgisPayload.layers && postgisPayload.layers.poi) {
      poiCats.forEach(function (item) {
        var fc = postgisPayload.layers.poi[item.key];
        if (!fc || !fc.features) return;
        fc.features.forEach(function (ft) {
          if (ft.properties && ft.properties.Nama) {
            globalIndex.push({
              title: ft.properties.Nama,
              sub: item.cat + (ft.properties.Desa ? ' · Desa ' + ft.properties.Desa : '') + (ft.properties.Alamat ? ' · ' + ft.properties.Alamat : ''),
              poiQuery: ft.properties.Nama
            });
          }
        });
      });
    } else {
      poiCats.concat([{ key: 'lain', v: 'json_PointWilayahDesaLain_39', cat: 'Titik Desa' }]).forEach(function (item) {
        var obj = window[item.v];
        if (!obj || !obj.features) return;
        obj.features.forEach(function (ft) {
          if (ft.properties && ft.properties.Nama) {
            globalIndex.push({
              title: ft.properties.Nama,
              sub: item.cat + (ft.properties.Alamat ? ' · ' + ft.properties.Alamat : ''),
              poiQuery: ft.properties.Nama
            });
          }
        });
      });
    }
  }

  if (globalSearchInput && globalSearchDrop) {
    function runGlobalSearch() {
      var q = globalSearchInput.value.trim().toLowerCase();
      if (!q) {
        globalSearchDrop.classList.remove('open');
        return;
      }
      var hits = globalIndex.filter(function (it) {
        return it.title.toLowerCase().indexOf(q) !== -1 || it.sub.toLowerCase().indexOf(q) !== -1;
      }).slice(0, 8);

      if (!hits.length) {
        globalSearchDrop.innerHTML = '<div style="padding:10px;font-size:0.8rem;color:var(--muted)">Tidak ditemukan. Coba ketik nama desa, masjid, sekolah, atau toko.</div>';
      } else {
        globalSearchDrop.innerHTML = hits.map(function (h, i) {
          return '<button type="button" class="global-search-item" data-hit="' + i + '">' +
            '<div><strong>' + h.title + '</strong><small>' + h.sub + '</small></div>' +
            '<i class="fas fa-arrow-right" style="font-size:0.75rem;opacity:0.6"></i>' +
          '</button>';
        }).join('');
        globalSearchDrop.querySelectorAll('[data-hit]').forEach(function (btn, i) {
          btn.addEventListener('click', function () {
            var h = hits[i];
            globalSearchDrop.classList.remove('open');
            if (h.village) {
              focusVillageOnMap(h.village);
            } else if (h.poiQuery && mapController) {
              scrollToMapSmooth();
              mapController.search(h.poiQuery);
            }
          });
        });
      }
      globalSearchDrop.classList.add('open');
    }

    globalSearchInput.addEventListener('input', runGlobalSearch);
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.header-search')) globalSearchDrop.classList.remove('open');
    });
  }

  // ---------- 9. Boot Data dari PostGIS (atau Fallback file://) ----------
  function bootMapFromSource() {
    if (typeof window.loadKembaranMapData !== 'function') return;
    window.loadKembaranMapData().then(function (res) {
      if (typeof window.renderKembaranDbBanner === 'function') {
        window.renderKembaranDbBanner(dbBannerEl, res, bootMapFromSource);
      }

      if (res.mode === 'postgis') {
        window.syncKembaranDataFromPayload(res.payload);
        updateKpiStats();
        var activeCard = villageGrid ? villageGrid.querySelector('.village-card.active') : null;
        var activeName = activeCard ? activeCard.dataset.selectVillage : null;
        renderVillageCards(currentFilter, activeName);
        renderStatsChart(currentChartMetric);
        rebuildGlobalSearchIndex(res.payload);

        if (mapController && typeof mapController.reloadData === 'function') {
          mapController.reloadData(res.payload);
        } else if (typeof window.createKembaranMap === 'function') {
          mapController = window.createKembaranMap({
            container: 'kembaran-map-workbench',
            defaultBasemap: 'blank',
            postgisData: res.payload,
            fetchBuildings: window.fetchKembaranBuildings,
            onVillageChange: function (selectedName) {
              renderVillageCards(currentFilter, selectedName);
            }
          });
        }
      } else if (res.mode === 'static') {
        updateKpiStats();
        rebuildGlobalSearchIndex(null);
        if (typeof window.createKembaranMap === 'function') {
          mapController = window.createKembaranMap({
            container: 'kembaran-map-workbench',
            defaultBasemap: 'blank',
            onVillageChange: function (selectedName) {
              renderVillageCards(currentFilter, selectedName);
            }
          });
        }
      } else {
        rebuildGlobalSearchIndex(null);
        if (workbenchEl) {
          workbenchEl.innerHTML =
            '<div class="db-empty-state">' +
              '<i class="fas fa-database"></i>' +
              '<h3>Koneksi ke PostgreSQL (db_kembaran) Diperlukan</h3>' +
              '<p>' + (res.hint || '') + '</p>' +
            '</div>';
        }
      }
    });
  }
  bootMapFromSource();

  // ---------- 10. Footer Village Links ----------
  var footerVillages = document.getElementById('footer-villages-list');
  if (footerVillages) {
    footerVillages.innerHTML = data.villages.map(function (v) {
      return '<a href="#peta-wilayah" data-jump-village="' + v.name + '">Desa ' + v.name + '</a>';
    }).join('');
  }
})();
