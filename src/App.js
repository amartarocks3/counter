import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count != 0) {
      setCount(count - 1);
    }
  };
  return (
    <div className="App">
      <div className='counter-inner'>
        <h2>Assignment-2 Counter Application</h2>
        <h3 className='counter-display'>{count}</h3>
        <div className='counter-buttons'>
          <button onClick={() => { increment() }}>+</button>
          <button onClick={() => { decrement() }}>-</button>
        </div>
      </div>
    </div>
  );
}

export default App;
