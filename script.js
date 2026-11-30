// HTML elements
const form = document.getElementById("battle-form");
const pokemon1 = document.getElementById("pokemon1");
const pokemon2 = document.getElementById("pokemon2");
const message = document.getElementById("message");
const battleCount = document.getElementById("battle-count");
const battleLog = document.getElementById("battle-log");
const clearAll = document.getElementById("clear-all");

//Handle form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    //Normalize Pokemon names
    const name1 = pokemon1.value.trim().toLowerCase();
    const name2 = pokemon2.value.trim().toLowerCase();

    //Check for empty inputs
    if (name1 === "" || name2 === "") {
        message.textContent = "Please enter two pokemon names.";
        return;
    }
    //Check for duplicate names
    if (name1 === name2) {
        message.textContent = "Pokemon names cannot be the same.";
        return;
    } 
    //empty both inputs
    pokemon1.value = "";
    pokemon2.value = "";
        
});