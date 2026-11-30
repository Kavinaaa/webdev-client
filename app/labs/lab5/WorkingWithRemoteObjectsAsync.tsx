"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
type Assignment = {
  id?: number;
  title?: string;
  description?: string;
  due?: string;
  completed?: boolean;
  score?: number;
};
const input = "block w-full max-w-md rounded border border-neutral-300 px-3 py-1.5 mb-2";
export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<Assignment>({});
  const fetchAssignment = async () => {
    setAssignment(await client.fetchAssignment());
  };
  const updateTitle = async () => {
    setAssignment(await client.updateTitle(assignment.title ?? ""));
  };
  useEffect(() => {
    fetchAssignment();
  }, []);
  return (
    <div id="wd-asynchronous-objects" className="space-y-2">
      <h3 className="text-xl font-semibold">Working with Objects Asynchronously</h3>
      <h4 className="font-semibold">Assignment</h4>
      <input className={input} value={assignment.title ?? ""}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      <textarea className={input} value={assignment.description ?? ""}
        onChange={(e) => setAssignment({ ...assignment, description: e.target.value })} />
      <input className={input} type="date" value={assignment.due ?? ""}
        onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
      <label className="block mb-2">
        <input type="checkbox" className="mr-2" checked={assignment.completed ?? false}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
        Completed
      </label>
      <button type="button" id="wd-update-assignment-title-async"
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
        onClick={updateTitle}>
        Update Title
      </button>
      <pre className="rounded bg-neutral-100 p-2 text-sm">
        {JSON.stringify(assignment, null, 2)}
      </pre>
    </div>
  );
}
