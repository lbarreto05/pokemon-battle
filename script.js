// HTML elements
const form = document.getElementById("battle-form");
const pokemon1 = document.getElementById("pokemon1");
const pokemon2 = document.getElementById("pokemon2");
const message = document.getElementById("message");
const battleCount = document.getElementById("battle-count");
const battleLog = document.getElementById("battle-log");
const clearAll = document.getElementById("clear-all");

//Handle form submission
form.addEventListener("submit", async function(event) {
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

    // Retrieve Pokemon data
    try {
        const data1 = await getPokemon(name1);
        const data2 = await getPokemon(name2);

        message.textContent = "";

        // Test API responses
        console.log(data1);
        console.log(data2);

    } catch (error) {
        if (error instanceof TypeError) {
        message.textContent = "PokeAPI could not be reached.";
        } else {
            message.textContent = error.message;
    }
}
        
});

// Get data from PokeAPI
async function getPokemon(name) {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    //Check if pokemon found
    if (!response.ok) {
        throw new Error(`No Pokemon named ${name} could not be reached.`);
    }
    
    return await response.json();
}

/*=======STATS AND WINNER========= */
