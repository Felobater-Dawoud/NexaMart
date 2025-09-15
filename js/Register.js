let FirstName = document.querySelector("#FirstName")
let LastName = document.querySelector("#LastName")
let Email = document.querySelector("#Email")
let Password = document.querySelector("#Password")
let RegisterBtn = document.querySelector("#RegisterBtn")

RegisterBtn.addEventListener("click", function (e) {
  e.preventDefault();

  if (FirstName.value === "" || LastName.value === "" || Email.value === "" || Password.value === "") {
    alert("Please fill in all fields")
  }
  else {
    let UserName = FirstName.value + " " + LastName.value;
    localStorage.setItem("FirstName", FirstName.value)
    localStorage.setItem("LastName", LastName.value)
    localStorage.setItem("Email", Email.value)
    localStorage.setItem("Password", Password.value)
    localStorage.setItem("IsLoggedIn", "false");
    localStorage.setItem("UserName", UserName);
    setTimeout(function () {
      alert("Registration successful");
      window.location = "Login.html";
    }, 1500);
  }
});

