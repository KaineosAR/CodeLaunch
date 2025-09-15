import { useState } from "react";
import "./App.css";

function PedidoList() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddItem = () => {
    if (inputValue.trim() !== "") {
      // Añade el nuevo ítem a la lista existente
      setItems([...items, inputValue]);
      // Limpia el input
      setInputValue("");
    }
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleKeyPress = (event) => {
    // Permite agregar con la tecla "Enter"
    if (event.key === "Enter") {
      handleAddItem();
    }
  };

  return (
    <div className="pedido-container">
      <h3>¿Qué producto Kaineos te gustaría?</h3>
      <div className="pedido-input-group">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="Ej: 1x Línea Biomas, 2x Catálogo Colores..."
        />
        <button onClick={handleAddItem}>Agregar al pedido</button>
      </div>
      <h4>Tu lista de pedido:</h4>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return (
    <>
      <header>
        <nav>
          <a href="#inicio">
            <div id="logo-kaineos"></div>
          </a>
          <h1>Kaineos</h1>
          <ul className="nav-links">
            <li>
              <a href="#inicio">Inicio</a>
            </li>
            <li>
              <a href="#pedido">Pedido</a>
            </li>
            <li>
              <a href="#contact">Contacto</a>
            </li>
          </ul>
        </nav>
      </header>
      <section id="inicio">
        <p>
          Se estima que apenas un 10% del plastico producido a nivel global es
          reciclado por año.
          <br />
          No pretendamos que las cosas cambien si siempre hacemos lo mismo.
          <br />
          Formá parte del cambio y juntos, ¡reciclemos con Grandeza!
        </p>
        <a href="https://ig.me/m/kaineos.ar" target="_blank" id="buy-button">
          Comprar ahora
        </a>
      </section>
      <section id="pedido">
        <h2>Arma tu pedido</h2>
        <PedidoList />
      </section>
      <section id="contact">
        <h2>Contáctanos</h2>
        <form name="contact">
          <input type="text" name="name" placeholder="Nombre" />
          <input type="email" name="email" placeholder="Email" />
          <textarea name="message" placeholder="Mensaje"></textarea>
          <input type="submit" value="Enviar" />
        </form>
      </section>
    </>
  );
}

export default App;
