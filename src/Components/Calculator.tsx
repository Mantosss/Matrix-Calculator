import React, { useState } from "react";

type Matrix = number[][];

const generateSumMatrix = (rows: number, cols: number): Matrix =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => i + j)
  );

const generateMulMatrix = (rows: number, cols: number): Matrix =>
  Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => i * j)
  );

const addMatrices = (A: Matrix, B: Matrix): Matrix =>
  A.map((row, i) => row.map((val, j) => val + B[i][j]));

const MatrixView = ({ title, matrix }: { title: string; matrix: Matrix }) => (
  <div className="p-4 border rounded-xl">
    <h3 className="font-semibold mb-2">{title}</h3>
    {matrix.map((row, i) => (
      <div key={i} className="flex">
        {row.map((cell, j) => (
          <div
            key={j}
            className="w-12 h-10 border flex items-center justify-center"
          >
            {cell}
          </div>
        ))}
      </div>
    ))}
  </div>
);

const Calculator: React.FC = () => {
  const [rows, setRows] = useState(0);
  const [cols, setCols] = useState(0);
  const [sumMatrix, setSumMatrix] = useState<Matrix>([]);
  const [mulMatrix, setMulMatrix] = useState<Matrix>([]);
  const [result, setResult] = useState<Matrix>([]);

  const handleGenerate = () => {
    const A = generateSumMatrix(rows, cols);
    const B = generateMulMatrix(rows, cols);
    setSumMatrix(A);
    setMulMatrix(B);
    setResult([]);
  };

  const handleAdd = () => {
    if (sumMatrix.length === 0 || mulMatrix.length === 0) return;
    setResult(addMatrices(sumMatrix, mulMatrix));
  };

  return (
    <div className="flex item-center bg-black flex flex-col items-center">
      <div className="min-h-screen bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-6 flex items-center">
          Matrix Calculator
        </h1>

        <div className="flex gap-4 mb-6 ">
          <div>
            <label className="block text-sm ">Row</label>
            <input
              type="number"
              value={rows}
              min={1}
              onChange={(e) => setRows(+e.target.value)}
              className="w-20 p-1 text-black rounded-3xl"
            />
          </div>
          <div>
            <label className="block text-sm ">Column</label>
            <input
              type="number"
              value={cols}
              min={1}
              onChange={(e) => setCols(+e.target.value)}
              className="w-20 p-1 text-black rounded-3xl"
            />
          </div>
          <button
            onClick={handleGenerate}
            className="self-end px-4 py-1 bg-white text-red-600 rounded-3xl "
          >
            Generate
          </button>
        </div>

        <div className="flex items-center gap-6">
          {sumMatrix.length > 0 && (
            <>
              <MatrixView title="" matrix={sumMatrix} />
              {/* <span className="text-3xl">+</span> */}
              <MatrixView title="" matrix={mulMatrix} />
            </>
          )}

          <button
            onClick={handleAdd}
            disabled={sumMatrix.length === 0}
            className="px-4 py-2 bg-white text-red-600 rounded-3xl disabled:opacity-50"
          >
            Add matrix
          </button>

          {result.length !== 0 && (
            <MatrixView title="After adding" matrix={result} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Calculator;
