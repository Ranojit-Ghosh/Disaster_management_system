#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>

// ==========================
// 📶 WIFI CONFIG
// ==========================
#define WIFI_SSID "mango"
#define WIFI_PASSWORD "Password@123"

// ==========================
// 🔥 FIREBASE CONFIG
// ==========================
// Corrected Host with Project ID suffix
#define FIREBASE_HOST "https://disaster-routing-system-8d5dc-default-rtdb.asia-southeast1.firebasedatabase.app"
#define FIREBASE_SECRET "0oNvpBt5ORxWS2Kmq71UrcHbTUAItVfs5ztsk9Yi"

// ==========================
// 🌡️ SENSOR CONFIG
// ==========================
#define SENSOR_PIN 34
String route = "route1"; // Change this for different ESP32 units

void setup() {
  Serial.begin(115200);
  delay(1000);

  pinMode(SENSOR_PIN, INPUT);

  Serial.println("\n--- Disaster Management Node Initializing ---");
  Serial.print("Connecting to WiFi: ");
  Serial.println(WIFI_SSID);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\n✅ WiFi Connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  // 1. Read Sensor
  int rawValue = analogRead(SENSOR_PIN);
  
  // 🚿 Map analog value (0-4095) to water level in cm (0-100)
  // Adjust the mapping based on your physical sensor calibration
  float waterLevel = map(rawValue, 0, 4095, 0, 100);

  Serial.print("Raw: ");
  Serial.print(rawValue);
  Serial.print(" | Water Level: ");
  Serial.print(waterLevel);
  Serial.println(" cm");

  // 2. Determine Status (Logic matches frontend routing.js)
  String status;
  if (waterLevel < 10) status = "green";
  else if (waterLevel < 25) status = "yellow";
  else if (waterLevel < 50) status = "orange";
  else status = "red";

  Serial.print("Current Status: ");
  Serial.println(status);

  // 3. Send to Firebase
  if (WiFi.status() == WL_CONNECTED) {
    WiFiClientSecure client;
    client.setInsecure();   // Bypass SSL certificate check for simplicity

    HTTPClient http;

    // 🔥 URL with Authentication Secret
    String url = String(FIREBASE_HOST) + "/routes/" + route + ".json?auth=" + FIREBASE_SECRET;
    
    http.begin(client, url);
    http.addHeader("Content-Type", "application/json");

    // 📦 Complex JSON Payload
    String payload = "{\"waterLevel\": " + String(waterLevel) + ", \"status\": \"" + status + "\"}";

    Serial.println("Updating Firebase...");
    int httpResponseCode = http.PUT(payload);

    if (httpResponseCode > 0) {
      Serial.print("✅ Update Successful. Response Code: ");
      Serial.println(httpResponseCode);
    } else {
      Serial.print("❌ Error in update: ");
      Serial.println(httpResponseCode);
    }

    http.end();
  } else {
    Serial.println("📡 WiFi Disconnected! Attempting to reconnect...");
    WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  }

  delay(2000); // Wait 2 seconds before next update
}
