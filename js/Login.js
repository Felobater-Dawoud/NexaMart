let Email = document.querySelector("#Email");
let Password = document.querySelector("#Password");
let LoginBtn = document.querySelector("#LoginBtn");

let GetEmail = localStorage.getItem("Email");
let GetPassword = localStorage.getItem("Password");

LoginBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (Email.value.trim() === "" || Password.value.trim() === "") {
    alert("Please fill in all fields");
  } else {
    if (
      Email.value.trim() === GetEmail &&
      Password.value.trim() === GetPassword
    ) {
      localStorage.setItem("IsLoggedIn", "true");
      setTimeout(function () {
        alert("Login successful");
        window.location = "index.html";
      }, 1500);
    } else {
      alert("Invalid email or password");
    }
  }
});
