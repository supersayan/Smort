import { useState, useRef, useEffect } from 'react';
import { mergeSort } from './lib/sorting';
import { items as initialItems } from './data';
import ComparisonView from './components/ComparisonView';
import ResultsView from './components/ResultsView';
import './App.css';

function App() {
  const [currentPair, setCurrentPair] = useState(null);
  const [sortedItems, setSortedItems] = useState(null);
  const generatorRef = useRef(null);

  const startSorting = () => {
    setSortedItems(null);
    // Initialize generator
    generatorRef.current = mergeSort([...initialItems]);
    processNextStep();
  };

  const processNextStep = (choice = undefined) => {
    if (!generatorRef.current) return;

    const { value, done } = generatorRef.current.next(choice);

    if (done) {
      setSortedItems(value);
      setCurrentPair(null);
    } else {
      setCurrentPair(value);
    }
  };

  useEffect(() => {
    startSorting();
  }, []);

  const handleChoice = (choice) => {
    // choice is -1 (left better) or 1 (right better)
    processNextStep(choice);
  };

  return (
    <div className="app-container">
      {!sortedItems && currentPair ? (
        <ComparisonView pair={currentPair} onChoose={handleChoice} />
      ) : sortedItems ? (
        <ResultsView items={sortedItems} onRestart={startSorting} />
      ) : (
        <div className="loading">Loading...</div>
      )}
    </div>
  );
}

export default App;
