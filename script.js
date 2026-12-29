// =========================================================
// SAHYADRI COLLEGE WEBSITE (My Smart Campus) - script.js
// Week 2: makes the website interactive.
//
// This file does 5 things:
//   1. Checks the login form (empty fields, clear messages)
//   2. Shows / hides the password
//   3. Opens and closes "Read more" on announcements
//   4. Searches the announcements
//   5. Filters the important announcements
//
// NOTE: The login is a front-end practice only. It is NOT secure.
// Never use a real password here.
// =========================================================


// ---------------------------------------------------------
// PART 1: LOGIN FORM CHECK
// ---------------------------------------------------------

// Step 1: find the parts of the page we need (we use their id names from index.html)
const loginForm = document.getElementById("login-form");
const usernameBox = document.getElementById("username");
const passwordBox = document.getElementById("password");
const loginMessage = document.getElementById("login-message");

// A small helper function: shows a message in red (error) or green (success)
function showLoginMessage(text, type) {
  loginMessage.textContent = text;   // textContent writes plain text (safe)
  loginMessage.className = type;     // type is "error" or "success" (styled in style.css)
}

// Step 2: run this code when the Login button is pressed
loginForm.addEventListener("submit", function (event) {
  event.preventDefault();            // stops the page from reloading

  // .trim() removes spaces from the start and end, so "   " counts as empty
  const username = usernameBox.value.trim();
  const password = passwordBox.value.trim();

  // Step 3: make decisions with if / else
  if (username === "" && password === "") {
    showLoginMessage("Please enter your username and password.", "error");
    usernameBox.focus();             // puts the cursor in the first empty box
  } else if (username === "") {
    showLoginMessage("Please enter your username.", "error");
    usernameBox.focus();
  } else if (password === "") {
    showLoginMessage("Please enter your password.", "error");
    passwordBox.focus();
  } else {
    // Both boxes are filled: show a friendly message
    showLoginMessage("Login successful (demo only). Welcome, " + username + "!", "success");
    passwordBox.value = "";          // clear the password box
  }
});


// ---------------------------------------------------------
// PART 2: SHOW / HIDE PASSWORD
// ---------------------------------------------------------

const toggleButton = document.getElementById("toggle-password");

toggleButton.addEventListener("click", function () {
  if (passwordBox.type === "password") {
    passwordBox.type = "text";                       // letters become visible
    toggleButton.textContent = "Hide";
    toggleButton.setAttribute("aria-label", "Hide password");
  } else {
    passwordBox.type = "password";                   // letters become dots again
    toggleButton.textContent = "Show";
    toggleButton.setAttribute("aria-label", "Show password");
  }
});


// ---------------------------------------------------------
// PART 3: "READ MORE" ON EACH ANNOUNCEMENT
// ---------------------------------------------------------

// Find every announcement card (they all have the class "announcement")
const cards = document.querySelectorAll(".announcement");

// Repeat the same steps for each card, one by one
cards.forEach(function (card) {
  const button = card.querySelector(".read-more");
  const details = card.querySelector(".details");

  button.addEventListener("click", function () {
    // "hidden" is true when the details are invisible
    if (details.hidden === true) {
      details.hidden = false;                        // show the details
      button.textContent = "Show less";
      button.setAttribute("aria-expanded", "true");
    } else {
      details.hidden = true;                         // hide the details again
      button.textContent = "Read more";
      button.setAttribute("aria-expanded", "false");
    }
  });
});


// ---------------------------------------------------------
// PARTS 4 AND 5: SEARCH + "SHOW ONLY IMPORTANT" FILTER
// Both use one function, so they work together.
// ---------------------------------------------------------

const searchBox = document.getElementById("search-box");
const filterButton = document.getElementById("important-filter");
const noResults = document.getElementById("no-results");

// This variable remembers whether the filter is on or off
let onlyImportant = false;

// This function decides which cards to show
function updateAnnouncements() {
  // The words typed in the search box (small letters, no extra spaces)
  const searchText = searchBox.value.trim().toLowerCase();

  let shownCount = 0;                // counts how many cards are visible

  cards.forEach(function (card) {
    // All the text inside the card (title, date, description and hidden details)
    const cardText = card.textContent.toLowerCase();

    // Does the card match the search words?
    const matchesSearch = cardText.includes(searchText);

    // Is the card important? (data-important="yes" in index.html)
    const isImportant = card.dataset.important === "yes";

    // Show the card only if it passes both checks
    let showCard = matchesSearch;
    if (onlyImportant === true && isImportant === false) {
      showCard = false;
    }

    card.hidden = !showCard;         // hidden = true means "not shown"

    if (showCard === true) {
      shownCount = shownCount + 1;
    }
  });

  // If no card is visible, show the "No announcements match" message
  noResults.hidden = shownCount > 0;
}

// Search: run the function every time the student types
searchBox.addEventListener("input", updateAnnouncements);

// Filter button: switch the filter on or off, then update the cards
filterButton.addEventListener("click", function () {
  onlyImportant = !onlyImportant;    // "!" flips true to false, or false to true

  filterButton.setAttribute("aria-pressed", String(onlyImportant));

  if (onlyImportant === true) {
    filterButton.textContent = "Show all announcements";
  } else {
    filterButton.textContent = "Show only important";
  }

  updateAnnouncements();
});
