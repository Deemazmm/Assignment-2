// script.js
const hour = new Date().getHours();
const greeting = document.getElementById("greeting");
if (hour < 12) greeting.textContent = "Good Morning ☀️ ";
else if (hour < 18) greeting.textContent = "Good Afternoon 🌤️ ";
else greeting.textContent = "Good Evening 🌙 ";

const form = document.querySelector("form");


//
const projectTitles = document.querySelectorAll(".project-title");
projectTitles.forEach(title => {
  title.addEventListener("click", () => {
    const project = title.parentElement;
    project.classList.toggle("active"); 
  });
});


// Creating a simple contact form that validates inputs and shows a confirmation message.
form.addEventListener("submit", function (event) {
  event.preventDefault(); 
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill in all fields before submitting!");
  } else {
    alert(`Your message has been sent successfully.`);
    form.reset();
  }
});
