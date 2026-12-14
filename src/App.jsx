import "./App.css";
import TodoApp from "./components/TodoApp";
function App() {
  const nombre = "Nombre curso";
  return (
    <>
      <TodoApp />
      <h1 className="titulo">{nombre}</h1>
    </>
  );
}

export default App;
