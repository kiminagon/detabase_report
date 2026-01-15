import { useParams } from "react-router-dom";

export default function Species() {
  const { id } = useParams();

  return (
    <div>
      <h1>鯨類詳細</h1>
      <p>ID: {id}</p>
    </div>
  );
}
