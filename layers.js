var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ที่ตั้งคลินิกสัตว์ป่า',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ที่ตั้งคลินิกสัตว์ป่า'
            });
var format__2 = new ol.format.GeoJSON();
var features__2 = format__2.readFeatures(json__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__2.addFeatures(features__2);
var lyr__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__2, 
                style: style__2,
                popuplayertitle: 'คลินิกสัตว์ป่า',
                interactive: true,
                title: '<img src="styles/legend/_2.png" /> คลินิกสัตว์ป่า'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr__1.setVisible(true);lyr__2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr__1,lyr__2];
lyr__1.set('fieldAliases', {'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': 'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน', 'สถานีเพาะเลี้ยงสัตว์ป่า': 'สถานีเพาะเลี้ยงสัตว์ป่า', 'หนองตะเคียนบอน': 'หนองตะเคียนบอน', 'วัฒนานคร': 'วัฒนานคร', 'สระแก้ว': 'สระแก้ว', '13.9760': '13.9760', '102.2953': '102.2953', '48 P': '48 P', '207924': '207924', '1546526': '1546526', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160', '082-9599246': '082-9599246', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', });
lyr__2.set('fieldAliases', {'fid': 'fid', 'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': 'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน', 'สถานีเพาะเลี้ยงสัตว์ป่า': 'สถานีเพาะเลี้ยงสัตว์ป่า', 'หนองตะเคียนบอน': 'หนองตะเคียนบอน', 'วัฒนานคร': 'วัฒนานคร', 'สระแก้ว': 'สระแก้ว', '13.9760': '13.9760', '102.2953': '102.2953', '48 P': '48 P', '207924': '207924', '1546526': '1546526', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160', '082-9599246': '082-9599246', 'field_14': 'field_14', 'field_15': 'field_15', 'field_16': 'field_16', 'field_17': 'field_17', 'field_18': 'field_18', 'field_19': 'field_19', 'field_20': 'field_20', 'field_21': 'field_21', });
lyr__1.set('fieldImages', {'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': '', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': '', 'สถานีเพาะเลี้ยงสัตว์ป่า': '', 'หนองตะเคียนบอน': '', 'วัฒนานคร': '', 'สระแก้ว': '', '13.9760': '', '102.2953': '', '48 P': '', '207924': '', '1546526': '', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': '', '082-9599246': '', 'field_14': '', 'field_15': '', 'field_16': '', 'field_17': '', 'field_18': '', 'field_19': '', 'field_20': '', 'field_21': '', });
lyr__2.set('fieldImages', {'fid': '', 'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': '', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': '', 'สถานีเพาะเลี้ยงสัตว์ป่า': '', 'หนองตะเคียนบอน': '', 'วัฒนานคร': '', 'สระแก้ว': '', '13.9760': '', '102.2953': '', '48 P': '', '207924': '', '1546526': '', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': '', '082-9599246': '', 'field_14': '', 'field_15': '', 'field_16': '', 'field_17': '', 'field_18': '', 'field_19': '', 'field_20': '', 'field_21': '', });
lyr__1.set('fieldLabels', {'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': 'no label', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': 'no label', 'สถานีเพาะเลี้ยงสัตว์ป่า': 'no label', 'หนองตะเคียนบอน': 'no label', 'วัฒนานคร': 'no label', 'สระแก้ว': 'no label', '13.9760': 'no label', '102.2953': 'no label', '48 P': 'no label', '207924': 'no label', '1546526': 'no label', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': 'no label', '082-9599246': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', });
lyr__2.set('fieldLabels', {'fid': 'no label', 'สำนักบริหารพื้นที่อนุรักษ์ที่ 1 (ปราจีนบุรี)': 'no label', 'สถานีเพาะเลี้ยงสัตว์ป่าช่องกล่ำบน': 'no label', 'สถานีเพาะเลี้ยงสัตว์ป่า': 'no label', 'หนองตะเคียนบอน': 'no label', 'วัฒนานคร': 'no label', 'สระแก้ว': 'no label', '13.9760': 'no label', '102.2953': 'no label', '48 P': 'no label', '207924': 'no label', '1546526': 'no label', 'ตำบลหนองตะเคียนบอน อำเภอวัฒนานคร จังหวัดสระแก้ว 27160': 'no label', '082-9599246': 'no label', 'field_14': 'no label', 'field_15': 'no label', 'field_16': 'no label', 'field_17': 'no label', 'field_18': 'no label', 'field_19': 'no label', 'field_20': 'no label', 'field_21': 'no label', });
lyr__2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});