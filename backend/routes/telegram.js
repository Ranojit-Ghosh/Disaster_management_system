const axios = require("axios");

// 🔥 PUT YOUR DETAILS HERE
const BOT_TOKEN = "8546039573:AAHkyY7OYjfh0emhtlYIAsxL1VbyYDHWB3s";
const CHAT_ID = "6794579854";

// 🔥 Send message function
async function sendTelegramAlert(message) {
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

  try {
    await axios.post(url, {
      chat_id: CHAT_ID,
      text: message
    });

    console.log("✅ Alert Sent:", message);
  } catch (error) {
    console.log("❌ Telegram Error:", error.message);
  }
}

// 🔥 Check water level or color and send appropriate alert
async function checkWaterLevelAndAlert(alertTrigger, routeName) {
  let level = typeof alertTrigger === "string" ? alertTrigger.toLowerCase().trim() : alertTrigger;
  let numericLevel = Number(alertTrigger);
  let isNumeric = !isNaN(numericLevel);
  let message = "";

  // 🟢 Green / All Clear
  if (level === "green" || (isNumeric && numericLevel < 10)) {
    message = `🟢 ALL CLEAR: ${routeName}\n\n-- the road is clear now`;
  } 
  // 🟡 Yellow
  else if (level === "yellow" || (isNumeric && numericLevel >= 10 && numericLevel < 20)) {
    message = `📍 Location: ${routeName}\n🌊 Issue: Water starting to stuck at ${routeName}\n\n`;
    message += "⚠️ Water level rising.\nCurrent status: Low risk\nPlease stay alert and monitor the situation.\nNo immediate action required yet.";
  } 
  // 🟠 Orange
  else if (level === "orange" || (isNumeric && numericLevel >= 20 && numericLevel < 30)) {
    message = `📍 Location: ${routeName}\n🌊 Issue: Water stucks at ${routeName}\n\n`;
    message += "🚨 Moderate water level detected.\nRisk of localized water logging\nPlease prepare drainage systems and keep emergency teams ready.\nContinuous monitoring required.";
  } 
  // 🔴 Red
  else if (level === "red" || (isNumeric && numericLevel >= 30)) {
    message = `📍 Location: ${routeName}\n🆘 Issue: Critical water logging at ${routeName}\n\n`;
    message += "🆘 CRITICAL ALERT: Severe water level.\nRoad Blocked\n🚒 Deploy emergency response teams NOW\nEvacuation may be required\nTake urgent action immediately";
  } else {
    return;
  }
  
  await sendTelegramAlert(message);
}

module.exports = { sendTelegramAlert, checkWaterLevelAndAlert };