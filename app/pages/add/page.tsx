"use client";

import React from 'react'
import { addPokemon, getPokemon } from "@/dataservices/dataservices";
import { Pokemon, newPokemon } from "@/lib/pokemon";
import Image from "next/image";
import { useEffect, useState, SubmitEvent } from "react";
import { useRouter } from 'next/navigation';


const AddPage = () => {

    const [pokemon, setPokemon] = useState<Pokemon[]>([]);
    const [dex, setDex] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [type, setType] = useState<string>("");
    const [used, setUsed] = useState<boolean>(true);

    const [address, setAddress] = useState("");

    const router = useRouter();

    const handleQuote = (): void => {

      if(address === ""){
        return;
      }

      
    }

    const [message, setMessage] = useState("Loading Pokemon...")

  {/*Loads data onto page and sends error message if data cant be loaded*/}
  const loadPokemon = async (): Promise<void> => {
    try {

      const data = await getPokemon()
      setPokemon(data);
      setMessage("");
        } catch (error) {
            console.error(error);
            setMessage("Could not load Pokemon :(")
    }
  }

    {/*Handles the creation of new Pokemon onto the database by listing out the elements for each item*/}
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>): Promise<void> => {
      event.preventDefault();

      const pokemon: newPokemon = {
          dex: Number(dex),
          name: name,
          type: type,
          used: Boolean(used)
      }


      {/*Saves changes to database with new Pokemon or sends out error if it fails*/}
      try {
        const savedPokemon = await addPokemon(pokemon);
        console.log(savedPokemon);
        router.push("../../");
        } catch (error) {
            console.error(error);
            setMessage("Could not load Pokemon...");
      }

  }

    
  return (
    <main>
        <h1 className="text-center text-5xl font-bold mt-5 text-yellow-300">Add Pokemon</h1>
        <p className="text-center text-xl mt-5 text-white">Add Pokemon Here!</p>

        <form onSubmit={handleSubmit} className="mt-5 mb-4 flex flex-col gap-2 w-fit justify-center items-center mx-auto border-5 border-rose-600 p-7 rounded-xl bg-sky-600">
          {/*Dex Number */}
          <input
            type="text"
            placeholder="Dex Number"
            value={dex}
            onChange={(event) => setDex(event.target.value)}
            required
            className="rounded-xl px-3 py-2 border-sky-300 border-4 bg-white"
          />

          {/*Pokemon Name */}
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            className="rounded-xl px-3 py-2  border-sky-300 border-4 bg-white mt-3"
          />

          {/*Pokemon Type */}
          <input
            type="text"
            placeholder="Types"
            value={type}
            onChange={(event) => setType(event.target.value)}
            required
            className="rounded-xl px-3 py-2  border-sky-300 border-4 bg-white mt-3"
          />

          <button type="submit" onClick={handleQuote} className="rounded bg-sky-300 px-3 py-2 text-white mt-3 font-medium">
                Create Pokemon!
          </button>
      </form>

    </main>
  )
}

export default AddPage
