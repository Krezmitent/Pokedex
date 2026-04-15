const axios = require('axios');

async function testGraphQL() {
  try {
    const response = await axios.post('https://beta.pokeapi.co/graphql/v1beta', {
      query: `
        query {
          pokemon_v2_pokemon(limit: 10) {
            id
            name
            pokemon_v2_pokemontypes {
              pokemon_v2_type {
                name
              }
            }
            pokemon_v2_pokemonstats {
              base_stat
            }
          }
        }
      `
    });
    console.log("Success:", JSON.stringify(response.data.data.pokemon_v2_pokemon[0]));
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testGraphQL();
