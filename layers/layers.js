var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univunion_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_1 = format_aksesibilitas_univunion_1.readFeatures(json_aksesibilitas_univunion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aksesibilitas_univunion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_1.addFeatures(features_aksesibilitas_univunion_1);
var lyr_aksesibilitas_univunion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_1, 
                style: style_aksesibilitas_univunion_1,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_1.png" /> 2,4km (30 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_2.png" /> <br />' });
var format_PTNdisurabaya_2 = new ol.format.GeoJSON();
var features_PTNdisurabaya_2 = format_PTNdisurabaya_2.readFeatures(json_PTNdisurabaya_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNdisurabaya_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdisurabaya_2.addFeatures(features_PTNdisurabaya_2);
var lyr_PTNdisurabaya_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdisurabaya_2, 
                style: style_PTNdisurabaya_2,
                popuplayertitle: 'PTN di surabaya',
                interactive: true,
    title: 'PTN di surabaya<br />\
    <img src="styles/legend/PTNdisurabaya_2_0.png" /> ITS Manyar<br />\
    <img src="styles/legend/PTNdisurabaya_2_1.png" /> ITS Sukolilo<br />\
    <img src="styles/legend/PTNdisurabaya_2_2.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdisurabaya_2_3.png" /> UNAIR A<br />\
    <img src="styles/legend/PTNdisurabaya_2_4.png" /> UNAIR B<br />\
    <img src="styles/legend/PTNdisurabaya_2_5.png" /> UNAIR C<br />\
    <img src="styles/legend/PTNdisurabaya_2_6.png" /> UNESA Ketintang<br />\
    <img src="styles/legend/PTNdisurabaya_2_7.png" /> UNESA Lidah Wetan<br />\
    <img src="styles/legend/PTNdisurabaya_2_8.png" /> UPNV Jatim<br />\
    <img src="styles/legend/PTNdisurabaya_2_9.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_aksesibilitas_univunion_1.setVisible(true);lyr_PTNdisurabaya_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_aksesibilitas_univunion_1,lyr_PTNdisurabaya_2];
lyr_aksesibilitas_univunion_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdisurabaya_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Foto': 'Foto', 'Deskripsi Univ_QS WUR': 'Deskripsi Univ_QS WUR', 'Deskripsi Univ_Didirikan': 'Deskripsi Univ_Didirikan', 'Deskripsi Univ_Fakultas': 'Deskripsi Univ_Fakultas', });
lyr_aksesibilitas_univunion_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdisurabaya_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Foto': 'ExternalResource', 'Deskripsi Univ_QS WUR': 'TextEdit', 'Deskripsi Univ_Didirikan': 'Range', 'Deskripsi Univ_Fakultas': 'TextEdit', });
lyr_aksesibilitas_univunion_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - visible with data', });
lyr_PTNdisurabaya_2.set('fieldLabels', {'fid': 'hidden field', 'Nama': 'inline label - always visible', 'Kampus': 'inline label - visible with data', 'Foto': 'inline label - visible with data', 'Deskripsi Univ_QS WUR': 'inline label - visible with data', 'Deskripsi Univ_Didirikan': 'inline label - visible with data', 'Deskripsi Univ_Fakultas': 'inline label - visible with data', });
lyr_PTNdisurabaya_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});