// js/main.js
// JavaScript Quick Access Card Navigation
document.querySelectorAll(".quick-access-card").forEach((card) => {
  card.addEventListener("click", function () {
    let text = this.querySelector("span").innerText.trim();

    switch (text) {
      case "Classes":
        window.location.href = "classes.html#classes";
        break;
      case "Timetable":
        window.location.href = "classes.html#WeeklyTimetable"; 
        break;
      case "Membership":
        window.location.href = "membership.html#membership";
        break;
      case "Instructors":
        window.location.href = "instructors.html#instructors";
        break;
      case "Contact":
        window.location.href = "contact.html#contact";
        break;
      default:
        console.log("No match found for:", text);
    }
  });
});

// Mobile navigation toggle (non-intrusive, affects only <=768px)
document.addEventListener("DOMContentLoaded", function(){
  const toggle = document.querySelector(".mobile-navigation");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", function(){
      const isOpen = nav.classList.toggle("show");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }
});

