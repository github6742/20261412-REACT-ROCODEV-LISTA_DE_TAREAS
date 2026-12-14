import { useState } from "react";

function TodoApp() {
  const notass = [
    {
      id: crypto.randomUUID(), //crea un hash=id, aleatorio
      text: "soy la nota 1",
    },
    {
      id: crypto.randomUUID(), //crea un hash=id, aleatorio
      text: "soy la nota 2",
    },
  ];
  const [notas, setNotas] = useState(notass);

  return (
    <>
      <h1>Notas</h1>
      <ul>
        {notas.map((nota) => (
          <li key={nota.id}>{nota.text}</li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;
