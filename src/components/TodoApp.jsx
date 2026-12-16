import { useState, useEffect } from "react";
import styles from "../components/todoApp.module.css";
import TodoForm from "../components/TodoForm/TodoForm";
import { SquarePen, Trash, Plus } from "lucide-react";
import EditNoteForm from "./EditNoteForm/EditNoteForm";
// useEffect
function TodoApp() {
  const [notas, setNotas] = useState([]);
  const [notaEditandoId, setNotaEditandoId] = useState(null);
  const [tareas, setTareas] = useState([]);

  // forma incorrecta
  //setTareas([...tareas, "nueva tarea"]);
  // se debe hacer por funcion flecha/llamada por evento
  // se debe crear un array nuevo, no se debe modificar sobre el estado mismo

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

  const eliminarNota = (id) => {
    setNotas(notas.filter((nota) => nota.id !== id));
    fetch(`http://localhost:3000/notas/${id}`, { method: "DELETE" })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Error al eliminar la nota ${response.status}`);
        }
        console.log("nota eliminada correctamente");
      })
      .catch((error) => console.error(error.message));
  };

  const actualizarNota = (notaActualizada) => {
    setNotas(
      notas.map((nota) => {
        return nota.id === notaActualizada.id ? notaActualizada : nota;
      }),
    );
  };

  const marcarComoCompleta = async (notaId) => {
    try {
      const nota = notas.find((nota) => nota.id === notaId);
      const response = await fetch(`http://localhost:3000/notas/${notaId}`, {
        method: "PATCH",
        header: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({ completed: !nota.completed }),
      });
      if (!response.ok) {
        throw new Error(`Error al actulizar una nota: ${response.status}`);
      }
      const notaActualizada = await response.json();
      setNotas(
        notas.map((nota) => (nota.id === notaId ? notaActualizada : nota)),
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* <h1 style={estilos}>Notas</h1> */}
      <h1 className={styles.titulo}>Notas</h1>
      <TodoForm onAgregarNota={agregarNota} />
      <ul className={styles.noteList}>
        {notas.map((nota) => (
          <li className={styles.noteItems} key={nota.id}>
            <span>
              {nota.text} {nota.completed ? "✅" : "❌"}
            </span>
            <div className={styles.iconsContanier}>
              <button onClick={() => marcarComoCompleta(nota.id)}>
                {nota.completed ? "Desmarcar" : "Completar"}
              </button>
              <SquarePen onClick={() => setNotaEditandoId(nota.id)} size={26} />
              <Trash onClick={() => eliminarNota(nota.id)} size={26} />
            </div>
            {notaEditandoId === nota.id && (
              <EditNoteForm
                nota={nota}
                onEditarNota={actualizarNota}
                onCancelar={() => setNotaEditandoId(null)}
              />
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default TodoApp;
