// function TodoApp({ notasApp, tituloApp, subtituloApp }) {
function TodoApp({ notasApp }) {
  //console.log(props.notas);
  //const nombreH2 = "Soy el app";
  //eturn <h2>{nombreH2}</h2>;
  //const { notas } = props;
  //console.log(tituloApp);
  //console.log(subtituloApp);
  console.log(notasApp);
  const mostrarNotas = () => {
    console.log(notasApp);
  };
  return (
    <>
      <h1>App de notas</h1>
      <ul>
        <li>{notasApp[0].text}</li>
        <li>{notasApp[1].text}</li>
        {/* en el evento se puede pasar la referencia de una funcion o 
        hacer una funcion flecha e invocar la funcion con parentesis*/}
        {/* <button onClick={() => mostrarNotas()}> */}
        <button onClick={mostrarNotas}>Mostrar notas por consola</button>
      </ul>
    </>
  );
}

export default TodoApp;
