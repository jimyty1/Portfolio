import { useEffect, useState } from 'react';
import './css/App.css';
import {Route, Routes} from "react-router-dom"
import { default as Menu } from './pages/Menu.js';
import { default as About } from './pages/About.js';
import { default as Contact } from './pages/Contact.js';
import { default as Projects } from './pages/Projects.js';
import { default as Calendar } from './pages/Calendar.js';

const GRID_COLORS = ['#7f7f7f', '#728da2', '#8f7ea8', '#788f78', '#aa7882', '#c18a61'];

function App() {
  const [coloredCells, setColoredCells] = useState({});
  const [fillColorIndex, setFillColorIndex] = useState(0);
  const fillColor = GRID_COLORS[fillColorIndex];

  function cycleFillColor() {
    setFillColorIndex((currentIndex) => (currentIndex + 1) % GRID_COLORS.length);
  }

  useEffect(() => {
    function updateGridSize() {
      const { innerWidth: width, innerHeight: height } = window;
      const targetCellSize = 72.5;
      const minCellSize = 36;
      const maxCellSize = 110;
      let bestScore = Infinity;
      let bestColumns = 1;
      let bestRows = 1;

      for (
        let columns = Math.max(1, Math.ceil(width / maxCellSize));
        columns <= Math.floor(width / minCellSize);
        columns += 1
      ) {
        const cellWidth = width / columns;
        const idealRows = height / cellWidth;
        const rowOptions = new Set([
          Math.floor(idealRows),
          Math.round(idealRows),
          Math.ceil(idealRows),
        ]);

        rowOptions.forEach((rows) => {
          if (rows < 1) return;

          const cellHeight = height / rows;
          if (cellHeight < minCellSize || cellHeight > maxCellSize) return;

          const averageCellSize = (cellWidth + cellHeight) / 2;
          const score =
            Math.abs(cellWidth - cellHeight) +
            Math.abs(averageCellSize - targetCellSize) * 0.35;

          if (score < bestScore) {
            bestScore = score;
            bestColumns = columns;
            bestRows = rows;
          }
        });
      }

      document.documentElement.style.setProperty(
        '--grid-cell-width',
        `${width / bestColumns}px`
      );
      document.documentElement.style.setProperty(
        '--grid-cell-height',
        `${height / bestRows}px`
      );
    }

    updateGridSize();
    window.addEventListener('resize', updateGridSize);
    return () => window.removeEventListener('resize', updateGridSize);
  }, []);

  function toggleGridCell(event) {
    const eyeButton = event.target.closest('.eye-position');
    if (eyeButton) {
      const whitePart = eyeButton.querySelector('.eye');
      if (whitePart && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        whitePart.getAnimations().forEach((animation) => animation.cancel());
        whitePart.animate(
          [
            { transform: 'scaleY(1)' },
            { transform: 'scaleY(0.18)', offset: 0.4 },
            { transform: 'scaleY(1.08)', offset: 0.72 },
            { transform: 'scaleY(1)' },
          ],
          { duration: 420, easing: 'ease-in-out' }
        );
      }

      return;
    }

    if (event.target.closest('a, button, input, select, textarea')) {
      return;
    }

    const styles = getComputedStyle(document.documentElement);
    const cellWidth = parseFloat(styles.getPropertyValue('--grid-cell-width'));
    const cellHeight = parseFloat(styles.getPropertyValue('--grid-cell-height'));
    if (!cellWidth || !cellHeight) return;

    const column = Math.floor(event.clientX / cellWidth);
    const row = Math.floor(event.clientY / cellHeight);
    const cell = `${row}:${column}`;

    setColoredCells((currentCells) => {
      const nextCells = { ...currentCells };
      if (cell in nextCells) {
        delete nextCells[cell];
      } else {
        nextCells[cell] = fillColor;
      }
      return nextCells;
    });
  }

  return (
    <>
      <div className="grid-color-overlay" aria-hidden="true">
        {Object.entries(coloredCells).map(([cell, color]) => {
          const [row, column] = cell.split(':').map(Number);
          return (
            <div
              className="grid-color-cell"
              key={cell}
              style={{
                left: `calc(${column} * var(--grid-cell-width))`,
                top: `calc(${row} * var(--grid-cell-height))`,
                '--cell-color': color,
              }}
            />
          );
        })}
      </div>
      <div className="app-content" onClick={toggleGridCell}>
        <Routes>
          <Route
            path="/"
            element={
              <Menu
                fillColor={fillColor}
                onCycleFillColor={cycleFillColor}
              />
            }
          />
          <Route path = "/contact" element = {<Contact />} />
          <Route path = "/calendar" element = {<Calendar />} />
        </Routes>
      </div>
    </>
  );
}
export default App;
