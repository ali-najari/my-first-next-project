"use client"

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState<string>("Ali");
  return (
    <div>
      <h1>
        Welcome {name}
        <br></br>
        To Our Project
      </h1>
    </div>
  );
}
