import { useState, useEffect } from "react";
import styles from "../components/todoApp.module.css";
import TodoForm from "../components/TodoForm";
// useEffect
function TodoApp() {
  const [notas, setNotas] = useState([]);

  // const estilos = {
  //   color: "red",
  //   fontSize: "4rem",
  // };
  console.log("--antes useEffect--");
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/notas");
        if (!response.ok) {
          console.log("error");
          throw new Error(`Error http: ${response.status}`);
        }
        const data = await response.json();
        setNotas(data);
        console.log(data);
      } catch (error) {
        console.log(error);
      }
    };
    console.log("notas cargadas");
    fetchData();
  }, []);

  const agregarNota = (nuevaNota) => {
    setNotas([...notas, nuevaNota]);
  };

  return (
    <>
      {/* <h1 style={estilos}>Notas</h1> */}
      <h1 className={styles.titulo}>Notas</h1>
      <TodoForm onAgregarNota={agregarNota} />
      <ul className={styles.noteList}>
        {notas.map((nota) => (
          <li className={styles.noteItems} key={nota.id}>
            {nota.text} {nota.completed ? "✅" : "❌"}
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;
