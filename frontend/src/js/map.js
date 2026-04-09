// ===============================
// 📍 FIXED LOCATIONS
// ===============================
const start = [22.570281, 88.389928];
const destination = [22.566335, 88.392686];

// ===============================
// 🗺️ MAP INIT
// ===============================
const map = L.map('map', { zoomControl: false }).setView(start, 15);
L.control.zoom({ position: 'bottomright' }).addTo(map);

L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// ===============================
// 📌 MARKERS (GLOWING CUSTOM SVGS)
// ===============================
const createPin = (colorClass) => L.divIcon({
  className: 'custom-div-icon',
  html: `<div class="marker-pin ${colorClass}"></div>`,
  iconSize: [30, 42],
  iconAnchor: [15, 42]
});

let startMarker = L.marker(start, { icon: createPin('deep-blue-pin') }).addTo(map)
  .bindPopup("Your Location (Start)");
let destMarker = L.marker(destination, { icon: createPin('red-pin') }).bindPopup("Destination");

// ===============================
// 🛣️ ROUTES (CLEANED)
// ===============================

// 🔴 Route 1
const route1Coords = [
  [22.570304, 88.389933],
  [22.570262, 88.389894],
  [22.570200, 88.389940],
  [22.570120, 88.389988],
  [22.570010, 88.390059],
  [22.569934, 88.390108],
  [22.569842, 88.390170],
  [22.569761, 88.390222],
  [22.569664, 88.390287],
  [22.569570, 88.390364],
  [22.569487, 88.390434],
  [22.569427, 88.390487],
  [22.569322, 88.390578],
  [22.569237, 88.390648],
  [22.569142, 88.390734],
  [22.568960, 88.390898],
  [22.568878, 88.390980],
  [22.568760, 88.391090],
  [22.568630, 88.391215],
  [22.568549, 88.391292],
  [22.568408, 88.391419],
  [22.568304, 88.391514],
  [22.568168, 88.391635],
  [22.567979, 88.391803],
  [22.567731, 88.392022],
  [22.567562, 88.392177],
  [22.567397, 88.392328],
  [22.567335, 88.392388],
  [22.567259, 88.392465],
  [22.567063, 88.392461],
  [22.566904, 88.392463],
  [22.566612, 88.392468],
  [22.566557, 88.392478],
  [22.566485, 88.392508],
  [22.566442, 88.392539],
  [22.566404, 88.392589],
  [22.566370, 88.392659],
  [22.566358, 88.392694]
];

// 🔵 Route 2
const route2Coords = [
  [22.570304, 88.389933],
  [22.570262, 88.389894],
  [22.570205, 88.389795],
  [22.570007, 88.389761],
  [22.569778, 88.389724],
  [22.569561, 88.389689],
  [22.569356, 88.389646],
  [22.569199, 88.389620],
  [22.568990, 88.389597],
  [22.568756, 88.389575],
  [22.568594, 88.389552],
  [22.568543, 88.389813],
  [22.568500, 88.390029],
  [22.568458, 88.390263],
  [22.568407, 88.390552],
  [22.568391, 88.390777],
  [22.568378, 88.390976],
  [22.568375, 88.391072],
  [22.568243, 88.391066],
  [22.567928, 88.391052],
  [22.567644, 88.391041],
  [22.567529, 88.391033],
  [22.567475, 88.391030],
  [22.567477, 88.391218],
  [22.567452, 88.391317],
  [22.567429, 88.391386],
  [22.567388, 88.391460],
  [22.567348, 88.391476],
  [22.567301, 88.391615],
  [22.567275, 88.391701],
  [22.567226, 88.391930],
  [22.567182, 88.392122],
  [22.567138, 88.392296],
  [22.567110, 88.392459],
  [22.566903, 88.392463],
  [22.566637, 88.392465],
  [22.566534, 88.392486],
  [22.566478, 88.392508],
  [22.566435, 88.392548],
  [22.566403, 88.392590],
  [22.566371, 88.392661],
  [22.566358, 88.392694]
];

