const { checkWaterLevelAndAlert } = require("./routes/telegram");

console.log("Testing telegram alerts...");

async function testAlerts() {
  console.log("--- Testing Level 20 (Yellow) ---");
  await checkWaterLevelAndAlert(20);

  // Small delay to ensure messages are sent sequentially
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log("\n--- Testing Level 40 (Red) ---");
  await checkWaterLevelAndAlert(40);
  
  console.log("\nTest completed.");
}

testAlerts();
