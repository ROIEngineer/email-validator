

document.getElementById("check").addEventListener("click", function(){
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const email = document.getElementById("email");
  const result = document.getElementById("result");


  // Check Validation
  if (emailRegex.test(email)) {
    result.textContent = "Email is invalid!"
    result.style.color = "green"
  } else {
    result.textContent = `${email} is invalid.`
    result.style.color = "black"
  }
}
