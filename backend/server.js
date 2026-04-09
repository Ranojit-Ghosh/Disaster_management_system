const express = require("express");
const admin = require("firebase-admin");

const app = express();

// 🔥 Load Firebase Admin Key
const serviceAccount = require("./serviceAccountKey.json");

// 🔥 Initialize Firebase
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://disaster-routing-system-8d5dc-default-rtdb.asia-southeast1.firebasedatabase.app"
});

const db = admin.database();

// 🔥 TEST LISTENER (no Telegram yet)
const { sendTelegramAlert, checkWaterLevelAndAlert } = require("./routes/telegram");

// 🔥 Prevent spam
let lastStatus = {};
let lastWaterLevel = {};

db.ref("routes").on("value", async (snapshot) => {
  const data = snapshot.val();

  console.log("🔥 Firebase Update:", data);

  for (let route in data) {
    // Check for status changes (existing string logic - e.g. "yellow", "orange", "red", "green")
    const currentStatus = (typeof data[route] === "object") ? data[route].status : data[route];
    
    // Explicitly check for undefined so that "0" or "green" are not ignored
    if (currentStatus !== undefined && lastStatus[route] !== currentStatus) {
      await checkWaterLevelAndAlert(currentStatus, route);
      lastStatus[route] = currentStatus;
    }

    // Check for waterLevel changes (numeric logic - e.g. 25, 30, 45, 5)
    if (typeof data[route] === "object" && data[route].waterLevel !== undefined) {
      const currentWaterLevel = Number(data[route].waterLevel);
      if (lastWaterLevel[route] !== currentWaterLevel) {
        await checkWaterLevelAndAlert(currentWaterLevel, route);
        lastWaterLevel[route] = currentWaterLevel;
      }
    }
  }
});

// 🔥 Simple route
app.get("/", (req, res) => {
  res.send("Backend running...");
});

// 🔥 Start server
app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});