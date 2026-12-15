import { lazy, Suspense, useEffect, useState } from 'react';
import './css/App.css';
import {Route, Routes} from "react-router-dom"
import { default as Menu } from './pages/Menu.js';
import { default as About } from './pages/About.js';
import { default as Contact } from './pages/Contact.js';
import { default as Projects } from './pages/Projects.js';
import { default as Calendar } from './pages/Calendar.js';

const CharacterDemo = lazy(() => import('./pages/CharacterDemo.js'));

const GRID_COLORS = ['#7f7f7f', '#728da2', '#8f7ea8', '#788f78', '#aa7882', '#c18a61'];

function App() {
  const [coloredCells, setColoredCells] = useState({});
  const [fillColorIndex, setFillColorIndex] = useState(() => Math.floor(Math.random() * GRID_COLORS.length));
  const fillColor = GRID_COLORS[fillColorIndex];

  function cycleFillColor() {
    setFillColorIndex((currentIndex) => (currentIndex + 1) % GRID_COLORS.length);
  }

  useEffect(() => {
    const favicon = document.querySelector('link[rel="icon"]');
    if (!favicon) return;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="36" fill="${fillColor}"/><ellipse cx="36" cy="36" rx="27" ry="18" fill="#e5e1e1"/><circle cx="36" cy="27" r="8" fill="#141010"/><ellipse cx="39" cy="30" rx="3" ry="4" transform="rotate(45 39 30)" fill="#e5e1e1"/></svg>`;
    favicon.href = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  }, [fillColor]);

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

        for (const rows of rowOptions) {
          if (rows < 1) continue;

          const cellHeight = height / rows;
          if (cellHeight < minCellSize || cellHeight > maxCellSize) continue;

          const averageCellSize = (cellWidth + cellHeight) / 2;
          const score =
            Math.abs(cellWidth - cellHeight) +
            Math.abs(averageCellSize - targetCellSize) * 0.35;

          if (score < bestScore) {
            bestScore = score;
            bestColumns = columns;
            bestRows = rows;
          }
        }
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
    if (event.target.closest('.eye-position')) return;

    if (event.target.closest('a, button, canvas, input, select, textarea')) {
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
          <Route path="/contact" element={<Contact fillColor={fillColor} onCycleFillColor={cycleFillColor} />} />
          <Route path="/about" element={<About fillColor={fillColor} onCycleFillColor={cycleFillColor} />} />
          <Route path="/projects" element={<Projects fillColor={fillColor} onCycleFillColor={cycleFillColor} />} />
          <Route
            path="/projects/character-recognition"
            element={
              <Suspense fallback={<main className="content-page">Loading demo…</main>}>
                <CharacterDemo fillColor={fillColor} onCycleFillColor={cycleFillColor} />
              </Suspense>
            }
          />
          <Route path = "/calendar" element = {<Calendar />} />
        </Routes>
      </div>
    </>
  );
}
export default App;
