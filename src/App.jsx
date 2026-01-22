import './App.css';
import { useRef, useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const workerRef = useRef(null);

  const handleInputChange = (e) => {
    setInput(e.target.value);
  };

  const handleCalculate = () => {
    setResult('Calculating...');

    if (workerRef.current) {
      workerRef.current.terminate();
      workerRef.current = null;
    }

    const worker = new window.Worker('/worker.js');
    workerRef.current = worker;
    worker.onmessage = (e) => {
      setResult(`Result: ${e.data}`);
      workerRef.current = null;
    };
    worker.postMessage({ data: input });
  };

  return (
    <div className="app">
      <h1>Fibonacci 🌀</h1>
      <input
        type="number"
        placeholder="Insert a number"
        value={input}
        onChange={handleInputChange}
      />
      <button onClick={handleCalculate}>Calculate</button>
      <div className="result" data-testid="result">{result}</div>
    </div>
  );
}

export default App;
