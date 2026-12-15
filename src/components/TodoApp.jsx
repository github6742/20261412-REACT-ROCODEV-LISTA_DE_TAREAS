import { useState } from "react";
import styles from "../components/todoApp.module.css";

function TodoApp() {
  const notass = [
    {
      id: crypto.randomUUID(), //crea un hash=id, aleatorio
      text: "soy la nota 11",
    },
    {
      id: crypto.randomUUID(), //crea un hash=id, aleatorio
      text: "soy la nota 22",
    },
  ];
  const [notas, setNotas] = useState(notass);

  // const estilos = {
  //   color: "red",
  //   fontSize: "4rem",
  // };

  return (
    <>
      {/* <h1 style={estilos}>Notas</h1> */}
      <h1 className={styles.titulo}>Notas</h1>
      <ul className={styles.noteList}>
        {notas.map((nota) => (
          <li className={styles.noteItems} key={nota.id}>
            {nota.text}
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;
