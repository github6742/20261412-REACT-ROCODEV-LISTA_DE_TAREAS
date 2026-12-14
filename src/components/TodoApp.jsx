function TodoApp({ notasApp, tituloApp, subtituloApp }) {
  //console.log(props.notas);
  //const nombreH2 = "Soy el app";
  //eturn <h2>{nombreH2}</h2>;
  //const { notas } = props;
  console.log(tituloApp);
  console.log(subtituloApp);
  return (
    <>
      <h1>App de notas</h1>
      <ul>
        <li>{notasApp[0].text}</li>
        <li>{notasApp[1].text}</li>
      </ul>
    </>
  );
}

export default TodoApp;
