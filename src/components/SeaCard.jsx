import { Link } from "react-router-dom";

export default function SeaCard({ sea }) {
  return (
    <div>
      <h2>{sea.name}</h2>
      <p>{sea.features}</p>
      <Link to={`/sea/${sea.id}`}>詳細を見る</Link>
    </div>
  );
}