// ⚫ Route 3 (FIXED)
const route3Coords = [
  [22.570304, 88.389933],
  [22.570274, 88.389966],
  [22.570293, 88.390093],
  [22.570290, 88.390201],
  [22.570259, 88.390454],
  [22.570223, 88.390736],
  [22.570184, 88.391052],
  [22.570163, 88.391199],
  [22.570144, 88.391328],
  [22.570109, 88.391529],
  [22.570087, 88.391676],
  [22.570048, 88.391924],
  [22.570020, 88.392128],
  [22.569979, 88.392327],
  [22.569960, 88.392327],
  [22.569733, 88.392285],
  [22.569497, 88.392243],
  [22.569373, 88.392220],
  [22.569276, 88.392210],
  [22.569164, 88.392205],
  [22.568955, 88.392208],
  [22.568855, 88.392221],
  [22.568743, 88.392231],
  [22.568735, 88.392229],
  [22.568471, 88.392288],
  [22.568281, 88.392057],
  [22.568181, 88.391940],
  [22.568089, 88.391840],
  [22.567897, 88.392009],
  [22.567729, 88.392160],
  [22.567449, 88.392411],
  [22.567395, 88.392334],
  [22.567256, 88.392468],
  [22.566975, 88.392461],
  [22.566620, 88.392463],
  [22.566529, 88.392488],
  [22.566480, 88.392511],
  [22.566443, 88.392539],
  [22.566408, 88.392587],
  [22.566372, 88.392664],
  [22.566358, 88.392694]
];

// 🟢 Route 4
const route4Coords = [
  [22.570304, 88.389933],
  [22.570274, 88.389966],
  [22.570293, 88.390093],
  [22.570290, 88.390201],
  [22.570259, 88.390454],
  [22.570223, 88.390736],
  [22.570184, 88.391052],
  [22.570163, 88.391199],
  [22.570144, 88.391328],
  [22.570109, 88.391529],
  [22.570087, 88.391676],
  [22.570048, 88.391924],
  [22.570020, 88.392128],
  [22.569979, 88.392327],
  [22.569960, 88.392327],
  [22.569733, 88.392285],
  [22.569497, 88.392243],
  [22.569373, 88.392220],
  [22.569276, 88.392210],
  [22.569164, 88.392205],
  [22.568955, 88.392208],
  [22.568855, 88.392221],
  [22.568743, 88.392231],
  [22.568735, 88.392229],
  [22.568471, 88.392288],
  [22.568268, 88.392350],
  [22.567943, 88.392451],
  [22.567700, 88.392522],
  [22.567564, 88.392541],
  [22.567462, 88.392435],
  [22.567398, 88.392328],
  [22.567227, 88.392486],
  [22.566944, 88.392467],
  [22.566651, 88.392466],
  [22.566506, 88.392497],
  [22.566426, 88.392568],
  [22.566358, 88.392694]
];

// ===============================
// 🎨 POLYLINES
// ===============================
let route1 = L.polyline(route1Coords, { color: 'red', weight: 6, className: 'glowing-route' });
let route2 = L.polyline(route2Coords, { color: 'blue', weight: 6, className: 'glowing-route' });
let route3 = L.polyline(route3Coords, { color: 'black', weight: 6, className: 'glowing-route' });
let route4 = L.polyline(route4Coords, { color: 'green', weight: 6, className: 'glowing-route' });

// ===============================
// 🔍 FIND ROUTE
// ===============================
function findRoute() {
  const input = document.getElementById("destinationInput").value;
  const btn = document.getElementById("routeBtn");

  if (!input) {
    alert("Enter destination");
    return;
  }

  if (typeof selectedVehicle === "undefined" || !selectedVehicle) {
    alert("Please choose a vehicle first!");
    return;
  }

  // Show the yellow section (Road status)
  document.getElementById("section-status").classList.add("visible");

  // 🔥 Button loading animation
  btn.innerText = "Finding...";
  btn.disabled = true;

  setTimeout(() => {

    if (!map.hasLayer(destMarker)) {
      destMarker.addTo(map);
    }

    isRouteActive = true;

    updateBestRoute();

    btn.innerText = "🚀 Route";
    btn.disabled = false;

  }, 500);
}
// ===============================
// 🧹 SAFE REMOVE
// ===============================
function removeAllRoutes() {
  [route1, route2, route3, route4].forEach(route => {
    if (map.hasLayer(route)) {
      map.removeLayer(route);
    }
  });
}

// ===============================
// ⌨️ ENTER KEY SUPPORT
// ===============================
document.getElementById("destinationInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      const dest = this.value;
      if (dest.trim().length > 0) {
        document.getElementById("section-vehicles").classList.add("visible");
      }
    }
});
function swapLocations() {
  const start = document.getElementById("startInput");
  const dest = document.getElementById("destinationInput");

  const temp = start.value;
  start.value = dest.value;
  dest.value = temp;
}

