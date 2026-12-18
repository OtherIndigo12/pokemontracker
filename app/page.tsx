"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { addPokemon, getPokemon, updatePokemon, deletePokemon } from "@/dataservices/dataservices";
import { Pokemon, newPokemon } from "@/lib/pokemon";
import { Button } from "@base-ui/react";
import { TrophyIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, SubmitEvent } from "react";

export default function Home() {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);

  const [message, setMessage] = useState("Loading Pokemon...")

  {/*Flips/Updates Boolean to false and back to true*/}
  const changeBoolean = async (target: Pokemon): Promise<void> => {
      const updatedPokemon: Pokemon = {
        ...target,
        used: !target.used,
      };

      try {
        await updatePokemon(updatedPokemon);
        setPokemon((prev) =>
        prev.map((pokemon) =>
        pokemon.id === target.id ? updatedPokemon : pokemon));
        } catch (error) {
        console.error(error);
        setMessage("Could not update Pokemon :(");
      }
    };

    {/*Deletes Pokemon*/}
    const handleDelete = async (target: Pokemon): Promise<void> => {
      try {
        await deletePokemon(target);
        setPokemon((prev) => prev.filter((pokemon) => pokemon.id !== target.id));
        setMessage("");
      } catch (error) {
        console.error(error);
        setMessage("Pokemon Could Not Be Deleted....")
      }
    };


  {/*Loads Database and gives error if it fails*/}
  useEffect(() => {
    const loadPokemon = async (): Promise<void> => {
    try {
        const data = await getPokemon()
        setPokemon(data);
        setMessage("");
        } catch (error) {
        console.error(error);
        setMessage("Could not load Pokemon :(")
      }
    };
    loadPokemon();
  }, []);  
  

  


  {/*Website*/}
  return (
    <main className="mx-auto w-full max-w-2xl p-8">

      <h1 className="text-center text-5xl font-bold mt-2 text-yellow-400">Pokemon Tracker</h1>
      <p className="text-center text-xl mt-5 text-white">The Best Place to Track Pokemon!</p>

        {message !== "" && <p className="text-center mt-5">{message}</p>}
        <p className="text-center mt-5 text-white">Pokemon in Database: {pokemon.length}</p>

        <div className="grid grid-cols-2 gap-4 mt-10 border-4 border-rose-600 p-7 rounded-xl bg-sky-600">
          {pokemon.map((pokemon, index) => (
            <Card key={pokemon.id} className="flex gap-5 border-3 border-sky-300 p-y bg-sky-900">
              <CardHeader className="text-white">
                  <CardTitle className="font-bold text-sm">#{pokemon.dex}</CardTitle>
                  <CardTitle className="font-bold text-xl text-yellow-300">{pokemon.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-white">
                  <p>Types: {pokemon.type}</p>
                  <p className="mt-1 text-white">Boolean: {String(pokemon.used).toLocaleUpperCase()}</p>
                  <div className="gap-5 flex">
                      <Button className="rounded-xl font-bold border-1 w-fit mx-auto pt-2 pb-2 pr-7 pl-7 bg-yellow-500" onClick={() => changeBoolean(pokemon)} >Flip</Button>
                      <Button className="rounded-xl font-bold border-1 w-fit mx-auto pt-2 pb-2 pr-7 pl-7 bg-rose-500" onClick={() => handleDelete(pokemon)}>Delete</Button>
                  </div>
                  
              </CardContent>
            </Card>
          ))}
        </div>
    </main>
  );
}
