# Portfolio app

This is the React application for Juan Ignacio Montero Donoso's portfolio.

Run `npm install`, then `npm start` for local development. Use `npm run build` to create a production build.

## Handwritten character demo

Open `/projects/character-recognition` to draw a digit or lowercase letter. The 36-class model runs in the browser with ONNX Runtime Web. Its code and weights come from [NIST-Model](https://github.com/jimyty1/NIST-Model), which is MIT licensed. The demo loads the runtime and model only when someone presses **Predict**; drawings stay on the device.

The checked-in ONNX model can be regenerated from the original PyTorch checkpoint:

```sh
python -m pip install torch onnx
python scripts/export_nist_model.py /path/to/NIST-Model/best_model.pth
```

The ONNX Runtime files in `public/onnx/` come from the installed `onnxruntime-web` package. If that dependency changes, copy its matching `dist/ort-wasm-simd-threaded.mjs` and `dist/ort-wasm-simd-threaded.wasm` files into `public/onnx/`.
