import { useState } from "react";

function App(){
  const [count, setCount] = useState(0);
  const incrementCount = () => {
    setCount(count + 1);
  }
  const decrementCount = () => {
    setCount(count - 1);
  }
  const resetCount = () => {
    setCount(0);
  }

  return(
    <div className="contador-container">
    <h1>Contador de Cliques</h1>
    <p>Clicks: {count}</p>
    <button className="aumentar" onClick={incrementCount}>aumentar</button>
    <button className="diminuir" onClick={decrementCount}>diminuir</button>
    <button className="resetar" onClick={resetCount}>resetar</button>
    </div>
  );
}

export default App;