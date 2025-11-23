import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import List from './List';
import Button from './Button';

function App() {

  const [show, setShow] = useState(false)

  // Función para alternar el valor
  const toggleShow = function() { 
    setShow(!show);
  };

  /*
      // OPCIÓN 1: Con función separada
      const toggleShow = function() { 
          setShow(!show);
      };
      <button onClick={toggleShow}>Toggle</button>

      // OPCIÓN 2: Directamente en el onClick
      <button onClick={() => setShow(!show)}>Toggle</button>
  */

  const productos = [
    { id: 1, nombre: 'Laptop', precio: 1200 },
    { id: 2, nombre: 'Mouse', precio: 25 },
    { id: 3, nombre: 'Teclado', precio: 45 },
  ];

  return (

      <div style={{ padding: "20px", fontFamily: "sans-serif" }}>

        <h1>Listado de productos</h1>

        {/* Formas de renderizar condicionalmente:

          1. if-else (no recomendado en JSX)
          2. Operador ternario
          3. Operador lógico AND (&&)

          1. if-else (no recomendado en JSX)
          if (show) {
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          } else {
            null
          }
          
          2. Operador ternario
          {show ? (
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          ) : null}

          3. Operador lógico AND (&&)
          {show && (
            <ul>
              {productos.map((p) => (
                <li key={p.id}>
                  {p.nombre} - ${p.precio}
                </li>
              ))}
            </ul>
          )}
        
        */}

        {/*Renderización: Es el proceso de mostrar elementos en pantalla.*/}
        {/* Renderizado condicional, usando Operador lógico AND (&&)*/}

        {/* Le pasamos al Button la función como prop */}
        <Button 
          onClick={toggleShow} 
          text={show ? "Ocultar productos" : "Mostrar productos"} 
        />
        
        {/* 👇 Renderizado condicional del componente hijo 
            App(PADRE) --> List(HIJO)
        */}
        { show && <List productos={productos} /> }
        
      </div> 
      
  );
}

export default App
