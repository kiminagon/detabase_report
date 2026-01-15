import { useEffect, useState } from "react";
import SeaCard from "../components/SeaCard";

export default function Home() {
  const [seas, setSeas] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/seas")
      .then(res => res.json())
      .then(data => setSeas(data));
  }, []);

  return (
    <div>
      <h1>海域一覧</h1>
      {seas.map(sea => (
        <SeaCard key={sea.id} sea={sea} />
      ))}
    </div>
  );
}

