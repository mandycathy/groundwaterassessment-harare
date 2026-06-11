ol.proj.proj4.register(proj4);
var wms_layers = [];

var lyr_OSMStandard_0 = new ol.layer.Tile({
    'title': 'OSM Standard',
    'type': 'base',
    'opacity': 1.000000,
    source: new ol.source.XYZ({
        attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
        url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
    })
});

var format_Faults_1 = new ol.format.GeoJSON();
var features_Faults_1 = format_Faults_1.readFeatures(json_Faults_1,
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Faults_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Faults_1.addFeatures(features_Faults_1);
var lyr_Faults_1 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Faults_1,
    style: style_Faults_1,
    popuplayertitle: 'Faults',
    interactive: true,
    title: '<img src="styles/legend/Faults_1.png" /> Faults'
});

var format_Rivers_2 = new ol.format.GeoJSON();
var features_Rivers_2 = format_Rivers_2.readFeatures(json_Rivers_2,
    {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32736'});
var jsonSource_Rivers_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rivers_2.addFeatures(features_Rivers_2);
var lyr_Rivers_2 = new ol.layer.Vector({
    declutter: false,
    source: jsonSource_Rivers_2,
    style: style_Rivers_2,
    popuplayertitle: 'Rivers',
    interactive: true,
    title: '<img src="styles/legend/Rivers_2.png" /> Rivers'
});

var lyr_GroundwaterPotential_3 = new ol.layer.Image({
    opacity: 0.85,
    title: 'Groundwater Potential<br />\
<img src="styles/legend/GroundwaterPotential_3_0.png" /> VERY LOW<br />\
<img src="styles/legend/GroundwaterPotential_3_1.png" /> LOW<br />\
<img src="styles/legend/GroundwaterPotential_3_2.png" /> MODERATE<br />\
<img src="styles/legend/GroundwaterPotential_3_3.png" /> HIGH<br />\
<img src="styles/legend/GroundwaterPotential_3_4.png" /> VERY HIGH<br />',
    source: new ol.source.ImageStatic({
        url: "./layers/GroundwaterPotential_3.png",
        attributions: ' ',
        projection: 'EPSG:32736',
        alwaysInRange: true,
        imageExtent: [276230.282800, 8003195.529800, 311420.282800, 8045675.529800]
    })
});

lyr_OSMStandard_0.setVisible(true);
lyr_GroundwaterPotential_3.setVisible(true);
lyr_Rivers_2.setVisible(true);
lyr_Faults_1.setVisible(true);

var layersList = [
    lyr_OSMStandard_0,
    lyr_GroundwaterPotential_3,
    lyr_Rivers_2,
    lyr_Faults_1
];

lyr_Faults_1.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'type': 'type'});
lyr_Rivers_2.set('fieldAliases', {'osm_id': 'osm_id', 'code': 'code', 'fclass': 'fclass', 'width': 'width', 'name': 'name'});
lyr_Faults_1.set('fieldImages', {'fid_1': '', 'fid': '', 'type': ''});
lyr_Rivers_2.set('fieldImages', {'osm_id': '', 'code': '', 'fclass': '', 'width': '', 'name': ''});
lyr_Faults_1.set('fieldLabels', {'fid_1': 'no label', 'fid': 'no label', 'type': 'no label'});
lyr_Rivers_2.set('fieldLabels', {'osm_id': 'no label', 'code': 'no label', 'fclass': 'no label', 'width': 'no label', 'name': 'no label'});

lyr_Rivers_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});