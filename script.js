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

        //Create battle card
        const card = createBattle(data1, data2);

        //Add battle to the Log
        battleLog.appendChild(card);
        
        //Update battle Counter
        updateCount()

    } catch (error) {
        console.error(error);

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
//Calculate Total stats
function getTotalStats(data) {
    let total = 0

    for (const stat of data.stats) {
        total += stat.base_stat;
    }
    return total;
}

//Get all pokemon types
function getTypes(data) {
    return data.types.map(item => item.type.name).join(",");
}

//Determine Winner
function getwinner(data1,data2) {
    const total1 = getTotalStats(data1);
    const total2 = getTotalStats(data2);

    if (total1> total2) {
        return `${data1.name} wins!`;
    } else if (total2 > total1) {
        return `${data2.name} wins!`;
    } else {
        return "It's a tie!";
    }
}

/*======CREATING EVERYTHING FOR BATTLE=========== */
// Create Individual Display
function createPokemon(data,isWinner) {
    const pokemon = document.createElement("div");
    pokemon.className = "pokemon";

    //Create sprite image
    const sprite = document.createElement("img");
    sprite.setAttribute("src", data.sprites.front_default);
    sprite.setAttribute("alt", data.name);

    //Create Pokemon Name
    const nameElement = document.createElement("h3");
    nameElement.textContent = data.name;

    //Highlight Winner
    if (isWinner) {
        nameElement.style.color = "green";
    }

    //Create Pokemon Types
    const types = document.createElement("p");
    types.textContent = getTypes(data);

    //Create Pokemon stats
    const stats = document.createElement("p");
    stats.textContent = `Total Stats: ${getTotalStats(data)}`;

    // Add elements to container
    pokemon.appendChild(sprite);
    pokemon.appendChild(nameElement);
    pokemon.appendChild(types);
    pokemon.appendChild(stats);

    return pokemon;
}

//Create battle 
function createBattle(data1,data2) {
    const total1 = getTotalStats(data1);
    const total2 = getTotalStats(data2);

    //Create battle card
    const card = document.createElement("div");
    card.className = "battle-card";

    //Create battle result
    const result = document.createElement("h2");
    result.className = "battle-result";
    result.textContent = getwinner(data1,data2);

    // Create container for both Pokemon
    const container = document.createElement("div");
    container.className = "pokemon-container";

    // Create both Pokemon displays
    const first = createPokemon(data1, total1 > total2);
    const second = createPokemon(data2, total2 > total1);

    // Add Pokemon to container
    container.appendChild(first);
    container.appendChild(second);

    // Add elements to battle card
    card.appendChild(result);
    card.appendChild(container);

    //Create Remove Button
    const removeButton = document.createElement("button");
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";

    //Handle Remove buttone Click
    removeButton.addEventListener("click", function() {
        card.remove();
        updateCount();
    });

    //Add button to battle card
    card.appendChild(removeButton);

    return card;
}

// Update battle counter
function updateCount() {
    const count = battleLog.children.length;

    if (count === 1) {
        battleCount.textContent = "1 battle";
    } else {
        battleCount.textContent = `${count} battles`;
    }
}

//Handle Clear All button
clearAll.addEventListener("click", function() {
    battleLog.replaceChildren();
    message.textContent = "";
    updateCount();
});