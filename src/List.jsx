function List({productos}) {


  return (

    <ul>
      {productos.map((p) => (
        <li key={p.id}>
          {p.nombre} - ${p.precio}
        </li>
      ))}
    </ul>

  );

}

export default List;
