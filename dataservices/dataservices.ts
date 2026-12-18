import {Pokemon, newPokemon } from "@/lib/pokemon";

const baseURL = "http://localhost:5059/api/Pokemon";

export const getPokemon = async (): Promise<Pokemon[]> => {
    const response = await fetch(baseURL)

    if (!response.ok) {
        throw new Error(`Failed to get Pokemon: ${response.status}`)
    }

    const data: Pokemon[] = await response.json();
    return data;
}

export const addPokemon = async (newPokemon: newPokemon): Promise<Pokemon> => {
    const response = await fetch(`${baseURL}/AddPokemon`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPokemon)
    });

    if(!response.ok) {
        const errorText = await response.text();
        console.error(`Status: ${response.status}`, errorText);
        throw new Error(`Pokemon was not added (${response.status}): ${errorText}`);
    }

    const data: Pokemon = await response.json();
    return data;
}

export const updatePokemon = async (pokemon: Pokemon): Promise<Pokemon> => {
    const response = await fetch(`${baseURL}/Update/${pokemon.id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(pokemon),
    });

    if(!response.ok) {
        const errorText = await response.text();
        console.error(`Status: ${response.status}`, errorText);
        throw new Error(`Pokemon Tracker was not Updated (${response.status}): ${errorText}`)
    }

    return response.json();
}

export const deletePokemon = async (pokemon: Pokemon): Promise<Pokemon> => {
    const response = await fetch(`${baseURL}/Delete/${pokemon.id}`, {
        method: "DELETE",
    });

    if(!response.ok) {
        throw new Error("Pokemon was not Deleted")
    }

    return pokemon;
}

