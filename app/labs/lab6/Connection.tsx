"use client";
import axios from "axios";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
export default function Connection() {
  const [status, setStatus] = useState<unknown>(null);
  const readStatus = async () => {
    try {
      const { data } = await axios.get(`${HTTP_SERVER}/api/lab6/connection`);
      setStatus(data);
    } catch {
      setStatus({ mongo: false, note: "Could not reach the Express server." });
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3 className="mb-2 text-xl font-semibold">MongoDB connection</h3>
      <p className="mb-2">
        The Express server reads DATABASE_CONNECTION_STRING. This demo checks
        the server&apos;s database connection status.
      </p>
      <button
        type="button"
        onClick={() => void readStatus()}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
      >
        Read connection status
      </button>
      {status !== null && (
        <pre className="mt-2 text-sm">{JSON.stringify(status, null, 2)}</pre>
      )}
    </div>
  );
}
