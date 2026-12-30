var wms_layers = [];


        var lyr_GoogleMaps_0 = new ol.layer.Tile({
            'title': 'Google Maps',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_WilayahRT_1 = new ol.format.GeoJSON();
var features_WilayahRT_1 = format_WilayahRT_1.readFeatures(json_WilayahRT_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahRT_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahRT_1.addFeatures(features_WilayahRT_1);
var lyr_WilayahRT_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahRT_1,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_WilayahRT_1,
                popuplayertitle: 'WilayahRT',
                interactive: false,
    title: 'WilayahRT<br />\
    <img src="styles/legend/WilayahRT_1_0.png" /> RT 01<br />\
    <img src="styles/legend/WilayahRT_1_1.png" /> RT 02<br />\
    <img src="styles/legend/WilayahRT_1_2.png" /> RT 03<br />\
    <img src="styles/legend/WilayahRT_1_3.png" /> RT 04<br />\
    <img src="styles/legend/WilayahRT_1_4.png" /> RT 05<br />\
    <img src="styles/legend/WilayahRT_1_5.png" /> RT 06<br />\
    <img src="styles/legend/WilayahRT_1_6.png" /> RT 07<br />\
    <img src="styles/legend/WilayahRT_1_7.png" /> RT 08<br />' });
var format_WilayahRW_2 = new ol.format.GeoJSON();
var features_WilayahRW_2 = format_WilayahRW_2.readFeatures(json_WilayahRW_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahRW_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahRW_2.addFeatures(features_WilayahRW_2);
var lyr_WilayahRW_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahRW_2,
maxResolution:5.880937891975012,
 minResolution:2.8004466152261966,

                style: style_WilayahRW_2,
                popuplayertitle: 'WilayahRW',
                interactive: false,
    title: 'WilayahRW<br />\
    <img src="styles/legend/WilayahRW_2_0.png" /> RW 01<br />\
    <img src="styles/legend/WilayahRW_2_1.png" /> RW 02<br />\
    <img src="styles/legend/WilayahRW_2_2.png" /> RW 03<br />' });
var format_WilayahDesaKramat_3 = new ol.format.GeoJSON();
var features_WilayahDesaKramat_3 = format_WilayahDesaKramat_3.readFeatures(json_WilayahDesaKramat_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahDesaKramat_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahDesaKramat_3.addFeatures(features_WilayahDesaKramat_3);
var lyr_WilayahDesaKramat_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahDesaKramat_3,
maxResolution:28004.466152261964,
 minResolution:7.00111653806549,

                style: style_WilayahDesaKramat_3,
                popuplayertitle: 'Wilayah Desa Kramat',
                interactive: false,
                title: '<img src="styles/legend/WilayahDesaKramat_3.png" /> Wilayah Desa Kramat'
            });
var format_Bangunan_4 = new ol.format.GeoJSON();
var features_Bangunan_4 = format_Bangunan_4.readFeatures(json_Bangunan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bangunan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bangunan_4.addFeatures(features_Bangunan_4);
var lyr_Bangunan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bangunan_4,
maxResolution:0.28004466152261964,
 
                style: style_Bangunan_4,
                popuplayertitle: 'Bangunan',
                interactive: false,
                title: '<img src="styles/legend/Bangunan_4.png" /> Bangunan'
            });
var format_DesaPurwodadi_poly_5 = new ol.format.GeoJSON();
var features_DesaPurwodadi_poly_5 = format_DesaPurwodadi_poly_5.readFeatures(json_DesaPurwodadi_poly_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPurwodadi_poly_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPurwodadi_poly_5.addFeatures(features_DesaPurwodadi_poly_5);
var lyr_DesaPurwodadi_poly_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPurwodadi_poly_5, 
                style: style_DesaPurwodadi_poly_5,
                popuplayertitle: 'DesaPurwodadi_poly',
                interactive: true,
                title: '<img src="styles/legend/DesaPurwodadi_poly_5.png" /> DesaPurwodadi_poly'
            });
var format_DesaPurwodadi_line_6 = new ol.format.GeoJSON();
var features_DesaPurwodadi_line_6 = format_DesaPurwodadi_line_6.readFeatures(json_DesaPurwodadi_line_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPurwodadi_line_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPurwodadi_line_6.addFeatures(features_DesaPurwodadi_line_6);
var lyr_DesaPurwodadi_line_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPurwodadi_line_6, 
                style: style_DesaPurwodadi_line_6,
                popuplayertitle: 'DesaPurwodadi_line',
                interactive: true,
                title: '<img src="styles/legend/DesaPurwodadi_line_6.png" /> DesaPurwodadi_line'
            });
var format_DesaPurwodadi_7 = new ol.format.GeoJSON();
var features_DesaPurwodadi_7 = format_DesaPurwodadi_7.readFeatures(json_DesaPurwodadi_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaPurwodadi_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaPurwodadi_7.addFeatures(features_DesaPurwodadi_7);
var lyr_DesaPurwodadi_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaPurwodadi_7,
maxResolution:28004.466152261964,
 minResolution:7.00111653806549,

                style: style_DesaPurwodadi_7,
                popuplayertitle: 'DesaPurwodadi',
                interactive: false,
                title: '<img src="styles/legend/DesaPurwodadi_7.png" /> DesaPurwodadi'
            });
var format_DesaKarangtengah_poly_8 = new ol.format.GeoJSON();
var features_DesaKarangtengah_poly_8 = format_DesaKarangtengah_poly_8.readFeatures(json_DesaKarangtengah_poly_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaKarangtengah_poly_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaKarangtengah_poly_8.addFeatures(features_DesaKarangtengah_poly_8);
var lyr_DesaKarangtengah_poly_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaKarangtengah_poly_8, 
                style: style_DesaKarangtengah_poly_8,
                popuplayertitle: 'DesaKarangtengah_poly',
                interactive: true,
                title: '<img src="styles/legend/DesaKarangtengah_poly_8.png" /> DesaKarangtengah_poly'
            });
