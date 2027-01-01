const firebaseConfig = {
    apiKey: "AIzaSyCEzMbRTvSY6d9BZ3PLMrPsndxL6tM5zTc",
    authDomain: "kwitter-6d579.firebaseapp.com",
    databaseURL: "https://kwitter-6d579-default-rtdb.firebaseio.com",
    projectId: "kwitter-6d579",
    storageBucket: "kwitter-6d579.appspot.com",
    messagingSenderId: "822624067609",
    appId: "1:822624067609:web:b7551a44199e83c8600a88"
  };
  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);

function failed() {
  alert("Database unavailable. Check your connection and Firebase rules.");
}

function validKey(key) {
  return key && !/[.#$\[\]\/\x00-\x1f\x7f]/.test(key) && new TextEncoder().encode(key).length <= 768;
}

async function adduser() {
  const name = document.getElementById("user_name").value.trim();
  if (!validKey(name)) return alert("Enter a valid database key.");
  try {
    await firebase.database().ref(name).update({purpose: "addinguser"});
    alert("Saved.");
  } catch { failed(); }
}
