// ==========================
// 🔥 Firebase Config
// ==========================

const firebaseConfig = {
  apiKey: "AIzaSyAS39WI9jQce0wizNFshyU6qQ5ZveEIH90",
  authDomain: "disaster-routing-system-8d5dc.firebaseapp.com",
  databaseURL: "https://disaster-routing-system-8d5dc-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "disaster-routing-system-8d5dc",
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();


// ==========================
// 🔁 REALTIME LISTENER
// ==========================

db.ref("routes").on("value", (snapshot) => {

  const data = snapshot.val();

  console.log("🔥 Firebase Data:", data);

  // Example data:
  // { route1: "red", route2: "green"... }

  updateRoutesFromFirebase(data);

});disaster-management-syst-593e4.firebaseapp.com