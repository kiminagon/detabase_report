import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Sea() {
  const { id } = useParams();
  const [species, setSpecies] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:3001/api/sea/${id}`)
      .then(res => res.json())
      .then(data => setSpecies(data));
  }, [id]);

  return (
    <div>
      <h1>この海域に生息する鯨類</h1>
      <ul>
        {species.map(s => (
          <li key={s.id}>
            {s.name}:{s.traits}
          </li>
        ))}
      </ul>
    </div>
  );
}
