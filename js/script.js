const hour = new Date().getHours();
const greeting = document.getElementById("greeting");
if (hour < 12) greeting.textContent = "Good Morning ☀️ ";
else if (hour < 18) greeting.textContent = "Good Afternoon 🌤️ ";
else greeting.textContent = "Good Evening 🌙 ";

const projectTitles = document.querySelectorAll('.project-title');


// When clicking the project title , details show
projectTitles.forEach(title => {
  title.addEventListener('click', () => {
    const project = title.parentElement;
    project.classList.toggle('active');
  });
});



