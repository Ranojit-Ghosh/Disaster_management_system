window.selectVehicle = function(vehicle) {
  selectedVehicle = vehicle;

  document.getElementById("vehicleTitle").innerText = vehicle.charAt(0).toUpperCase() + vehicle.slice(1);

  // Update active button styles
  const buttons = document.querySelectorAll(".vehicle-switch button");
  buttons.forEach(btn => btn.classList.remove("active"));
  document.getElementById("btn-" + vehicle).classList.add("active");

  updateWaterGuide();

  // Recalculate statuses for all routes based on new vehicle
  routes.forEach(r => {
    if (r.waterLevel !== undefined) {
      r.status = getStatus(r.waterLevel, selectedVehicle);
    }
  });

  updateBestRoute();
}
// ===============================
// 🚗 VEHICLE SYSTEM
// ===============================
let selectedVehicle = null;

const vehicleThresholds = {
  cycle:    { green: 5,  yellow: 10, orange: 15 },
  bike:     { green: 10, yellow: 20, orange: 30 },
  car:      { green: 20, yellow: 35, orange: 50 },
  traveller:{ green: 25, yellow: 40, orange: 60 },
  truck:    { green: 30, yellow: 50, orange: 70 }
};

function getStatus(waterLevel, vehicle) {
  const t = vehicleThresholds[vehicle];

  if (waterLevel <= t.green) return "green";
  if (waterLevel <= t.yellow) return "yellow";
  if (waterLevel <= t.orange) return "orange";
  return "red";
}
// ===============================
// 📊 ROUTE DATA
// ===============================
let isRouteActive = false;
const routes = [
  { id: 1, coords: route1Coords, distance: 10, status: "green", polyline: null },
  { id: 2, coords: route2Coords, distance: 15, status: "green", polyline: null },
  { id: 3, coords: route3Coords, distance: 20, status: "green", polyline: null },
  { id: 4, coords: route4Coords, distance: 25, status: "green", polyline: null }
];

// ===============================
// 🎨 COLOR
// ===============================
function getColor(status) {
  switch(status) {
    case "green": return "green";
    case "yellow": return "#f3f703ec";
    case "orange": return "#ffa600";
    case "red": return "red";
    default: return "gray";
  }
}

// ===============================
// 🧹 REMOVE ALL ROUTES
// ===============================
function clearRoutes() {
  routes.forEach(r => {
    if (r.polyline && map.hasLayer(r.polyline)) {
      map.removeLayer(r.polyline);
    }
  });
}

// ===============================
// 🎯 DRAW ROUTE (MAIN + ALT)
// ===============================
function drawRoute(route, isMain = false) {
  route.polyline = L.polyline(route.coords, {
    color: getColor(route.status),
    weight: 6,
    opacity: 0 // start hidden
  }).addTo(map);

  // 🔥 smooth animation
  setTimeout(() => {
    route.polyline.setStyle({ opacity: 1 });
  }, 50);

  return route.polyline;
}

// ===============================
// 🧠 MAIN LOGIC (FINAL 🔥)
// ===============================
function updateBestRoute() {
  if(!isRouteActive) return;

  clearRoutes();

  const [r1, r2, r3, r4] = routes;

  let visibleRoutes = [];
  let bestRoute = null;

  // ===============================
  // 🔥 STEP 1 → R1
  // ===============================
  if (r1.status === "green") {
    visibleRoutes = [r1];
    bestRoute = r1;
  }

  else if (r1.status === "yellow" || r1.status === "orange") {
    visibleRoutes = [r1, r2];
    bestRoute = r1;

    // 👉 If R2 not safe → include R3
    if (r2.status !== "green") {
      visibleRoutes.push(r3);

      // 👉 If R3 also not safe → include R4
      if (r3.status !== "green") {
        visibleRoutes.push(r4);
      }
    }
  }

  else {
    // ===============================
    // 🔥 STEP 2 → R2
    // ===============================
    if (r2.status === "green") {
      visibleRoutes = [r2];
      bestRoute = r2;
    }

    else if (r2.status === "yellow" || r2.status === "orange") {
      visibleRoutes = [r2, r3];
      bestRoute = r2;

      // 👉 If R3 not safe → include R4
      if (r3.status !== "green") {
        visibleRoutes.push(r4);
      }
    }

    else {
      // ===============================
      // 🔥 STEP 3 → R3
      // ===============================
      if (r3.status === "green") {
        visibleRoutes = [r3];
        bestRoute = r3;
      }

      else if (r3.status === "yellow" || r3.status === "orange") {
        visibleRoutes = [r3, r4];
        bestRoute = r3;
      }

      else {
        visibleRoutes = [r4];
        bestRoute = r4;
      }
    }
  }

  // ===============================
  // 🔴 ALWAYS SHOW RED ROUTES
  // ===============================
  routes.forEach(r => {
    if (r.status === "red" && !visibleRoutes.includes(r)) {
      visibleRoutes.push(r);
    }
  });

  // ===============================
  // 🎨 DRAW ROUTES
  // ===============================
  let group = [];

  visibleRoutes.forEach(r => {
    const poly = drawRoute(r, r === bestRoute);
    group.push(poly);
  });

  // ===============================
  // 🔍 AUTO ZOOM
  // ===============================
  if (group.length > 0) {
    const layerGroup = L.featureGroup(group);
    map.fitBounds(layerGroup.getBounds());
  }
}
// ===============================
// 🌊 SIMULATION
// ===============================
function setRouteStatus(routeId, status) {
  const route = routes.find(r => r.id === routeId);
  route.status = status;

  updateBestRoute();
}
// ===============================
// 🔥 FIREBASE UPDATE HANDLER
// ===============================
// function updateRoutesFromFirebase(data) {

//   routes.forEach(r => {
//     const key = "route" + r.id;

//     if (data[key]) {
//       r.status = data[key]; // 🔥 status update
//     }
//   });

//   console.log("✅ Routes updated from Firebase");
//   if(isRouteActive){

//   updateBestRoute(); // 🔥 auto recalc
//   }
// }
// function updateRoutesFromFirebase(data) {

//   routes.forEach(r => {
//     const key = "route" + r.id;

//     if (data[key]) {
//       r.status = data[key];
//     }
//   });

//   console.log("✅ Firebase synced:", routes);

//   if (isRouteActive) {
//     updateBestRoute();
//   }
// }

function updateRoutesFromFirebase(data) {

  routes.forEach(r => {
    const key = "route" + r.id;

    if (data[key] && data[key].waterLevel !== undefined) {
      r.waterLevel = data[key].waterLevel; // Store raw level
      if (selectedVehicle) {
        r.status = getStatus(r.waterLevel, selectedVehicle);
      }
    }
  });

  console.log("✅ Routes updated from Firebase");

  // Only update UI if a vehicle has been chosen
  if (selectedVehicle) {
    updateBestRoute();
  }
}
function changeVehicle() {
  selectedVehicle = document.getElementById("vehicleSelect").value;

  console.log("🚗 Vehicle changed:", selectedVehicle);

  updateBestRoute(); // 🔥 auto refresh
}
// duplicate function removed
function updateWaterGuide() {
  const t = vehicleThresholds[selectedVehicle];

  document.getElementById("waterGuide").innerHTML = `
    <p>🟢 Safe: 0 - ${t.green} cm</p>
    <p>🟡 Moderate: ${t.green} - ${t.yellow} cm</p>
    <p>🟠 Risky: ${t.yellow} - ${t.orange} cm</p>
    <p>🔴 Blocked: > ${t.orange} cm</p>
  `;
}

// Initial Call removed to support dynamic vehicle rendering