var format_DesaKarangtengah_line_9 = new ol.format.GeoJSON();
var features_DesaKarangtengah_line_9 = format_DesaKarangtengah_line_9.readFeatures(json_DesaKarangtengah_line_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaKarangtengah_line_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaKarangtengah_line_9.addFeatures(features_DesaKarangtengah_line_9);
var lyr_DesaKarangtengah_line_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaKarangtengah_line_9, 
                style: style_DesaKarangtengah_line_9,
                popuplayertitle: 'DesaKarangtengah_line',
                interactive: true,
                title: '<img src="styles/legend/DesaKarangtengah_line_9.png" /> DesaKarangtengah_line'
            });
var format_DesaKarangTengah_10 = new ol.format.GeoJSON();
var features_DesaKarangTengah_10 = format_DesaKarangTengah_10.readFeatures(json_DesaKarangTengah_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaKarangTengah_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaKarangTengah_10.addFeatures(features_DesaKarangTengah_10);
var lyr_DesaKarangTengah_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaKarangTengah_10,
maxResolution:28004.466152261964,
 minResolution:7.00111653806549,

                style: style_DesaKarangTengah_10,
                popuplayertitle: 'DesaKarangTengah',
                interactive: false,
                title: '<img src="styles/legend/DesaKarangTengah_10.png" /> DesaKarangTengah'
            });
var format_DesaSambengKulon_poly_11 = new ol.format.GeoJSON();
var features_DesaSambengKulon_poly_11 = format_DesaSambengKulon_poly_11.readFeatures(json_DesaSambengKulon_poly_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengKulon_poly_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengKulon_poly_11.addFeatures(features_DesaSambengKulon_poly_11);
var lyr_DesaSambengKulon_poly_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengKulon_poly_11, 
                style: style_DesaSambengKulon_poly_11,
                popuplayertitle: 'DesaSambengKulon_poly',
                interactive: true,
                title: '<img src="styles/legend/DesaSambengKulon_poly_11.png" /> DesaSambengKulon_poly'
            });
var format_DesaSambengKulon_line_12 = new ol.format.GeoJSON();
var features_DesaSambengKulon_line_12 = format_DesaSambengKulon_line_12.readFeatures(json_DesaSambengKulon_line_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengKulon_line_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengKulon_line_12.addFeatures(features_DesaSambengKulon_line_12);
var lyr_DesaSambengKulon_line_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengKulon_line_12, 
                style: style_DesaSambengKulon_line_12,
                popuplayertitle: 'DesaSambengKulon_line',
                interactive: true,
                title: '<img src="styles/legend/DesaSambengKulon_line_12.png" /> DesaSambengKulon_line'
            });
var format_DesaSambengKulon_13 = new ol.format.GeoJSON();
var features_DesaSambengKulon_13 = format_DesaSambengKulon_13.readFeatures(json_DesaSambengKulon_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengKulon_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengKulon_13.addFeatures(features_DesaSambengKulon_13);
var lyr_DesaSambengKulon_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengKulon_13,
maxResolution:28004.466152261964,
 minResolution:7.00111653806549,

                style: style_DesaSambengKulon_13,
                popuplayertitle: 'DesaSambengKulon',
                interactive: false,
                title: '<img src="styles/legend/DesaSambengKulon_13.png" /> DesaSambengKulon'
            });
var format_DesaSambengWetan_poly_14 = new ol.format.GeoJSON();
var features_DesaSambengWetan_poly_14 = format_DesaSambengWetan_poly_14.readFeatures(json_DesaSambengWetan_poly_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengWetan_poly_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengWetan_poly_14.addFeatures(features_DesaSambengWetan_poly_14);
var lyr_DesaSambengWetan_poly_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengWetan_poly_14, 
                style: style_DesaSambengWetan_poly_14,
                popuplayertitle: 'DesaSambengWetan_poly',
                interactive: true,
                title: '<img src="styles/legend/DesaSambengWetan_poly_14.png" /> DesaSambengWetan_poly'
            });
var format_DesaSambengWetan_line_15 = new ol.format.GeoJSON();
var features_DesaSambengWetan_line_15 = format_DesaSambengWetan_line_15.readFeatures(json_DesaSambengWetan_line_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengWetan_line_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengWetan_line_15.addFeatures(features_DesaSambengWetan_line_15);
var lyr_DesaSambengWetan_line_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengWetan_line_15, 
                style: style_DesaSambengWetan_line_15,
                popuplayertitle: 'DesaSambengWetan_line',
                interactive: true,
                title: '<img src="styles/legend/DesaSambengWetan_line_15.png" /> DesaSambengWetan_line'
            });
var format_DesaSambengWetan_16 = new ol.format.GeoJSON();
var features_DesaSambengWetan_16 = format_DesaSambengWetan_16.readFeatures(json_DesaSambengWetan_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaSambengWetan_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaSambengWetan_16.addFeatures(features_DesaSambengWetan_16);
var lyr_DesaSambengWetan_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaSambengWetan_16,
maxResolution:28004.466152261964,
 minResolution:7.00111653806549,

                style: style_DesaSambengWetan_16,
                popuplayertitle: 'DesaSambengWetan',
                interactive: false,
                title: '<img src="styles/legend/DesaSambengWetan_16.png" /> DesaSambengWetan'
            });
var format_KecamatanKembaran_17 = new ol.format.GeoJSON();
var features_KecamatanKembaran_17 = format_KecamatanKembaran_17.readFeatures(json_KecamatanKembaran_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KecamatanKembaran_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KecamatanKembaran_17.addFeatures(features_KecamatanKembaran_17);
var lyr_KecamatanKembaran_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KecamatanKembaran_17, 
                style: style_KecamatanKembaran_17,
                popuplayertitle: 'KecamatanKembaran',
                interactive: true,
                title: '<img src="styles/legend/KecamatanKembaran_17.png" /> KecamatanKembaran'
            });
