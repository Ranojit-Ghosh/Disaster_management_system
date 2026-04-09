// ===============================
// 📱 PHONE AUTHENTICATION LOGIC
// ===============================

let confirmationResult = null;
let recaptchaVerifier = null;

// Track if we are in signup or login mode
let authMode = 'login'; 

// 🌏 COUNTRY DATA (40+ Countries)
const countries = [
  { name: "India", code: "+91", flag: "🇮🇳" },
  { name: "USA", code: "+1", flag: "🇺🇸" },
  { name: "UK", code: "+44", flag: "🇬🇧" },
  { name: "Australia", code: "+61", flag: "🇦🇺" },
  { name: "Canada", code: "+1", flag: "🇨🇦" },
  { name: "Germany", code: "+49", flag: "🇩🇪" },
  { name: "France", code: "+33", flag: "🇫🇷" },
  { name: "Italy", code: "+39", flag: "🇮🇹" },
  { name: "Spain", code: "+34", flag: "🇪🇸" },
  { name: "Brazil", code: "+55", flag: "🇧🇷" },
  { name: "Mexico", code: "+52", flag: "🇲🇽" },
  { name: "Argentina", code: "+54", flag: "🇦🇷" },
  { name: "South Africa", code: "+27", flag: "🇿🇦" },
  { name: "Nigeria", code: "+234", flag: "🇳🇬" },
  { name: "Egypt", code: "+20", flag: "🇪🇬" },
  { name: "Saudi Arabia", code: "+966", flag: "🇸🇦" },
  { name: "UAE", code: "+971", flag: "🇦🇪" },
  { name: "Turkey", code: "+90", flag: "🇹🇷" },
  { name: "Russia", code: "+7", flag: "🇷🇺" },
  { name: "China", code: "+86", flag: "🇨🇳" },
  { name: "Japan", code: "+81", flag: "🇯🇵" },
  { name: "South Korea", code: "+82", flag: "🇰🇷" },
  { name: "Singapore", code: "+65", flag: "🇸🇬" },
  { name: "Malaysia", code: "+60", flag: "🇲🇾" },
  { name: "Indonesia", code: "+62", flag: "🇮🇩" },
  { name: "Thailand", code: "+66", flag: "🇹🇭" },
  { name: "Vietnam", code: "+84", flag: "🇻🇳" },
  { name: "Philippines", code: "+63", flag: "🇵🇭" },
  { name: "Pakistan", code: "+92", flag: "🇵🇰" },
  { name: "Bangladesh", code: "+880", flag: "🇧🇩" },
  { name: "Sri Lanka", code: "+94", flag: "🇱🇰" },
  { name: "Nepal", code: "+977", flag: "🇳🇵" },
  { name: "Netherlands", code: "+31", flag: "🇳🇱" },
  { name: "Sweden", code: "+46", flag: "🇸🇪" },
  { name: "Norway", code: "+47", flag: "🇳🇴" },
  { name: "Denmark", code: "+45", flag: "🇩🇰" },
  { name: "Switzerland", code: "+41", flag: "🇨🇭" },
  { name: "Austria", code: "+43", flag: "🇦🇹" },
  { name: "Belgium", code: "+32", flag: "🇧🇪" },
  { name: "Portugal", code: "+351", flag: "🇵🇹" },
  { name: "Greece", code: "+30", flag: "🇬🇷" },
  { name: "New Zealand", code: "+64", flag: "🇳🇿" }
];

// Initialize on Load
function updateUIForLoginState(userData) {
  const displayUserName = document.getElementById('displayUserName');
  const loginIconBtn = document.getElementById('loginIconBtn');
  const logoutIconBtn = document.getElementById('logoutIconBtn');
  
  if (userData) {
    if (loginIconBtn) loginIconBtn.classList.add('hidden');
    if (logoutIconBtn) logoutIconBtn.classList.remove('hidden');
    if (displayUserName) displayUserName.innerText = userData.name || "User";
  } else {
    if (loginIconBtn) loginIconBtn.classList.remove('hidden');
    if (logoutIconBtn) logoutIconBtn.classList.add('hidden');
    if (displayUserName) displayUserName.innerText = "Guest";
  }
}

// Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
  initRecaptcha();
  renderCountryList();
  
  // Check for manually saved session (OTP-less login)
  const manualSession = JSON.parse(localStorage.getItem('dm_user_session') || 'null');
  if (manualSession) {
    updateUIForLoginState(manualSession);
  }

  // Track Auth State for Logout Button
  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      // Fetch name from DB
      firebase.database().ref('users/' + user.uid).once('value').then(snap => {
        if (snap.exists()) {
          const uData = snap.val();
          localStorage.setItem('dm_user_session', JSON.stringify({ name: uData.name, phone: user.phoneNumber, uid: user.uid }));
          updateUIForLoginState(uData);
        } else {
          updateUIForLoginState({name: "New User"});
        }
      });
    } else {
      // Don't override if there's a manual local session
      if (!localStorage.getItem('dm_user_session')) {
        updateUIForLoginState(null);
      }
    }
  });

  // Close modal when clicking outside
  window.onclick = (event) => {
    const modal = document.getElementById('authModal');
    if (event.target == modal) {
      closeAuthModal();
    }
  };
});

// ===============================
// 🛠️ UI HELPERS
// ===============================

function renderCountryList() {
  const list = document.getElementById('countryList');
  list.innerHTML = '';
  countries.forEach(c => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${c.flag}</span> <span>${c.name}</span> <span style="margin-left:auto; color:#94a3b8">${c.code}</span>`;
    li.onclick = () => selectCountry(c);
    list.appendChild(li);
  });
}

function toggleCountryList() {
  document.getElementById('countryList').classList.toggle('hidden');
}

function selectCountry(country) {
  document.getElementById('selectedFlag').innerText = country.flag;
  document.getElementById('selectedCode').innerText = country.code;
  document.getElementById('countryList').classList.add('hidden');
}

function handleUploadClick() {
  const user = firebase.auth().currentUser;
  if (user) {
    // Already logged in, trigger upload logic directly
    console.log("User already logged in:", user.phoneNumber);
    enableRoadUpload();
  } else {
    // Show modal
    document.getElementById('authModal').classList.remove('hidden');
  }
}

function closeAuthModal() {
  document.getElementById('authModal').classList.add('hidden');
}

function signOutUser() {
  localStorage.removeItem('dm_user_session');
  updateUIForLoginState(null);
  
  firebase.auth().signOut().then(() => {
    console.log("User signed out");
    alert("Logged out successfully.");
    location.reload(); // Refresh to reset state
  }).catch((error) => {
    console.error("Sign out error", error);
    location.reload();
  });
}

function switchAuthTab(tab) {
  authMode = tab;
  const signUpTab = document.getElementById('signUpTab');
  const logInTab = document.getElementById('logInTab');
  const modalTitle = document.getElementById('authModalTitle');

  if (tab === 'signup') {
    signUpTab.classList.add('active');
    logInTab.classList.remove('active');
    modalTitle.innerText = "Sign Up";
    document.getElementById('genderGroup').classList.remove('hidden');
    document.getElementById('ageGroup').classList.remove('hidden');
    document.getElementById('otpSection').classList.add('hidden');
  } else {
    signUpTab.classList.remove('active');
    logInTab.classList.add('active');
    modalTitle.innerText = "Log In";
    document.getElementById('genderGroup').classList.add('hidden');
    document.getElementById('ageGroup').classList.add('hidden');
    document.getElementById('otpSection').classList.add('hidden');
  }
}
// ===============================
// 🔥 FIREBASE AUTH LOGIC
// ===============================

function initRecaptcha() {
  if (recaptchaVerifier) return;
  recaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
    'size': 'invisible',
    'callback': (response) => {
      // reCAPTCHA solved, allow signInWithPhoneNumber.
    }
  });
}

function requestOTP() {
  const code = document.getElementById('selectedCode').innerText;
  const number = document.getElementById('phoneNumber').value;
  const fullNumber = code + number;

  console.log("Attempting to send OTP to:", fullNumber);

  if (number.length < 8) {
    alert("Please enter a valid phone number");
    return;
  }

  const sendBtn = document.getElementById('sendOtpBtn');
  sendBtn.innerText = "Sending...";
  sendBtn.disabled = true;

  firebase.auth().signInWithPhoneNumber(fullNumber, recaptchaVerifier)
    .then((result) => {
      confirmationResult = result;
      document.getElementById('otpSection').classList.remove('hidden');
      sendBtn.innerText = "Sent!";
      console.log("✅ OTP Sent successfully to:", fullNumber);
    }).catch((error) => {
      console.error("❌ Firebase Auth Error:", error.code, error.message);
      
      let userMsg = "Failed to send OTP.";
      if (error.code === 'auth/unauthorized-domain') {
        userMsg = "Error: This domain is not authorized in Firebase Console (Authorized Domains).";
      } else if (error.code === 'auth/invalid-phone-number') {
        userMsg = "Error: The phone number is invalid.";
      } else {
        userMsg += " " + error.message;
      }
      
      alert(userMsg);
      sendBtn.innerText = "Send OTP";
      sendBtn.disabled = false;

      // Reset reCAPTCHA so they can try again immediately
      if (typeof grecaptcha !== 'undefined' && recaptchaVerifier) {
        recaptchaVerifier.render().then(widgetId => {
          grecaptcha.reset(widgetId);
        });
      }
    });
}

function verifyOTPFlow() {
  // If OTP section is hidden, it means user clicked Continue without OTP sent yet
  if (document.getElementById('otpSection').classList.contains('hidden')) {
    requestOTP();
    return;
  }

  let otpCode = document.getElementById('otpCode').value;
  // Strictly cleanly remove any accidental whitespaces a user might type
  otpCode = otpCode.replace(/\s+/g, '');

  const userName = document.getElementById('userName').value;

  if (otpCode.length !== 6 || isNaN(otpCode)) {
    alert("Please enter a valid 6-digit OTP");
    return;
  }

  if (authMode === 'signup' && !userName) {
    alert("Please enter your name");
    return;
  }

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.innerText = "Verifying...";
  submitBtn.disabled = true;

  confirmationResult.confirm(otpCode)
    .then((result) => {
      const user = result.user;
      const inputName = document.getElementById('userName').value.trim();
      const inputGender = document.getElementById('userGender').value;
      const inputAge = document.getElementById('userAge').value;

      if (!inputName || !inputGender || !inputAge) {
         alert("Please fill in all details (Name, Gender, Age)");
         submitBtn.innerText = "Continue";
         submitBtn.disabled = false;
         return;
      }

      // Check database
      firebase.database().ref('users/' + user.uid).once('value')
        .then((snapshot) => {
          if (snapshot.exists()) {
            const dbData = snapshot.val();
            // VERIFICATION: Check if Name matches (case-insensitive)
            if (dbData.name.toLowerCase() === inputName.toLowerCase()) {
              console.log("✅ Name match! Logging in...");
              closeAuthModal();
              enableRoadUpload();
            } else {
              console.log("❌ Name mismatch!");
              alert("Error: Mobile number and Name do not match.");
              firebase.auth().signOut(); // Don't let them stay logged in with wrong name
              submitBtn.innerText = "Continue";
              submitBtn.disabled = false;
            }
          } else {
            // New user - Save details and then log in
            console.log("🆕 New user! Saving profile...");
            firebase.database().ref('users/' + user.uid).set({
              name: inputName,
              gender: inputGender,
              age: inputAge,
              phone: user.phoneNumber,
              createdAt: firebase.database.ServerValue.TIMESTAMP
            }).then(() => {
              // Immediately sync UI with new Database values
              const savedUser = { name: inputName, phone: user.phoneNumber, uid: user.uid };
              localStorage.setItem('dm_user_session', JSON.stringify(savedUser));
              updateUIForLoginState(savedUser);
              
              closeAuthModal();
              enableRoadUpload();
            });
          }
          submitBtn.innerText = "Success!";
        })
        .catch((dbErr) => {
          console.error("❌ Database lookup failed:", dbErr);
          alert("Connection error. Please try again.");
          submitBtn.innerText = "Continue";
          submitBtn.disabled = false;
        });

    }).catch((error) => {
      console.error("Error during confirmation.confirm", error);
      
      let errMsg = "Invalid OTP. Please try again.";
      if (error.code === 'auth/code-expired') {
        errMsg = "The OTP has expired. Please refresh the page and request a new one.";
      } else if (error.code === 'auth/invalid-verification-code') {
        errMsg = "The OTP you entered is incorrect. Please double-check your SMS message.";
      }
      
      alert(errMsg);
      submitBtn.innerText = "Continue";
      submitBtn.disabled = false;
    });
}

function handleAuthSubmit() {
  if (authMode === 'login') {
    loginWithoutOTP();
  } else {
    verifyOTPFlow();
  }
}

function loginWithoutOTP() {
  const code = document.getElementById('selectedCode').innerText.trim();
  let number = document.getElementById('phoneNumber').value;
  // Remove spaces or dashes from user input
  number = number.replace(/[\s-]/g, ''); 
  const fullNumber = code + number;
  const inputName = document.getElementById('userName').value.trim().toLowerCase();

  if (!inputName || !number) {
    alert("Please enter both Full Name and Mobile Number to log in.");
    return;
  }

  const submitBtn = document.getElementById('authSubmitBtn');
  submitBtn.innerText = "Checking...";
  submitBtn.disabled = true;

  // Query ALL users to avoid Firebase 'orderByChild' index restrictions or formatting issues
  firebase.database().ref('users').once('value')
    .then((snapshot) => {
      submitBtn.innerText = "Continue";
      submitBtn.disabled = false;

      if (snapshot.exists()) {
        let userFound = false;
        let nameMatch = false;

        snapshot.forEach((childSnapshot) => {
          const dbData = childSnapshot.val();
          
          if (dbData.phone) {
            // Clean up DB phone number against formatting issues
            const dbPhoneClean = dbData.phone.replace(/[\s-]/g, '');
            if (dbPhoneClean === fullNumber) {
              userFound = true;
              if (dbData.name && dbData.name.trim().toLowerCase() === inputName) {
                nameMatch = true;
              }
            }
          }
        });

        if (userFound && nameMatch) {
          console.log("✅ Name and phone match! Proceeding...");
          // Save manual session so UI knows we're logged in without Firebase Auth state
          localStorage.setItem('dm_user_session', JSON.stringify({ name: inputName, phone: fullNumber }));
          updateUIForLoginState({ name: inputName });
          
          closeAuthModal();
          enableRoadUpload();
        } else if (userFound && !nameMatch) {
          alert("Error: Mobile number found, but Name does not match.");
        } else {
          alert("Error: No account found with this Mobile Number. Please Sign Up.");
        }
      } else {
        alert("Error: No users exist in the database. Please Sign Up.");
      }
    })
    .catch((dbErr) => {
      console.error("❌ Database lookup failed:", dbErr);
      alert("Connection error. Please try again.");
      submitBtn.innerText = "Continue";
      submitBtn.disabled = false;
    });
}

function enableRoadUpload() {
  // Show the Next Modal for Upload Details
  document.getElementById('uploadDetailsModal').classList.remove('hidden');
}

// ===============================
// 📤 UPLOAD DETAILS MODAL LOGIC
// ===============================

function closeUploadModal() {
  document.getElementById('uploadDetailsModal').classList.add('hidden');
}

function toggleRoadUpdate(isYes) {
  const yesBtn = document.getElementById('updateRoadYes');
  const noBtn = document.getElementById('updateRoadNo');
  const specifics = document.getElementById('roadUpdateSpecifics');

  if (isYes) {
    yesBtn.classList.add('active');
    yesBtn.style.border = '1px solid #00f5a0';
    noBtn.classList.remove('active');
    noBtn.style.border = '1px solid rgba(0, 245, 160, 0.4)';
    specifics.classList.remove('hidden');
  } else {
    noBtn.classList.add('active');
    noBtn.style.border = '1px solid #00f5a0';
    yesBtn.classList.remove('active');
    yesBtn.style.border = '1px solid rgba(0, 245, 160, 0.4)';
    specifics.classList.add('hidden');
  }
}

function submitUploadDetails() {
  const isYes = document.getElementById('updateRoadYes').classList.contains('active');
  const submitBtn = document.getElementById('uploadSubmitBtn');
  
  if (isYes) {
    // Collect specific updates (Waterlevel, image, location)
    const waterLevel = document.getElementById('updateWaterLevel').value;
    const fileInput = document.getElementById('roadImage');
    
    submitBtn.innerText = "Submitting...";
    
    // Simulate upload delay
    setTimeout(() => {
      closeUploadModal();
      submitBtn.innerText = "Submit"; // reset
      alert("Details Uploaded successfully!");
      
      // Start Drawing tool
      if (typeof initDrawingMode === 'function') {
        initDrawingMode(waterLevel);
      }
    }, 1000);
  } else {
    // Just submit without uploading specifics
    closeUploadModal();
    alert("Checked Location. No updates necessary!");
  }
}

function toggleClearImageBtn() {
  const fileInput = document.getElementById('roadImage');
  const clearBtn = document.getElementById('clearImageBtn');
  if (fileInput.files && fileInput.files.length > 0) {
    clearBtn.classList.remove('hidden');
  } else {
    clearBtn.classList.add('hidden');
  }
}

function clearRoadImage() {
  const fileInput = document.getElementById('roadImage');
  const clearBtn = document.getElementById('clearImageBtn');
  fileInput.value = ''; // clears the selected file
  clearBtn.classList.add('hidden');
}

// ===============================
// 📝 PROFILE STEP LOGIC
// ===============================

function showProfileStep(uid, phoneNumber) {
  // Hide Auth Form & Tabs
  document.getElementById('authForm').classList.add('hidden');
  document.getElementById('modalTabs').classList.add('hidden'); 
  
  // Show Profile Step
  document.getElementById('profileStep').classList.remove('hidden');
  document.getElementById('authModalTitle').innerText = "Personal Details";
  
  // Pre-fill Mobile
  document.getElementById('profilePhone').value = phoneNumber;
  
  // Also pre-fill name if they typed it earlier in signup tab
  const initialName = document.getElementById('userName').value;
  if(initialName) document.getElementById('profileName').value = initialName;
}

function saveProfileDetails() {
  const user = firebase.auth().currentUser;
  if (!user) return;
  
  const name = document.getElementById('profileName').value;
  const gender = document.getElementById('profileGender').value;
  const age = document.getElementById('profileAge').value;
  
  if (!name || !gender || !age) {
    alert("Please fill in all details");
    return;
  }
  
  const submitBtn = document.getElementById('profileSubmitBtn');
  const originalText = submitBtn.innerText;
  submitBtn.innerText = "Saving...";
  submitBtn.disabled = true;
  
  firebase.database().ref('users/' + user.uid).set({
    name: name,
    gender: gender,
    age: age,
    phone: user.phoneNumber,
    createdAt: firebase.database.ServerValue.TIMESTAMP
  }).then(() => {
    closeAuthModal();
    enableRoadUpload();
    submitBtn.innerText = originalText;
    submitBtn.disabled = false;
  }).catch(err => {
    console.error(err);
    alert("Error saving details. Please try again.");
    submitBtn.innerText = originalText;
    submitBtn.disabled = false;
  });
}
