"use client";

import Image from "next/image";
import { Joke } from "bee-jokes";
import React from "react";

export default function Home() {

  const [newJoke, setNewJoke] = React.useState<String>("");
  function tellJoke() {
    const joke = new Joke();
    const randomJoke = joke.getRandomJoke();
    setNewJoke(randomJoke?.joke || "No joke found 😅");
  }

  return (
 <div>
  <button onClick={tellJoke} className="btn btn-primary">
    Press to tell a Joke.
  </button>
   {newJoke && (
        <p className="mt-4">{newJoke}</p>
      )}
 </div>
  );
}
