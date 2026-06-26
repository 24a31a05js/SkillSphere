// ================================
// SkillSphere JavaScript
// ================================

// Registration Form
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        alert("🎉 Registration Successful!\n\nWelcome to SkillSphere!");

        registerForm.reset();

    });

}


// =====================================
// Search Skills Function
// =====================================

function searchSkills() {

    let input = document.getElementById("searchInput").value.toLowerCase();

    let cards = document.querySelectorAll(".skill-card");

    cards.forEach(function(card){

        let title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

}


// =====================================
// Add Skill Form
// =====================================

const addSkillForm=document.getElementById("addSkillForm");

if(addSkillForm){

addSkillForm.addEventListener("submit",function(event){

event.preventDefault();

alert("✅ Skill Added Successfully!");

addSkillForm.reset();

});

}


// =====================================
// Contact Form
// =====================================

const contactForm=document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(event){

event.preventDefault();

alert("📩 Thank You!\n\nYour message has been sent.");

contactForm.reset();

});

}


// =====================================
// Welcome Message
// =====================================

window.onload=function(){

console.log("Welcome to SkillSphere");

};