var format_WilayahKuburan_18 = new ol.format.GeoJSON();
var features_WilayahKuburan_18 = format_WilayahKuburan_18.readFeatures(json_WilayahKuburan_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahKuburan_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahKuburan_18.addFeatures(features_WilayahKuburan_18);
var lyr_WilayahKuburan_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahKuburan_18,
maxResolution:0.28004466152261964,
 
                style: style_WilayahKuburan_18,
                popuplayertitle: 'WilayahKuburan',
                interactive: true,
                title: '<img src="styles/legend/WilayahKuburan_18.png" /> WilayahKuburan'
            });
var format_WilayahLapangan_19 = new ol.format.GeoJSON();
var features_WilayahLapangan_19 = format_WilayahLapangan_19.readFeatures(json_WilayahLapangan_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahLapangan_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahLapangan_19.addFeatures(features_WilayahLapangan_19);
var lyr_WilayahLapangan_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahLapangan_19,
maxResolution:0.28004466152261964,
 
                style: style_WilayahLapangan_19,
                popuplayertitle: 'WilayahLapangan',
                interactive: true,
                title: '<img src="styles/legend/WilayahLapangan_19.png" /> WilayahLapangan'
            });
var format_WilayahKesehatan_20 = new ol.format.GeoJSON();
var features_WilayahKesehatan_20 = format_WilayahKesehatan_20.readFeatures(json_WilayahKesehatan_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahKesehatan_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahKesehatan_20.addFeatures(features_WilayahKesehatan_20);
var lyr_WilayahKesehatan_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahKesehatan_20,
maxResolution:0.28004466152261964,
 
                style: style_WilayahKesehatan_20,
                popuplayertitle: 'WilayahKesehatan',
                interactive: true,
                title: '<img src="styles/legend/WilayahKesehatan_20.png" /> WilayahKesehatan'
            });
var format_WilayahPemerintahan_21 = new ol.format.GeoJSON();
var features_WilayahPemerintahan_21 = format_WilayahPemerintahan_21.readFeatures(json_WilayahPemerintahan_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WilayahPemerintahan_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WilayahPemerintahan_21.addFeatures(features_WilayahPemerintahan_21);
var lyr_WilayahPemerintahan_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WilayahPemerintahan_21,
maxResolution:0.28004466152261964,
 
                style: style_WilayahPemerintahan_21,
                popuplayertitle: 'WilayahPemerintahan',
                interactive: true,
                title: '<img src="styles/legend/WilayahPemerintahan_21.png" /> WilayahPemerintahan'
            });
var format_irigasi_22 = new ol.format.GeoJSON();
var features_irigasi_22 = format_irigasi_22.readFeatures(json_irigasi_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_irigasi_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_irigasi_22.addFeatures(features_irigasi_22);
var lyr_irigasi_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_irigasi_22,
maxResolution:0.7001116538065492,
 
                style: style_irigasi_22,
                popuplayertitle: 'irigasi',
                interactive: true,
                title: '<img src="styles/legend/irigasi_22.png" /> irigasi'
            });
var format_sungai_23 = new ol.format.GeoJSON();
var features_sungai_23 = format_sungai_23.readFeatures(json_sungai_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sungai_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sungai_23.addFeatures(features_sungai_23);
var lyr_sungai_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sungai_23,
maxResolution:7.00111653806549,
 
                style: style_sungai_23,
                popuplayertitle: 'sungai',
                interactive: true,
                title: '<img src="styles/legend/sungai_23.png" /> sungai'
            });
var format_JalanRT_24 = new ol.format.GeoJSON();
var features_JalanRT_24 = format_JalanRT_24.readFeatures(json_JalanRT_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRT_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRT_24.addFeatures(features_JalanRT_24);
var lyr_JalanRT_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRT_24,
maxResolution:0.8401339845678589,
 
                style: style_JalanRT_24,
                popuplayertitle: 'JalanRT',
                interactive: true,
                title: '<img src="styles/legend/JalanRT_24.png" /> JalanRT'
            });
var format_JalanRW_25 = new ol.format.GeoJSON();
var features_JalanRW_25 = format_JalanRW_25.readFeatures(json_JalanRW_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanRW_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanRW_25.addFeatures(features_JalanRW_25);
var lyr_JalanRW_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanRW_25,
maxResolution:2.8004466152261966,
 
                style: style_JalanRW_25,
                popuplayertitle: 'JalanRW',
                interactive: true,
                title: '<img src="styles/legend/JalanRW_25.png" /> JalanRW'
            });
var format_JalanDesa_26 = new ol.format.GeoJSON();
var features_JalanDesa_26 = format_JalanDesa_26.readFeatures(json_JalanDesa_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesa_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesa_26.addFeatures(features_JalanDesa_26);
var lyr_JalanDesa_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesa_26,
maxResolution:5.880937891975012,
 
                style: style_JalanDesa_26,
                popuplayertitle: 'JalanDesa',
                interactive: true,
                title: '<img src="styles/legend/JalanDesa_26.png" /> JalanDesa'
            });
