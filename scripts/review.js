// Get the existing review count from localStorage
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Increase the count by 1
reviewCount++;

// Save the updated count in localStorage
localStorage.setItem("reviewCount", reviewCount);

// Display the total number of reviews
document.querySelector("#reviewCount").textContent = reviewCount;


// ======================================
//FOOTER INFORMATION
// ======================================

const currentYear = new Date().getFullYear();

const yearElement = document.getElementById("currentyear");
const lastModifiedElement = document.getElementById("lastModified");

if (yearElement) {
    yearElement.textContent = currentYear;
}

if (lastModifiedElement) {
    lastModifiedElement.textContent = document.lastModified;
}