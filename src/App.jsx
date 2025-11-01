import { useState } from 'react';
import './App.css';
import CountBox from './components/CountBox';
import counterStore from './stores/counterStore';

function App() {
  const { count, increase, increaseBy, decrease } = counterStore();
  return (
    <div>
      <h1>{count}</h1>
      <button onClick={increase}>increase</button>
      <button onClick={() => increaseBy(10)}>+10</button>
      <button onClick={decrease}>decrease</button>
      <CountBox />
    </div>
  );
}

export default App;