// Ensure Leaflet zoom controls use custom tooltip attributes
setTimeout(() => {
  document.querySelectorAll('.leaflet-control-zoom-in').forEach(el => {
    el.removeAttribute('data-tooltip');
    el.removeAttribute('title');
  });
  document.querySelectorAll('.leaflet-control-zoom-out').forEach(el => {
    el.removeAttribute('data-tooltip');
    el.removeAttribute('title');
  });
}, 1000);

// Removed checkDestination to rely strictly on Enter key listener

// ===============================
// 🎨 DRAWING MODE (MS PAINT STYLE)
// ===============================

let isDrawingMode = false;
let currentDrawColor = 'yellow';
let drawnItems = [];
let isDraggingBrush = false;
let currentPolyline = null;

function selectDrawColor(color) {
  currentDrawColor = color;
  
  // Highlight active tool
  document.querySelectorAll('.draw-tool').forEach(btn => btn.classList.remove('active'));
  
  if (color === 'eraser') {
    document.querySelector('.draw-tool.eraser').classList.add('active');
  } else {
    const btn = document.querySelector(`.draw-tool[data-color="${color}"]`);
    if (btn) btn.classList.add('active');
  }
  
  // Give visual feedback that map dragging is off if not eraser
  map.getContainer().style.cursor = color === 'eraser' ? 'crosshair' : 'crosshair';
}

function initDrawingMode(waterLevel) {
  isDrawingMode = true;
  document.getElementById('drawingToolbar').classList.remove('hidden');
  
  // Disable map panning to allow painting
  map.dragging.disable();
  
  // Map water level to draw color mapping
  let color = 'yellow';
  if (waterLevel === 'red') color = 'red';
  if (waterLevel === 'orange') color = 'orange';
  
  selectDrawColor(color);
}

// Start painting
map.on('mousedown', function(e) {
  if (!isDrawingMode) return;

  isDraggingBrush = true;

  if (currentDrawColor !== 'eraser') {
    // Start a new paint stroke
    currentPolyline = L.polyline([e.latlng], {
      color: currentDrawColor,
      weight: 15,
      opacity: 0.7,
      lineCap: 'round',
      lineJoin: 'round'
    }).addTo(map);

    // Click to erase
    currentPolyline.on('click', function() {
      if (isDrawingMode && currentDrawColor === 'eraser') {
        map.removeLayer(this);
        drawnItems = drawnItems.filter(item => item.layer !== this);
      }
    });

    // Drag to erase (hover over while dragging eraser)
    currentPolyline.on('mousemove', function() {
      if (isDrawingMode && currentDrawColor === 'eraser' && isDraggingBrush) {
        map.removeLayer(this);
        drawnItems = drawnItems.filter(item => item.layer !== this);
      }
    });

    drawnItems.push({ layer: currentPolyline, timestamp: Date.now() });
  }
});

// Continue painting
map.on('mousemove', function(e) {
  if (!isDrawingMode || !isDraggingBrush) return;

  if (currentPolyline && currentDrawColor !== 'eraser') {
    currentPolyline.addLatLng(e.latlng);
  }
});

// Stop painting
map.on('mouseup', function() {
  isDraggingBrush = false;
  currentPolyline = null;
});

// Prevent getting stuck painting if mouse leaves map
map.getContainer().addEventListener('mouseleave', () => {
  isDraggingBrush = false;
  currentPolyline = null;
});

function finishDrawing() {
  isDrawingMode = false;
  document.getElementById('drawingToolbar').classList.add('hidden');
  
  // Re-enable map panning
  map.dragging.enable();
  map.getContainer().style.cursor = '';
  
  alert("Drawing updated! Your road marks will disappear after 5 minutes.");

  // Remove the newly drawn markers after exactly 5 minutes (300,000 ms)
  const currentDrawings = [...drawnItems]; 
  setTimeout(() => {
    currentDrawings.forEach(item => {
      if (map.hasLayer(item.layer)) {
        map.removeLayer(item.layer);
      }
    });
    // Filter them out of the list
    drawnItems = drawnItems.filter(item => Date.now() - item.timestamp < 300000);
  }, 5 * 60 * 1000); 
}