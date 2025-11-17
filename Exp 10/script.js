const fetchBtn = document.getElementById("fetchBtn");
const pokemonInput = document.getElementById("pokemonInput");
const pokemonData = document.getElementById("pokemonData");

fetchBtn.addEventListener("click", fetchPokemon);

async function fetchPokemon() {
    const name = pokemonInput.value.toLowerCase().trim();
    if (name === "") {
        pokemonData.innerHTML = "<p>Please enter a Pokémon name.</p>";
        return;
    }

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        
        if (!response.ok) {
            pokemonData.innerHTML = "<p>Pokémon not found!</p>";
            return;
        }
        
        const data = await response.json();

        // Extract data (3–5 items)
        const sprite = data.sprites.front_default;
        const height = data.height;
        const weight = data.weight;
        const type = data.types[0].type.name;

        // Display dynamically
        pokemonData.innerHTML = `
            <img src="${sprite}" alt="${name}">
            <h2>${name.toUpperCase()}</h2>
            <p><strong>Type:</strong> ${type}</p>
            <p><strong>Height:</strong> ${height}</p>
            <p><strong>Weight:</strong> ${weight}</p>
        `;
    } catch (error) {
        pokemonData.innerHTML = "<p>Error fetching data.</p>";
    }
}
