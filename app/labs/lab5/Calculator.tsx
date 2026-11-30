"use client";
import { useState } from "react";
const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};
const input = "rounded border border-neutral-300 px-3 py-1.5";
export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const calculate = async (op = operation) => {
    setError("");
    setResult("");
    const response = await fetch(
      `/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`
    );
    const data = await response.json();
    if (!response.ok) {
      setError(data.error);
      return;
    }
    setResult(`${data.a} ${SYMBOLS[op]} ${data.b} = ${data.result}`);
  };
  return (
    <div id="wd-calculator" className="space-y-2 max-w-md">
      <h3 className="text-xl font-semibold">Calculator (Next.js Web API)</h3>
      <label className="block">
        A: <input className={input} type="number" placeholder="A" value={a}
          onChange={(e) => setA(e.target.value)} />
      </label>
      <label className="block">
        B: <input className={input} type="number" placeholder="B" value={b}
          onChange={(e) => setB(e.target.value)} />
      </label>
      <label className="block">
        Operation:{" "}
        <select className={input} value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </label>
      <button type="button" id="wd-calculate"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={() => calculate()}>
        Calculate
      </button>
      <input className={`${input} block w-full`} readOnly value={result} />
      {error && (
        <p className="rounded bg-red-100 px-3 py-2 text-red-800">{error}</p>
      )}
    </div>
  );
}
