# 🌊 Disaster Management System (DMS)

A professional, real-time disaster monitoring and alert system designed to track water levels and road conditions 3 using IoT (ESP32), a Node.js backend, and a dynamic frontend dashboard.

---

## 📋 Project Overview
This project is a complete end-to-end solution for disaster management, specifically focusing on flood monitoring and road safety. 
- **IoT Nodes** (ESP32) detect water levels in real-time.
- **Firebase** acting as a real-time bridge for data storage.
- **Node.js Backend** monitors levels and triggers automated **Telegram Alerts** for emergency services.
- **Frontend Dashboard** provides a visual map and status indicators for citizens and authorities.

---

## 🚀 Key Features
- **Real-time Monitoring:** Live water level tracking via ESP32.
- **Automated Alerts:** Instant Telegram notifications (Green/Yellow/Orange/Red levels).
- **Interactive Dashboard:** Premium UI with status-coded routes and maps.
- **Firebase Integration:** Seamless data synchronization between hardware and web.

---

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla), Leaflet.js
- **Backend:** Node.js, Express, Firebase Admin SDK, Axios
- **IoT/Hardware:** ESP32, Analog Water Level Sensor, C++ (Arduino Framework)
- **Database:** Firebase Realtime Database

---

## 💻 Hardware Requirements
To replicate the IoT part of this project, you will need:
1. **ESP32 Development Board**
2. **Water Level Sensor** (Analog)
3. **Jumper Wires**
4. **USB Cable** (for programming)

---

## 📦 Installation & Setup Guide

### Step 1: Clone the Repository
```bash
git clone <your-repository-url>
cd DISASTER_MANAGEMENT
```

### Step 2: Backend Configuration (Node.js)
1. Navigate to the root directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up **Firebase Admin SDK**:
   - Go to [Firebase Console](https://console.firebase.google.com/).
   - Create a project -> Project Settings -> Service Accounts.
   - Generate a New Private Key (JSON) and save it in the `backend` folder as `serviceAccountKey.json`.

### Step 3: IoT Configuration (Arduino IDE)
1. Open `iot/esp32.ino` in the **Arduino IDE**.
2. Install the necessary libraries (if not already installed):
   - `WiFi`
   - `HTTPClient`
   - `WiFiClientSecure`
3. Update the following variables in `esp32.ino`:
   - `WIFI_SSID`: Your WiFi Name
   - `WIFI_PASSWORD`: Your WiFi Password
   - `FIREBASE_HOST`: Your Firebase Realtime Database URL
   - `FIREBASE_SECRET`: Your Database Secret (Legacy) or Auth Token
4. Select board **ESP32 Dev Module** and upload the code.

### Step 4: Telegram Bot Setup
1. Message `@BotFather` on Telegram to create a new bot.
2. Copy the `API Token`.
3. Update `backend/routes/telegram.js` with your `BOT_TOKEN` and `CHAT_ID`.

---

## 🚦 How to Run

### 1. Start the Backend
```bash
node backend/server.js 
# (Or use 'npm start' if configured in package.json)
```

### 2. Launch the Frontend
Open `frontend/public/index.html` in your browser. (Recommended: Use **Live Server** extension in VS Code).

### 3. Power on IoT Device
Plug in the ESP32. Once connected to WiFi, it will start sending data to Firebase, which will automatically update the Dashboard and trigger Telegram alerts.

---

## 📂 Project Structure
```text
DISASTER_MANAGEMENT/
├── backend/            # Express server & API Logic
│   └── routes/         # Telegram & Alert handlers
├── frontend/           # Public dashboard and assets
│   ├── public/         # HTML/CSS/JS files
│   └── assets/         # Images and icons
├── iot/                # ESP32 source code (.ino)
├── package.json        # Node.js dependencies
└── README.md           # Documentation
```

---

## ⚠️ Safety Warning
This system is a prototype for demonstration purposes. In a real-world disaster scenario, always follow instructions from official emergency services and government authorities.

---

## 🤝 Contributing
Feel free to fork this project and submit pull requests for any improvements or new features!

---

## 📜 License
This project is licensed under the MIT License - see the LICENSE file for details.

