"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const btn =
  "inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2 mb-2";
const input = "rounded border border-neutral-300 px-3 py-1.5 mr-2 mb-2";
export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  const url = (op: string) =>
    `${HTTP_SERVER}/lab5/calculator?operation=${op}&a=${a}&b=${b}`;
  return (
    <div id="wd-query-parameters">
      <h3 className="text-xl font-semibold">Query Parameters</h3>
      <input
        className={input}
        type="number"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        className={input}
        type="number"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <div>
        <a className={btn} id="wd-query-parameter-add" href={url("add")}>
          Add {a} + {b}
        </a>
        <a
          className={btn}
          id="wd-query-parameter-subtract"
          href={url("subtract")}
        >
          Subtract {a} - {b}
        </a>
        <a
          className={btn}
          id="wd-query-parameter-multiply"
          href={url("multiply")}
        >
          Multiply {a} × {b}
        </a>
        <a className={btn} id="wd-query-parameter-divide" href={url("divide")}>
          Divide {a} ÷ {b}
        </a>
      </div>
    </div>
  );
}
