import React, { useState } from 'react';

function FunctionCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div className="counter-container">
      <h2>Functional Component</h2>
      <div className="counter-display">{count}</div>
      <div className="button-group">
        <button className="btn btn-increment" onClick={increment}>
          +
        </button>
        <button className="btn btn-decrement" onClick={decrement}>
          -
        </button>
      </div>
    </div>
  );
}

export default FunctionCounter;
