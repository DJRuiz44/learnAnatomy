import React, { useState, useEffect } from "react";
import musclesData from "../muscles.json"; // your JSON data for muscles

export default function AnatomyStudy() {
  // State variables
  const [muscles, setMuscles] = useState(musclesData); // all muscles
  const [query, setQuery] = useState(""); // search query

  // Effects (optional)
  useEffect(() => {
    console.log("Component mounted, muscles loaded:", muscles.length);
  }, []);

  // JSX render
  return (
    <div>
      <h1>Anatomy Study</h1>
      <input 
        type="text" 
        placeholder="Search muscles..." 
        value={query} 
        onChange={e => setQuery(e.target.value)} 
      />
      <div>
        {muscles.map(muscle => (
          <div key={muscle.id}>
            <h2>{muscle.name}</h2>
            <p>{muscle.origin}</p>
            <p>{muscle.insertion}</p>
            <p>{muscle.action}</p>
            <p>{muscle.innervation}</p>
            <p>{muscle.region}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
