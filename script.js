function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "younes" && pass === "younes") {
    window.location.href = "home.html";
  } else {
    document.getElementById("error").innerText = "Wrong username or password!";
  }
}