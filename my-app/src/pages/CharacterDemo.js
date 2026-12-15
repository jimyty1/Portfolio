import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import EyeButton from '../components/EyeButton';
import '../css/Page.css';
import '../css/CharacterDemo.css';

const SIZE = 128;
const CLASSES = '0123456789abcdefghijklmnopqrstuvwxyz'.split('');
let modelPromise;

async function loadModel() {
  if (!modelPromise) {
    modelPromise = (async () => {
      const ort = await import('onnxruntime-web/wasm');
      const publicBase = (process.env.PUBLIC_URL || '').replace(/\/$/, '');
      ort.env.wasm.numThreads = 1;
      ort.env.wasm.wasmPaths = `${publicBase}/onnx/`;
      const session = await ort.InferenceSession.create(
        `${publicBase}/models/nist-characters.onnx`,
        { executionProviders: ['wasm'] }
      );
      return { ort, session };
    })().catch((error) => {
      modelPromise = null;
      throw error;
    });
  }
  return modelPromise;
}

function topPredictions(logits) {
  const maximum = Math.max(...logits);
  const probabilities = logits.map((value) => Math.exp(value - maximum));
  const total = probabilities.reduce((sum, value) => sum + value, 0);
  return probabilities
    .map((value, index) => ({ label: CLASSES[index], probability: value / total }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, 5);
}

function CharacterDemo({ fillColor, onCycleFillColor }) {
  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const requestRef = useRef(0);
  const [hasDrawing, setHasDrawing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('Draw one digit or letter, then press Predict.');
  const [predictions, setPredictions] = useState([]);

  useEffect(() => {
    const context = canvasRef.current.getContext('2d', { willReadFrequently: true });
    context.fillStyle = '#fff';
    context.fillRect(0, 0, SIZE, SIZE);
  }, []);

  function pointFromEvent(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * SIZE / bounds.width,
      y: (event.clientY - bounds.top) * SIZE / bounds.height,
    };
  }

  function drawStart(event) {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawingRef.current = true;
    requestRef.current += 1;
    setPredictions([]);
    setHasDrawing(true);
    setMessage('Press Predict when you are ready.');

    const point = pointFromEvent(event);
    lastPointRef.current = point;
    const context = canvasRef.current.getContext('2d');
    context.fillStyle = '#111';
    context.beginPath();
    context.arc(point.x, point.y, 6, 0, Math.PI * 2);
    context.fill();
  }

  function drawMove(event) {
    if (!drawingRef.current) return;
    const point = pointFromEvent(event);
    const context = canvasRef.current.getContext('2d');
    context.strokeStyle = '#111';
    context.lineWidth = 12;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPointRef.current = point;
  }

  function drawEnd() {
    drawingRef.current = false;
    lastPointRef.current = null;
  }

  function clearCanvas() {
    requestRef.current += 1;
    const context = canvasRef.current.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, SIZE, SIZE);
    setHasDrawing(false);
    setPredictions([]);
    setMessage('Draw one digit or letter, then press Predict.');
  }

  async function predict() {
    if (!hasDrawing || busy) return;
    const request = ++requestRef.current;
    setBusy(true);
    setMessage('Loading the model and making a prediction…');

    try {
      const context = canvasRef.current.getContext('2d', { willReadFrequently: true });
      const image = context.getImageData(0, 0, SIZE, SIZE).data;
      const pixels = new Float32Array(SIZE * SIZE);
      for (let index = 0; index < pixels.length; index += 1) {
        pixels[index] = image[index * 4] / 127.5 - 1;
      }

      const { ort, session } = await loadModel();
      const input = new ort.Tensor('float32', pixels, [1, 1, SIZE, SIZE]);
      const output = await session.run({ pixels: input });
      if (request !== requestRef.current) return;

      setPredictions(topPredictions(Array.from(output.logits.data)));
      setMessage('Model prediction complete.');
    } catch (error) {
      console.error('Character recognition failed:', error);
      if (request === requestRef.current) {
        setMessage('The model could not load. Please try again.');
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="content-page demo-page">
      <EyeButton fillColor={fillColor} onCycleFillColor={onCycleFillColor} className="page-eye" />
      <nav className="page-nav" aria-label="Page navigation">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
      </nav>

      <div className="page-heading">
        <p className="eyebrow">Interactive project</p>
        <h1>Draw a character<span className="heading-dot">.</span></h1>
        <p className="page-lead">Try my 36-class handwritten character model. It recognises digits 0–9 and letters a–z, directly in your browser.</p>
      </div>

      <div className="demo-layout">
        <div className="demo-input">
          <label className="demo-label" htmlFor="character-canvas">Draw here</label>
          <canvas
            id="character-canvas"
            ref={canvasRef}
            width={SIZE}
            height={SIZE}
            aria-label="Drawing area for one digit or letter"
            onPointerDown={drawStart}
            onPointerMove={drawMove}
            onPointerUp={drawEnd}
            onPointerCancel={drawEnd}
          />
          <div className="demo-controls">
            <button type="button" onClick={predict} disabled={!hasDrawing || busy}>
              {busy ? 'Working…' : 'Predict'}
            </button>
            <button type="button" onClick={clearCanvas} className="demo-clear">Clear</button>
          </div>
        </div>

        <section className="demo-output" aria-label="Prediction results">
          <h2>What the model sees</h2>
          <p className="demo-message" role="status">{message}</p>
          {predictions.length > 0 && (
            <ol className="demo-predictions">
              {predictions.map(({ label, probability }) => (
                <li key={label}>
                  <span className="demo-result-label">{label}</span>
                  <span className="demo-result-bar" aria-hidden="true"><span style={{ width: `${probability * 100}%` }} /></span>
                  <span>{Math.round(probability * 100)}%</span>
                </li>
              ))}
            </ol>
          )}
          <p className="demo-note">The model runs on your device. Drawings are not uploaded.</p>
          <a href="https://github.com/jimyty1/NIST-Model" target="_blank" rel="noopener noreferrer">View the original project <span aria-hidden="true">↗</span></a>
        </section>
      </div>
    </main>
  );
}

export default CharacterDemo;
