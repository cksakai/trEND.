// Global variables
let selectedItem = "";
let firstQuestionValue = 0;
let secondQuestionValue = 0;
let popupShown = false;

const itemMap = new Map([
  ["Patagonia", 10],
  ["Levi's", 9],
  ["Adidas", 8],
  ["Champion", 7],
  ["Uniqlo", 6],
  ["Old Navy", 5],
  ["Shein", 1],
]);

const scoreColors = new Map([
  [0, '#ccc'], [1, '#f44336'], [2, '#f44336'], [3, '#e57373'], [4, '#ef5350'],
  [5, '#ff7043'], [6, '#ff9800'], [7, '#ffb74d'], [8, '#ffca28'], [9, '#ffd54f'],
  [10, '#fff176'], [11, '#dce775'], [12, '#aed581'], [13, '#9ccc65'], [14, '#8bc34a'],
  [15, '#7cb342'], [16, '#66bb6a'], [17, '#4caf50'], [18, '#43a047'], [19, '#388e3c'],
  [20, '#2e7d32']
]);

// Handle dropdown interactions
function toggleDropdown() {
  document.getElementById("myDropdown").classList.toggle("show");
}

function filterOptions() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const options = document.getElementsByClassName("option");

  Array.from(options).forEach(option => {
    const text = option.textContent.toLowerCase();
    option.style.display = text.includes(input) ? "" : "none";
  });
}

function showOptions() {
  document.getElementById("searchOptions").style.display = "block";
}

function selectOption(value) {
  document.getElementById("searchInput").value = value;
  selectedItem = value;
  popupShown = false;
  updateTotalScore();
  document.getElementById("searchOptions").style.display = "none";
}

// Hide options if clicked outside
document.addEventListener("click", function(e) {
  const dropdown = document.querySelector(".search-dropdown");
  if (!dropdown.contains(e.target)) {
    document.getElementById("searchOptions").style.display = "none";
  }
});

// Initialize event listeners on DOM ready
document.addEventListener("DOMContentLoaded", function () {
  const firstRadios = document.getElementsByName("rating1");
  const secondRadios = document.getElementsByName("rating2");

  firstRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      popupShown = false;
      updateTotalScore();
    });
  });

  secondRadios.forEach(radio => {
    radio.addEventListener("change", () => {
      popupShown = false;
      updateTotalScore();
    });
  });
});

// Calculate total score and trigger popup
function updateTotalScore() {
  firstQuestionValue = parseInt(document.querySelector('input[name="rating1"]:checked')?.value) || 0;
  secondQuestionValue = parseInt(document.querySelector('input[name="rating2"]:checked')?.value) || 0;

  const itemValue = itemMap.get(selectedItem) || 0;
  const totalScore = itemValue + firstQuestionValue + secondQuestionValue;
  const maxScore = 20;
  const percentage = Math.round((totalScore / maxScore) * 100);

  // Update bar color
  document.getElementById("scoreBar").style.backgroundColor = scoreColors.get(totalScore) || '#ccc';

  // Show popup if all inputs are filled
  checkAndShowPopup(percentage);
}

function checkAndShowPopup(percentage) {
  if (selectedItem && firstQuestionValue && secondQuestionValue && !popupShown) {
    showPopup(`${percentage}%`);
    popupShown = true;
  }
}

function showPopup(message) {
  document.getElementById("popupMessage").textContent = message;
  document.getElementById("customPopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("customPopup").style.display = "none";
  popupShown = false;
}
