import React, { useState } from 'react';
import './App.css';

export default function App() {
  const GRID_SIZE = 8;
  const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
  const DEPOT = 0;

  const [target, setTarget] = useState(63);
  const [obstacles, setObstacles] = useState([]);
  const [path, setPath] = useState([]);
  const [drawMode, setDrawMode] = useState('obstacle');

  const handleCellClick = (index) => {
    if (index === DEPOT) return;
    setPath([]);

    if (drawMode === 'target') {
      if (!obstacles.includes(index)) {
        setTarget(index);
      }
    } else if (drawMode === 'obstacle') {
      if (index === target) return;
      if (obstacles.includes(index)) {
        setObstacles(obstacles.filter((obs) => obs !== index));
      } else {
        setObstacles([...obstacles, index]);
      }
    }
  };

  const calculateRoute = () => {
    let queue = [[DEPOT]];
    let visited = new Set([DEPOT]);
    let foundPath = [];

    while (queue.length > 0) {
      let currentPath = queue.shift();
      let node = currentPath[currentPath.length - 1];

      if (node === target) {
        foundPath = currentPath;
        break;
      }

      let neighbors = [];
      let row = Math.floor(node / GRID_SIZE);
      let col = node % GRID_SIZE;

      if (row > 0) neighbors.push(node - GRID_SIZE);
      if (row < GRID_SIZE - 1) neighbors.push(node + GRID_SIZE);
      if (col > 0) neighbors.push(node - 1);
      if (col < GRID_SIZE - 1) neighbors.push(node + 1);

      for (let n of neighbors) {
        if (!visited.has(n) && !obstacles.includes(n)) {
          visited.add(n);
          queue.push([...currentPath, n]);
        }
      }
    }

    if (foundPath.length > 0) {
      setPath(foundPath);
    } else {
      alert("No valid route exists! Target is blocked.");
      setPath([]);
    }
  };

  const resetGrid = () => {
    setObstacles([]);
    setPath([]);
    setTarget(63);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>EcoRoute Optimizer</h1>
        <p>SDG 11: Sustainable Cities & Emission Reduction Routing</p>
      </header>

      <div className="main-content">
        <div className="controls-panel">
          <h2>Route Controls</h2>
          
          <div className="toggle-group">
            <p>Clicking the grid will place:</p>
            <div className="radio-container">
              <button 
                className={drawMode === 'obstacle' ? 'active-btn obstacle-mode' : 'inactive-btn'}
                onClick={() => setDrawMode('obstacle')}
              >
                Traffic/Obstacle
              </button>
              <button 
                className={drawMode === 'target' ? 'active-btn target-mode' : 'inactive-btn'}
                onClick={() => setDrawMode('target')}
              >
                Destination
              </button>
            </div>
          </div>

          <div className="action-group">
            <button className="calculate-btn" onClick={calculateRoute}>
              Calculate Eco-Route
            </button>
            <button className="reset-btn" onClick={resetGrid}>
              Reset Map
            </button>
          </div>

          <div className="stats-panel">
            <h3>Trip Statistics</h3>
            <p><strong>Status:</strong> {path.length > 0 ? 'Route Optimized' : 'Awaiting Calculation'}</p>
            <p><strong>Fuel/Distance Units:</strong> {path.length > 0 ? path.length - 1 : 0}</p>
          </div>
        </div>

        <div className="grid-panel">
          <div className="grid">
            {Array.from({ length: TOTAL_CELLS }).map((_, index) => {
              let cellClass = "cell ";
              if (index === DEPOT) cellClass += "depot ";
              else if (index === target) cellClass += "target ";
              else if (obstacles.includes(index)) cellClass += "obstacle ";
              else if (path.includes(index)) cellClass += "path ";

              return (
                <div 
                  key={index} 
                  className={cellClass}
                  onClick={() => handleCellClick(index)}
                >
                  {index === DEPOT && "START"}
                  {index === target && "GOAL"}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}