import { useState } from "react";

const Counter2 = () => {

  const [state, setState] = useState(0);

  const decrement = () => {
    if (state < -4) alert("Stop");
    else setState(state - 1);  
  }
  const increment = () => {
    if (state > 4) alert("Stop");
    else setState(state + 1);
  }


  return (
    <div>
      <button onClick={decrement}>-</button>
      <span>{state}</span>
      <button onClick={increment}>+</button>
    </div>
  )
}

export default Counter2;