var format_PointRumah_27 = new ol.format.GeoJSON();
var features_PointRumah_27 = format_PointRumah_27.readFeatures(json_PointRumah_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointRumah_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointRumah_27.addFeatures(features_PointRumah_27);
var lyr_PointRumah_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointRumah_27,
maxResolution:0.5600893230452393,
 
                style: style_PointRumah_27,
                popuplayertitle: 'PointRumah',
                interactive: true,
    title: 'PointRumah<br />\
    <img src="styles/legend/PointRumah_27_0.png" /> Rumah Saya<br />\
    <img src="styles/legend/PointRumah_27_1.png" /> Rumah Bu Golda<br />\
    <img src="styles/legend/PointRumah_27_2.png" /> Rumah Bu Harisah<br />\
    <img src="styles/legend/PointRumah_27_3.png" /> Rumah Bu Munarti<br />\
    <img src="styles/legend/PointRumah_27_4.png" /> Rumah Bu Siti Nurjanah<br />\
    <img src="styles/legend/PointRumah_27_5.png" /> Rumah Bu Soimah<br />\
    <img src="styles/legend/PointRumah_27_6.png" /> Rumah Mba Tika<br />\
    <img src="styles/legend/PointRumah_27_7.png" /> Rumah Pak Ade<br />\
    <img src="styles/legend/PointRumah_27_8.png" /> Rumah Pak Agus<br />\
    <img src="styles/legend/PointRumah_27_9.png" /> Rumah Pak Heri<br />\
    <img src="styles/legend/PointRumah_27_10.png" /> Rumah Pak Jundab<br />\
    <img src="styles/legend/PointRumah_27_11.png" /> Rumah Pak Muhemin<br />\
    <img src="styles/legend/PointRumah_27_12.png" /> Rumah Pak Pujo<br />\
    <img src="styles/legend/PointRumah_27_13.png" /> Rumah Pak Ratno<br />\
    <img src="styles/legend/PointRumah_27_14.png" /> Rumah Pak Samid (Ketua RW.03)<br />\
    <img src="styles/legend/PointRumah_27_15.png" /> Rumah Pak Sukamto (Ketua RT)<br />\
    <img src="styles/legend/PointRumah_27_16.png" /> Rumah Pak Sukasto<br />\
    <img src="styles/legend/PointRumah_27_17.png" /> Rumah Pak Wiratno<br />\
    <img src="styles/legend/PointRumah_27_18.png" /> Rumah Pak Yudi<br />' });
var format_PointTempatIbadah_28 = new ol.format.GeoJSON();
var features_PointTempatIbadah_28 = format_PointTempatIbadah_28.readFeatures(json_PointTempatIbadah_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointTempatIbadah_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointTempatIbadah_28.addFeatures(features_PointTempatIbadah_28);
var lyr_PointTempatIbadah_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointTempatIbadah_28,
maxResolution:2.8004466152261966,
 
                style: style_PointTempatIbadah_28,
                popuplayertitle: 'PointTempatIbadah',
                interactive: true,
                title: '<img src="styles/legend/PointTempatIbadah_28.png" /> PointTempatIbadah'
            });
var format_PointKuliner_29 = new ol.format.GeoJSON();
var features_PointKuliner_29 = format_PointKuliner_29.readFeatures(json_PointKuliner_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKuliner_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKuliner_29.addFeatures(features_PointKuliner_29);
var lyr_PointKuliner_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKuliner_29,
maxResolution:1.4002233076130983,
 
                style: style_PointKuliner_29,
                popuplayertitle: 'PointKuliner',
                interactive: true,
                title: '<img src="styles/legend/PointKuliner_29.png" /> PointKuliner'
            });
var format_PointJasa_30 = new ol.format.GeoJSON();
var features_PointJasa_30 = format_PointJasa_30.readFeatures(json_PointJasa_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointJasa_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointJasa_30.addFeatures(features_PointJasa_30);
var lyr_PointJasa_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointJasa_30,
maxResolution:1.4002233076130983,
 
                style: style_PointJasa_30,
                popuplayertitle: 'PointJasa',
                interactive: true,
                title: '<img src="styles/legend/PointJasa_30.png" /> PointJasa'
            });
var format_PointWisata_31 = new ol.format.GeoJSON();
var features_PointWisata_31 = format_PointWisata_31.readFeatures(json_PointWisata_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointWisata_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointWisata_31.addFeatures(features_PointWisata_31);
var lyr_PointWisata_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointWisata_31,
maxResolution:1.4002233076130983,
 
                style: style_PointWisata_31,
                popuplayertitle: 'PointWisata',
                interactive: true,
                title: '<img src="styles/legend/PointWisata_31.png" /> PointWisata'
            });
var format_PointPeternakan_32 = new ol.format.GeoJSON();
var features_PointPeternakan_32 = format_PointPeternakan_32.readFeatures(json_PointPeternakan_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPeternakan_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPeternakan_32.addFeatures(features_PointPeternakan_32);
var lyr_PointPeternakan_32 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPeternakan_32,
maxResolution:1.4002233076130983,
 
                style: style_PointPeternakan_32,
                popuplayertitle: 'PointPeternakan',
                interactive: true,
                title: '<img src="styles/legend/PointPeternakan_32.png" /> PointPeternakan'
            });
var format_PointPerbelanjaan_33 = new ol.format.GeoJSON();
var features_PointPerbelanjaan_33 = format_PointPerbelanjaan_33.readFeatures(json_PointPerbelanjaan_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPerbelanjaan_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPerbelanjaan_33.addFeatures(features_PointPerbelanjaan_33);
var lyr_PointPerbelanjaan_33 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPerbelanjaan_33,
maxResolution:2.5204019537035762,
 
                style: style_PointPerbelanjaan_33,
                popuplayertitle: 'PointPerbelanjaan',
                interactive: true,
                title: '<img src="styles/legend/PointPerbelanjaan_33.png" /> PointPerbelanjaan'
            });
var format_PointPendidikan_34 = new ol.format.GeoJSON();
var features_PointPendidikan_34 = format_PointPendidikan_34.readFeatures(json_PointPendidikan_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPendidikan_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPendidikan_34.addFeatures(features_PointPendidikan_34);
var lyr_PointPendidikan_34 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPendidikan_34,
maxResolution:2.8004466152261966,
 
                style: style_PointPendidikan_34,
                popuplayertitle: 'PointPendidikan',
                interactive: true,
                title: '<img src="styles/legend/PointPendidikan_34.png" /> PointPendidikan'
            });
