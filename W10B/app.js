// ===== REQUIRED PART =====

// 1. querySelector() returns ONE element (the first match)
// Demonstrates: changing an element's style
let intro = document.querySelector(".intro");
intro.style.color = "blue";
intro.style.fontSize = "20px";

// 2. querySelectorAll() returns MANY elements, so we loop through them
// Demonstrates: changing style on every match
let fruits = document.querySelectorAll("li.fruit");
for (let i = 0; i < fruits.length; i++) {
  fruits[i].style.backgroundColor = "lightyellow";
  fruits[i].style.fontWeight = "bold";
}

// 3. getElementById() returns ONE element
// Demonstrates: adding new content using innerText
let title = document.getElementById("title");
title.innerText = "W10B - DOM Manipulation";

// 4. getElementsByClassName() returns MANY elements, so we loop
// Demonstrates: adding a new nested tag using insertAdjacentHTML
// ("beforeend" puts the new tag INSIDE the element, at the end)
let boxes = document.getElementsByClassName("box");
for (let i = 0; i < boxes.length; i++) {
  boxes[i].insertAdjacentHTML("beforeend", " <span>(nested span)</span>");
  boxes[i].style.border = "1px solid black";
}

// Demonstrates: adding a new tag BEFORE an existing tag using insertAdjacentHTML
// ("beforebegin" puts the new tag right before the element)
let fruitList = document.getElementById("fruit-list");
fruitList.insertAdjacentHTML("beforebegin", "<h2>Fruit List</h2>");


// ===== BONUS PART =====

// Bonus function 1: takes a CSS selector string.
// Replaces innerHTML with "NOT ENOUGH" for matches shorter than 30 characters.
function replaceShortContent(selector) {
  let elements = document.querySelectorAll(selector);
  for (let i = 0; i < elements.length; i++) {
    if (elements[i].innerHTML.length < 30) {
      elements[i].innerHTML = "NOT ENOUGH";
    }
  }
}

// Bonus function 2: takes an array of CSS selector strings.
// If any element for a selector contains "happy", insert a new p tag
// after ALL elements that match that selector.
function addHappyTag(selectors) {
  for (let i = 0; i < selectors.length; i++) {
    let elements = document.querySelectorAll(selectors[i]);
    let hasHappy = false;

    // check if any element contains "happy"
    for (let j = 0; j < elements.length; j++) {
      if (elements[j].innerHTML.includes("happy")) {
        hasHappy = true;
      }
    }

    // insert the new p after every element matching this selector
    if (hasHappy) {
      for (let j = 0; j < elements.length; j++) {
        elements[j].insertAdjacentHTML("afterend", "<p>happy tag above</p>");
      }
    }
  }
}

replaceShortContent(".short-note"); // "Short text" is < 30 chars, so it changes
replaceShortContent(".long-note");  // longer than 30 chars, so it stays the same
addHappyTag([".mood", ".fruit"]);   // only ".mood" contains "happy"

// Array of profile objects
let profiles = [
  {
    username: "sam_codes",
    bio: "Frick, I love JavaScript so much, darn it is fun!",
    profile_image_url: "https://i.pravatar.cc/100?img=1"
  },
  {
    username: "maya_dev",
    bio: "Golly, I built a website today.",
    profile_image_url: "https://i.pravatar.cc/100?img=2"
  },
  {
    username: "alex_web",
    bio: "Just a person learning the DOM.",
    profile_image_url: "https://i.pravatar.cc/100?img=3"
  }
];

// Loop through the profiles and inject each one into the empty div
let profilesDiv = document.getElementById("profiles");
for (let i = 0; i < profiles.length; i++) {
  // replace frick, darn, golly (any capitalization) with ****
  let cleanBio = profiles[i].bio.replace(/frick|darn|golly/gi, "****");

  profilesDiv.insertAdjacentHTML(
    "beforeend",
    `<div class="profile">
       <img src="${profiles[i].profile_image_url}" alt="${profiles[i].username}" width="60">
       <h3>${profiles[i].username}</h3>
       <p>${cleanBio}</p>
     </div>`
  );
}
