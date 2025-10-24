document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("fullName").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let confirmPassword = document.getElementById("confirmPassword").value;
  let terms = document.getElementById("terms").checked;
  let error = document.getElementById("error");

  // Regex patterns
  let regexName = /^[A-Za-z\s]{3,50}$/; // this is name validation 
  let regexMail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;  // this is email validation 
  let regexPassword = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;   // this password validation 
 
  if (!regexName.test(name)) {
    error.textContent = "ENTER THE VALID NAME ";
    return;
  }

  if (!regexMail.test(email)) {
    error.textContent = "ENTER THE VALID EMAIL ADDRESS.";
    return;
  }

  if (!regexPassword.test(password)) {
    error.textContent = "ENTER THE VALID PASSWORD .";
    return;
  }

  if (password !== confirmPassword) {
    error.textContent = "PLEASE CHEACK THE PASSWORD THIS IS NOT SAME...?";
    return;
  }

  if (!terms) {
    error.textContent = "PLEASE CLICK THE TERAM AND CONDITION ";
    return;
  }

  error.textContent = "";
  // THIS IS SUCESS PAGE 
  window.location.href = "success.html";
});