"use client";
import { useState } from "react";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const btn = "inline-block rounded bg-blue-600 px-3 py-1.5 text-sm text-white mr-2 mb-2";
const input = "rounded border border-neutral-300 px-3 py-1.5 mr-2 mb-2";
export default function WorkingWithRemoteArrays() {
  const API = `${HTTP_SERVER}/lab5/todos`;
  const [todo, setTodo] = useState({
    id: "1",
    title: "NodeJS Assignment",
    description: "Create a NodeJS server with ExpressJS",
    completed: false,
  });
  return (
    <div id="wd-working-with-arrays" className="space-y-3">
      <h3 className="text-xl font-semibold">Working with Arrays</h3>
      <h4 className="font-semibold">Retrieving Arrays</h4>
      <a id="wd-retrieve-todos" className={btn} href={API}>Get Todos</a>
      <h4 className="font-semibold">Retrieving an Item from an Array by ID</h4>
      <div>
        <a id="wd-retrieve-todo-by-id" className={btn} href={`${API}/${todo.id}`}>
          Get Todo by ID
        </a>
        <input id="wd-todo-id" className={input} value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
      </div>
      <h4 className="font-semibold">Filtering Array Items</h4>
      <a id="wd-retrieve-completed-todos" className={btn} href={`${API}?completed=true`}>
        Get Completed Todos
      </a>
      <h4 className="font-semibold">Creating new Items in an Array</h4>
      <a id="wd-create-todo" className={btn} href={`${API}/create`}>Create Todo</a>
      <h4 className="font-semibold">Removing from an Array</h4>
      <a id="wd-remove-todo" className={btn} href={`${API}/${todo.id}/delete`}>
        Remove Todo with ID = {todo.id}
      </a>
      <h4 className="font-semibold">Updating an Item in an Array</h4>
      <div>
        <a id="wd-update-todo-title" className={btn}
          href={`${API}/${todo.id}/title/${todo.title}`}>
          Update Todo
        </a>
        <input className={input} value={todo.id}
          onChange={(e) => setTodo({ ...todo, id: e.target.value })} />
        <input className={input} value={todo.title}
          onChange={(e) => setTodo({ ...todo, title: e.target.value })} />
      </div>
      <div>
        <a id="wd-update-todo-completed" className={btn}
          href={`${API}/${todo.id}/completed/${todo.completed}`}>
          Complete Todo ID = {todo.id}
        </a>
        <input type="checkbox" checked={todo.completed}
          onChange={(e) => setTodo({ ...todo, completed: e.target.checked })} />
      </div>
      <div>
        <a id="wd-update-todo-description" className={btn}
          href={`${API}/${todo.id}/description/${todo.description}`}>
          Describe Todo ID = {todo.id}
        </a>
        <input className={input} value={todo.description}
          onChange={(e) => setTodo({ ...todo, description: e.target.value })} />
      </div>
    </div>
  );
}