var format_PointPemerintahan_35 = new ol.format.GeoJSON();
var features_PointPemerintahan_35 = format_PointPemerintahan_35.readFeatures(json_PointPemerintahan_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointPemerintahan_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointPemerintahan_35.addFeatures(features_PointPemerintahan_35);
var lyr_PointPemerintahan_35 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointPemerintahan_35,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_PointPemerintahan_35,
                popuplayertitle: 'PointPemerintahan',
                interactive: true,
                title: '<img src="styles/legend/PointPemerintahan_35.png" /> PointPemerintahan'
            });
var format_PointKesehatan_36 = new ol.format.GeoJSON();
var features_PointKesehatan_36 = format_PointKesehatan_36.readFeatures(json_PointKesehatan_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKesehatan_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKesehatan_36.addFeatures(features_PointKesehatan_36);
var lyr_PointKesehatan_36 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKesehatan_36,
maxResolution:7.00111653806549,
 minResolution:0.28004466152261964,

                style: style_PointKesehatan_36,
                popuplayertitle: 'PointKesehatan',
                interactive: true,
                title: '<img src="styles/legend/PointKesehatan_36.png" /> PointKesehatan'
            });
var format_PointLapangan_37 = new ol.format.GeoJSON();
var features_PointLapangan_37 = format_PointLapangan_37.readFeatures(json_PointLapangan_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointLapangan_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointLapangan_37.addFeatures(features_PointLapangan_37);
var lyr_PointLapangan_37 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointLapangan_37,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_PointLapangan_37,
                popuplayertitle: 'PointLapangan',
                interactive: true,
                title: '<img src="styles/legend/PointLapangan_37.png" /> PointLapangan'
            });
var format_PointKuburan_38 = new ol.format.GeoJSON();
var features_PointKuburan_38 = format_PointKuburan_38.readFeatures(json_PointKuburan_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PointKuburan_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PointKuburan_38.addFeatures(features_PointKuburan_38);
var lyr_PointKuburan_38 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PointKuburan_38,
maxResolution:2.8004466152261966,
 minResolution:0.28004466152261964,

                style: style_PointKuburan_38,
                popuplayertitle: 'PointKuburan',
                interactive: true,
                title: '<img src="styles/legend/PointKuburan_38.png" /> PointKuburan'
            });

