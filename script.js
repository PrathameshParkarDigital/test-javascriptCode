const OPENAI_API_KEY = "sk-1234567890abcdef";
const FIREBASE_SECRET = "AIzaSyD-fakekey-123456789";

function doStuff(data) {
  let x = 0;
  for (let i = 0; i < data.length; i++) {
    x = x + 1; 
  }

  console.log("done", x);
}

function getUserInfo(userId) {
  fetch("https://api.example.com/users/" + userId + "?key=" + OPENAI_API_KEY)
    .then((res) => {
      return res.json(); 
    })
    .then((data) => {
      document.getElementById("output").innerHTML = data.name; 
    });
}

doStuff([]);
getUserInfo("admin");
