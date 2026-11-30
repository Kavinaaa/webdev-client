"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const btn = "inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2 mb-2";
const input = "rounded border border-neutral-300 px-3 py-1.5 mr-2 mb-2";
export default function WorkingWithRemoteObjects() {
  const [assignment, setAssignment] = useState({
    id: 1,
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    due: "2021-10-10",
    completed: false,
    score: 0,
  });
  const [mod, setMod] = useState({
    id: "M101",
    name: "Introduction to Node.js",
    description: "Learn Express HTTP routes",
    course: "CS4550",
  });
  const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
  const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;
  return (
    <div id="wd-working-with-objects" className="space-y-3">
      <h3 className="text-xl font-semibold">Working With Objects</h3>
      <h4 className="font-semibold">Retrieving Objects</h4>
      <a id="wd-retrieve-assignments" className={btn} href={ASSIGNMENT_API_URL}>
        Get Assignment
      </a>
      <h4 className="font-semibold">Retrieving Properties</h4>
      <a id="wd-retrieve-assignment-title" className={btn} href={`${ASSIGNMENT_API_URL}/title`}>
        Get Title
      </a>
      <h4 className="font-semibold">Modifying Properties</h4>
      <div>
        <a id="wd-update-assignment-title" className={btn}
          href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
          Update Title
        </a>
        <input id="wd-assignment-title" className={input} value={assignment.title}
          onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
      </div>
      <div>
        <a id="wd-update-assignment-score" className={btn}
          href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
          Update Score
        </a>
        <input id="wd-assignment-score" className={input} type="number" value={assignment.score}
          onChange={(e) => setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })} />
      </div>
      <div>
        <a id="wd-update-assignment-completed" className={btn}
          href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>
          Update Completed
        </a>
        <input id="wd-assignment-completed" type="checkbox" checked={assignment.completed}
          onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
      </div>
      <h4 className="font-semibold">Module (On Your Own)</h4>
      <div>
        <a id="wd-retrieve-module" className={btn} href={MODULE_API_URL}>Get Module</a>
        <a id="wd-retrieve-module-name" className={btn} href={`${MODULE_API_URL}/name`}>Get Module Name</a>
      </div>
      <div>
        <a id="wd-update-module-name" className={btn}
          href={`${MODULE_API_URL}/name/${mod.name}`}>
          Update Module Name
        </a>
        <input id="wd-module-name" className={input} value={mod.name}
          onChange={(e) => setMod({ ...mod, name: e.target.value })} />
      </div>
      <div>
        <a id="wd-update-module-description" className={btn}
          href={`${MODULE_API_URL}/description/${mod.description}`}>
          Update Module Description
        </a>
        <input id="wd-module-description" className={input} value={mod.description}
          onChange={(e) => setMod({ ...mod, description: e.target.value })} />
      </div>
    </div>
  );
}