lyr_GoogleMaps_0.setVisible(true);lyr_WilayahRT_1.setVisible(true);lyr_WilayahRW_2.setVisible(true);lyr_WilayahDesaKramat_3.setVisible(true);lyr_Bangunan_4.setVisible(true);lyr_DesaPurwodadi_poly_5.setVisible(true);lyr_DesaPurwodadi_line_6.setVisible(true);lyr_DesaPurwodadi_7.setVisible(true);lyr_DesaKarangtengah_poly_8.setVisible(true);lyr_DesaKarangtengah_line_9.setVisible(true);lyr_DesaKarangTengah_10.setVisible(true);lyr_DesaSambengKulon_poly_11.setVisible(true);lyr_DesaSambengKulon_line_12.setVisible(true);lyr_DesaSambengKulon_13.setVisible(true);lyr_DesaSambengWetan_poly_14.setVisible(true);lyr_DesaSambengWetan_line_15.setVisible(true);lyr_DesaSambengWetan_16.setVisible(true);lyr_KecamatanKembaran_17.setVisible(true);lyr_WilayahKuburan_18.setVisible(true);lyr_WilayahLapangan_19.setVisible(true);lyr_WilayahKesehatan_20.setVisible(true);lyr_WilayahPemerintahan_21.setVisible(true);lyr_irigasi_22.setVisible(true);lyr_sungai_23.setVisible(true);lyr_JalanRT_24.setVisible(true);lyr_JalanRW_25.setVisible(true);lyr_JalanDesa_26.setVisible(true);lyr_PointRumah_27.setVisible(true);lyr_PointTempatIbadah_28.setVisible(true);lyr_PointKuliner_29.setVisible(true);lyr_PointJasa_30.setVisible(true);lyr_PointWisata_31.setVisible(true);lyr_PointPeternakan_32.setVisible(true);lyr_PointPerbelanjaan_33.setVisible(true);lyr_PointPendidikan_34.setVisible(true);lyr_PointPemerintahan_35.setVisible(true);lyr_PointKesehatan_36.setVisible(true);lyr_PointLapangan_37.setVisible(true);lyr_PointKuburan_38.setVisible(true);
var layersList = [lyr_GoogleMaps_0,lyr_WilayahRT_1,lyr_WilayahRW_2,lyr_WilayahDesaKramat_3,lyr_Bangunan_4,lyr_DesaPurwodadi_poly_5,lyr_DesaPurwodadi_line_6,lyr_DesaPurwodadi_7,lyr_DesaKarangtengah_poly_8,lyr_DesaKarangtengah_line_9,lyr_DesaKarangTengah_10,lyr_DesaSambengKulon_poly_11,lyr_DesaSambengKulon_line_12,lyr_DesaSambengKulon_13,lyr_DesaSambengWetan_poly_14,lyr_DesaSambengWetan_line_15,lyr_DesaSambengWetan_16,lyr_KecamatanKembaran_17,lyr_WilayahKuburan_18,lyr_WilayahLapangan_19,lyr_WilayahKesehatan_20,lyr_WilayahPemerintahan_21,lyr_irigasi_22,lyr_sungai_23,lyr_JalanRT_24,lyr_JalanRW_25,lyr_JalanDesa_26,lyr_PointRumah_27,lyr_PointTempatIbadah_28,lyr_PointKuliner_29,lyr_PointJasa_30,lyr_PointWisata_31,lyr_PointPeternakan_32,lyr_PointPerbelanjaan_33,lyr_PointPendidikan_34,lyr_PointPemerintahan_35,lyr_PointKesehatan_36,lyr_PointLapangan_37,lyr_PointKuburan_38];
lyr_WilayahRT_1.set('fieldAliases', {'id': 'id', 'NamaTempat': 'NamaTempat', 'Luas_Ha': 'Luas_Ha', });
lyr_WilayahRW_2.set('fieldAliases', {'id': 'id', 'NamaTempat': 'NamaTempat', 'Luas_Ha': 'Luas_Ha', });
lyr_WilayahDesaKramat_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_Ha': 'Luas_Ha', });
lyr_Bangunan_4.set('fieldAliases', {'id': 'id', });
lyr_DesaPurwodadi_poly_5.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'building': 'building', 'addr_full': 'addr_full', 'name': 'name', });
lyr_DesaPurwodadi_line_6.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_DesaPurwodadi_7.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_Ha': 'Luas_Ha', });
lyr_DesaKarangtengah_poly_8.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'building': 'building', 'addr_full': 'addr_full', 'name': 'name', });
lyr_DesaKarangtengah_line_9.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_DesaKarangTengah_10.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_Ha': 'Luas_Ha', });
lyr_DesaSambengKulon_poly_11.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'building': 'building', 'addr_full': 'addr_full', 'name': 'name', });
lyr_DesaSambengKulon_line_12.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_DesaSambengKulon_13.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_Ha': 'Luas_Ha', });
lyr_DesaSambengWetan_poly_14.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'amenity': 'amenity', 'building': 'building', 'addr_full': 'addr_full', 'name': 'name', });
lyr_DesaSambengWetan_line_15.set('fieldAliases', {'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'waterway': 'waterway', });
lyr_DesaSambengWetan_16.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Luas_Ha': 'Luas_Ha', });
lyr_KecamatanKembaran_17.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Status': 'Status', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_WilayahKuburan_18.set('fieldAliases', {'Nama': 'Nama', 'SuratTanah': 'SuratTanah', 'Luas_m2': 'Luas_m2', });
lyr_WilayahLapangan_19.set('fieldAliases', {'Nama': 'Nama', 'SuratTanah': 'SuratTanah', 'Luas_m2': 'Luas_m2', });
lyr_WilayahKesehatan_20.set('fieldAliases', {'id': 'id', 'NamaTempat': 'NamaTempat', 'Luas': 'Luas', 'Lebar': 'Lebar', 'Panjang': 'Panjang', 'SuratTanah': 'SuratTanah', });
lyr_WilayahPemerintahan_21.set('fieldAliases', {'id': 'id', 'NamaTempat': 'NamaTempat', 'Luas': 'Luas', 'Lebar': 'Lebar', 'Panjang': 'Panjang', 'SuratTanah': 'SuratTanah', });
lyr_irigasi_22.set('fieldAliases', {'JI': 'JI', 'Kedalaman': 'Kedalaman', 'Lebar': 'Lebar', 'Long': 'Long', 'Lat': 'Lat', });
lyr_sungai_23.set('fieldAliases', {'NS': 'NS', 'KS': 'KS', 'Long': 'Long', 'Lat': 'Lat', });
lyr_JalanRT_24.set('fieldAliases', {'NJ': 'NJ', 'LJ': 'LJ', 'Long': 'Long', 'Lat': 'Lat', });
lyr_JalanRW_25.set('fieldAliases', {'NJ': 'NJ', 'LJ': 'LJ', 'Lat': 'Lat', 'Long': 'Long', });
lyr_JalanDesa_26.set('fieldAliases', {'NJ': 'NJ', 'LJ': 'LJ', 'long': 'long', 'lat': 'lat', });
lyr_PointRumah_27.set('fieldAliases', {'id': 'id', 'Nama': 'Nama', 'JmKeluarga': 'JmKeluarga', 'Luas': 'Luas', });
lyr_PointTempatIbadah_28.set('fieldAliases', {'Nama': 'Nama', 'Jenis': 'Jenis', 'Alamat': 'Alamat', });
lyr_PointKuliner_29.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Jenis': 'Jenis', 'Menu_Utama': 'Menu_Utama', 'Jam_Buka': 'Jam_Buka', 'Kisaran': 'Kisaran', });
lyr_PointJasa_30.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'NoTelp': 'NoTelp', 'Jenis': 'Jenis', 'Keterangan': 'Keterangan', 'Jam_Buka': 'Jam_Buka', });
lyr_PointWisata_31.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Jenis': 'Jenis', 'Keterangan': 'Keterangan', 'NoTelp': 'NoTelp', 'Jam_Buka': 'Jam_Buka', });
lyr_PointPeternakan_32.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'NoTelp': 'NoTelp', 'Jenis': 'Jenis', 'Jam_Buka': 'Jam_Buka', 'Keterangan': 'Keterangan', });
lyr_PointPerbelanjaan_33.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'NoTelp': 'NoTelp', 'Jenis': 'Jenis', 'Jam_Buka': 'Jam_Buka', 'Keterangan': 'Keterangan', });
lyr_PointPendidikan_34.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Jenjang': 'Jenjang', });
lyr_PointPemerintahan_35.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Email': 'Email', 'NoTelp': 'NoTelp', });
lyr_PointKesehatan_36.set('fieldAliases', {'Nama': 'Nama', 'NoTelp': 'NoTelp', 'Alamat': 'Alamat', 'Email': 'Email', });
lyr_PointLapangan_37.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Kondisi': 'Kondisi', });
lyr_PointKuburan_38.set('fieldAliases', {'Nama': 'Nama', 'Alamat': 'Alamat', 'Jenis': 'Jenis', });
lyr_WilayahRT_1.set('fieldImages', {'id': 'TextEdit', 'NamaTempat': 'TextEdit', 'Luas_Ha': '', });
lyr_WilayahRW_2.set('fieldImages', {'id': 'TextEdit', 'NamaTempat': 'TextEdit', 'Luas_Ha': '', });
lyr_WilayahDesaKramat_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_Ha': '', });
lyr_Bangunan_4.set('fieldImages', {'id': 'TextEdit', });
lyr_DesaPurwodadi_poly_5.set('fieldImages', {'osm_id': '', 'osm_type': '', 'amenity': '', 'building': '', 'addr_full': '', 'name': '', });
lyr_DesaPurwodadi_line_6.set('fieldImages', {'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_DesaPurwodadi_7.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_Ha': '', });
lyr_DesaKarangtengah_poly_8.set('fieldImages', {'osm_id': '', 'osm_type': '', 'amenity': '', 'building': '', 'addr_full': '', 'name': '', });
lyr_DesaKarangtengah_line_9.set('fieldImages', {'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_DesaKarangTengah_10.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_Ha': '', });
lyr_DesaSambengKulon_poly_11.set('fieldImages', {'osm_id': '', 'osm_type': '', 'amenity': '', 'building': '', 'addr_full': '', 'name': '', });
lyr_DesaSambengKulon_line_12.set('fieldImages', {'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_DesaSambengKulon_13.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_Ha': '', });
lyr_DesaSambengWetan_poly_14.set('fieldImages', {'osm_id': '', 'osm_type': '', 'amenity': '', 'building': '', 'addr_full': '', 'name': '', });
lyr_DesaSambengWetan_line_15.set('fieldImages', {'osm_id': '', 'osm_type': '', 'name': '', 'waterway': '', });
lyr_DesaSambengWetan_16.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Luas_Ha': '', });
lyr_KecamatanKembaran_17.set('fieldImages', {'OBJECTID': 'TextEdit', 'NAMOBJ': 'TextEdit', 'FCODE': 'TextEdit', 'REMARK': 'TextEdit', 'METADATA': 'TextEdit', 'SRS_ID': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDPBPS': 'TextEdit', 'KDPKAB': 'TextEdit', 'KDPPUM': 'TextEdit', 'LUASWH': 'TextEdit', 'TIPADM': 'TextEdit', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'TextEdit', 'WIADKK': 'TextEdit', 'WIADPR': 'TextEdit', 'WIADKD': 'TextEdit', 'UUPP': 'TextEdit', 'Status': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_WilayahKuburan_18.set('fieldImages', {'Nama': 'TextEdit', 'SuratTanah': 'TextEdit', 'Luas_m2': '', });
lyr_WilayahLapangan_19.set('fieldImages', {'Nama': 'TextEdit', 'SuratTanah': 'TextEdit', 'Luas_m2': '', });
lyr_WilayahKesehatan_20.set('fieldImages', {'id': 'TextEdit', 'NamaTempat': 'TextEdit', 'Luas': 'TextEdit', 'Lebar': 'TextEdit', 'Panjang': 'TextEdit', 'SuratTanah': 'TextEdit', });
lyr_WilayahPemerintahan_21.set('fieldImages', {'id': 'TextEdit', 'NamaTempat': 'TextEdit', 'Luas': 'TextEdit', 'Lebar': 'TextEdit', 'Panjang': 'TextEdit', 'SuratTanah': 'TextEdit', });
lyr_irigasi_22.set('fieldImages', {'JI': 'TextEdit', 'Kedalaman': 'TextEdit', 'Lebar': 'TextEdit', 'Long': 'TextEdit', 'Lat': 'TextEdit', });
lyr_sungai_23.set('fieldImages', {'NS': 'TextEdit', 'KS': 'TextEdit', 'Long': 'TextEdit', 'Lat': 'TextEdit', });
lyr_JalanRT_24.set('fieldImages', {'NJ': 'TextEdit', 'LJ': 'TextEdit', 'Long': 'TextEdit', 'Lat': 'TextEdit', });
lyr_JalanRW_25.set('fieldImages', {'NJ': 'TextEdit', 'LJ': 'TextEdit', 'Lat': 'TextEdit', 'Long': 'TextEdit', });
lyr_JalanDesa_26.set('fieldImages', {'NJ': 'TextEdit', 'LJ': 'TextEdit', 'long': 'TextEdit', 'lat': 'TextEdit', });
lyr_PointRumah_27.set('fieldImages', {'id': 'TextEdit', 'Nama': 'TextEdit', 'JmKeluarga': 'TextEdit', 'Luas': 'TextEdit', });
lyr_PointTempatIbadah_28.set('fieldImages', {'Nama': 'TextEdit', 'Jenis': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_PointKuliner_29.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', 'Menu_Utama': 'TextEdit', 'Jam_Buka': 'TextEdit', 'Kisaran': 'TextEdit', });
lyr_PointJasa_30.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'NoTelp': 'TextEdit', 'Jenis': 'TextEdit', 'Keterangan': 'TextEdit', 'Jam_Buka': 'TextEdit', });
lyr_PointWisata_31.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', 'Keterangan': 'TextEdit', 'NoTelp': 'TextEdit', 'Jam_Buka': 'TextEdit', });
lyr_PointPeternakan_32.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'NoTelp': 'TextEdit', 'Jenis': 'TextEdit', 'Jam_Buka': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_PointPerbelanjaan_33.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'NoTelp': 'TextEdit', 'Jenis': 'TextEdit', 'Jam_Buka': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_PointPendidikan_34.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Jenjang': 'TextEdit', });
lyr_PointPemerintahan_35.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Email': 'TextEdit', 'NoTelp': 'TextEdit', });
lyr_PointKesehatan_36.set('fieldImages', {'Nama': 'TextEdit', 'NoTelp': 'TextEdit', 'Alamat': 'TextEdit', 'Email': 'TextEdit', });
lyr_PointLapangan_37.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Kondisi': 'TextEdit', });
lyr_PointKuburan_38.set('fieldImages', {'Nama': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', });
lyr_WilayahRT_1.set('fieldLabels', {'id': 'no label', 'NamaTempat': 'no label', 'Luas_Ha': 'no label', });
lyr_WilayahRW_2.set('fieldLabels', {'id': 'no label', 'NamaTempat': 'no label', 'Luas_Ha': 'no label', });
lyr_WilayahDesaKramat_3.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_Ha': 'no label', });
lyr_Bangunan_4.set('fieldLabels', {'id': 'no label', });
lyr_DesaPurwodadi_poly_5.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'building': 'no label', 'addr_full': 'no label', 'name': 'no label', });
lyr_DesaPurwodadi_line_6.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_DesaPurwodadi_7.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_Ha': 'no label', });
lyr_DesaKarangtengah_poly_8.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'building': 'no label', 'addr_full': 'no label', 'name': 'no label', });
lyr_DesaKarangtengah_line_9.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_DesaKarangTengah_10.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_Ha': 'no label', });
lyr_DesaSambengKulon_poly_11.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'building': 'no label', 'addr_full': 'no label', 'name': 'no label', });
lyr_DesaSambengKulon_line_12.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_DesaSambengKulon_13.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_Ha': 'no label', });
lyr_DesaSambengWetan_poly_14.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'amenity': 'no label', 'building': 'no label', 'addr_full': 'no label', 'name': 'no label', });
lyr_DesaSambengWetan_line_15.set('fieldLabels', {'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'waterway': 'no label', });
lyr_DesaSambengWetan_16.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Luas_Ha': 'no label', });
lyr_KecamatanKembaran_17.set('fieldLabels', {'OBJECTID': 'no label', 'NAMOBJ': 'no label', 'FCODE': 'no label', 'REMARK': 'no label', 'METADATA': 'no label', 'SRS_ID': 'no label', 'KDBBPS': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDPBPS': 'no label', 'KDPKAB': 'no label', 'KDPPUM': 'no label', 'LUASWH': 'no label', 'TIPADM': 'no label', 'WADMKC': 'no label', 'WADMKD': 'no label', 'WADMKK': 'no label', 'WADMPR': 'no label', 'WIADKC': 'no label', 'WIADKK': 'no label', 'WIADPR': 'no label', 'WIADKD': 'no label', 'UUPP': 'no label', 'Status': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_WilayahKuburan_18.set('fieldLabels', {'Nama': 'no label', 'SuratTanah': 'no label', 'Luas_m2': 'no label', });
lyr_WilayahLapangan_19.set('fieldLabels', {'Nama': 'no label', 'SuratTanah': 'no label', 'Luas_m2': 'no label', });
lyr_WilayahKesehatan_20.set('fieldLabels', {'id': 'no label', 'NamaTempat': 'no label', 'Luas': 'no label', 'Lebar': 'no label', 'Panjang': 'no label', 'SuratTanah': 'no label', });
lyr_WilayahPemerintahan_21.set('fieldLabels', {'id': 'no label', 'NamaTempat': 'no label', 'Luas': 'no label', 'Lebar': 'no label', 'Panjang': 'no label', 'SuratTanah': 'no label', });
lyr_irigasi_22.set('fieldLabels', {'JI': 'no label', 'Kedalaman': 'no label', 'Lebar': 'no label', 'Long': 'no label', 'Lat': 'no label', });
lyr_sungai_23.set('fieldLabels', {'NS': 'no label', 'KS': 'no label', 'Long': 'no label', 'Lat': 'no label', });
lyr_JalanRT_24.set('fieldLabels', {'NJ': 'no label', 'LJ': 'no label', 'Long': 'no label', 'Lat': 'no label', });
lyr_JalanRW_25.set('fieldLabels', {'NJ': 'no label', 'LJ': 'no label', 'Lat': 'no label', 'Long': 'no label', });
lyr_JalanDesa_26.set('fieldLabels', {'NJ': 'no label', 'LJ': 'no label', 'long': 'no label', 'lat': 'no label', });
lyr_PointRumah_27.set('fieldLabels', {'id': 'no label', 'Nama': 'no label', 'JmKeluarga': 'no label', 'Luas': 'no label', });
lyr_PointTempatIbadah_28.set('fieldLabels', {'Nama': 'no label', 'Jenis': 'no label', 'Alamat': 'no label', });
lyr_PointKuliner_29.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Jenis': 'no label', 'Menu_Utama': 'no label', 'Jam_Buka': 'no label', 'Kisaran': 'no label', });
lyr_PointJasa_30.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'NoTelp': 'no label', 'Jenis': 'no label', 'Keterangan': 'no label', 'Jam_Buka': 'no label', });
lyr_PointWisata_31.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Jenis': 'no label', 'Keterangan': 'no label', 'NoTelp': 'no label', 'Jam_Buka': 'no label', });
lyr_PointPeternakan_32.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'NoTelp': 'no label', 'Jenis': 'no label', 'Jam_Buka': 'no label', 'Keterangan': 'no label', });
lyr_PointPerbelanjaan_33.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'NoTelp': 'no label', 'Jenis': 'no label', 'Jam_Buka': 'no label', 'Keterangan': 'no label', });
lyr_PointPendidikan_34.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Jenjang': 'no label', });
lyr_PointPemerintahan_35.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Email': 'no label', 'NoTelp': 'no label', });
lyr_PointKesehatan_36.set('fieldLabels', {'Nama': 'no label', 'NoTelp': 'no label', 'Alamat': 'no label', 'Email': 'header label - visible with data', });
lyr_PointLapangan_37.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Kondisi': 'no label', });
lyr_PointKuburan_38.set('fieldLabels', {'Nama': 'no label', 'Alamat': 'no label', 'Jenis': 'no label', });
lyr_PointKuburan_38.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});