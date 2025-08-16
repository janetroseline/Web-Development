// document.addEventListener("DOMContentLoaded", () => {
//     const dropdowns = document.querySelectorAll(".dropdown");

//     dropdowns.forEach(dropdown => {
//       const trigger = dropdown.querySelector("a");
//       const icon = trigger.querySelector("i");
//       const dropdownContent = dropdown.querySelector(".dropdown-content");

//       // For hover on desktop
//       dropdown.addEventListener("mouseenter", () => {
//         dropdownContent.style.display = "block";
//         icon.classList.add("rotate-up");
//       });

//       dropdown.addEventListener("mouseleave", () => {
//         dropdownContent.style.display = "none";
//         icon.classList.remove("rotate-up");
//       });

//       // For click toggle on mobile
//       trigger.addEventListener("click", (e) => {
//         if (window.innerWidth <= 768) {
//           e.preventDefault();
//           const isVisible = dropdownContent.style.display === "block";
//           dropdownContent.style.display = isVisible ? "none" : "block";
//           icon.classList.toggle("rotate-up", !isVisible);
//         }
//       });
//     });
//   });