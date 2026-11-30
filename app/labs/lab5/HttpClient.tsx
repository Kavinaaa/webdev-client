"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
export default function HttpClient() {
  const [welcomeOnClick, setWelcomeOnClick] = useState("");
  const [welcomeOnLoad, setWelcomeOnLoad] = useState("");
  const fetchWelcomeOnClick = async () => {
    const message = await client.fetchWelcomeMessage();
    setWelcomeOnClick(message);
  };
  const fetchWelcomeOnLoad = async () => {
    const welcome = await client.fetchWelcomeMessage();
    setWelcomeOnLoad(welcome);
  };
  useEffect(() => {
    fetchWelcomeOnLoad();
  }, []);
  return (
    <div id="wd-http-client" className="space-y-2">
      <h3 className="text-xl font-semibold">HTTP Client</h3>
      <h4 className="font-semibold">Requesting on Click</h4>
      <button type="button" id="wd-fetch-welcome"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={fetchWelcomeOnClick}>
        Fetch Welcome
      </button>
      <p>Response from server: <b>{welcomeOnClick}</b></p>
      <h4 className="font-semibold">Requesting on Load</h4>
      <p>Response from server: <b>{welcomeOnLoad}</b></p>
    </div>
  );
}
