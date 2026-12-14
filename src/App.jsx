import "./App.css";
import TodoApp from "./components/TodoApp";
import { useState } from "react";

// pasas props, se pasan desde el componente padre,al componente hijo
function App() {
  const [estado, setEstado] = useState();
  // const notas = [
  //   {
  //     id: crypto.randomUUID(), //crea un hash=id, aleatorio
  //     text: "soy la nota 1",
  //   },
  //   {
  //     id: crypto.randomUUID(), //crea un hash=id, aleatorio
  //     text: "soy la nota 2",
  //   },
  // ];

  // const titulosApp = {
  //   tituloApp: "Soy Todo App",
  //   subtituloApp: "Soy subtitulo app",
  // };

  return (
    <section className="containerTodoApp">
      {/* <TodoApp notasApp={notas} tituloApp={titulosApp.tituloApp} /> */}
      {/* <TodoApp notasApp={notas} {...titulosApp} /> */}
      <TodoApp />
      <TodoApp />
    </section>
  );
}

export default App;
