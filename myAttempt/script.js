document.getElementById("check").addEventListener("click", function() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValue = document.getElementById("email").value.trim();
  const result = document.getElementById("result");

  if (!emailValue) {
    result.textContent = "Please enter an email address.";
    result.style.color = "blue";
    return;
  }

  // Check Validation
  if (emailRegex.test(emailValue)) {
    result.textContent = "Success!"
    result.style.color = "green"
  } else {
    result.textContent = `${emailValue} is invalid.`
    result.style.color = "red"
  }
});
