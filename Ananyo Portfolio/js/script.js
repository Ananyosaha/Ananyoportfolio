// Scroll Reveal

window.addEventListener("scroll", reveal);

function reveal(){

let reveals = document.querySelectorAll(".reveal");

for(let i=0;i<reveals.length;i++){

let windowHeight = window.innerHeight;
let revealTop = reveals[i].getBoundingClientRect().top;
let revealPoint = 120;

if(revealTop < windowHeight - revealPoint){

reveals[i].classList.add("active");

}

}

}


// Active Navbar Link

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.forEach(item=>item.classList.remove("active"));

link.classList.add("active");

});

});
// Project Filter

const filterButtons =
document.querySelectorAll(".filter-btn");

const projects =
document.querySelectorAll(".project-item");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

const filter =
button.getAttribute("data-filter");

projects.forEach(project=>{

if(filter === "all"){

project.style.display="block";

}

else if(project.classList.contains(filter)){

project.style.display="block";

}

else{

project.style.display="none";

}

});

});

});