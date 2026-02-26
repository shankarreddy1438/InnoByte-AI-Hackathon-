document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();
  let msg = document.getElementById("formMsg");

  if (name === "" || email === "" || message === "") {
    msg.textContent = "All fields are required!";
    msg.style.color = "red";
  } else {
    msg.textContent = "Form submitted successfully!";
    msg.style.color = "green";
  }
});