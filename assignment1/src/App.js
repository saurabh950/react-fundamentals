import React from 'react';
import './App.css';
import FunctionCounter from './FunctionCounter';
import ClassCounter from './ClassCounter';

function App() {
  return (
    <div className="App">
      <h1 className="main-heading">Assignment-2 Counter Application</h1>
      <div className="counters-wrapper">
        <FunctionCounter />
        <ClassCounter />
      </div>
    </div>
  );
}

export default App;
