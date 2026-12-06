"use client";
import axios from "axios";
import { useState } from "react";
const TODOS_API = `${process.env.NEXT_PUBLIC_HTTP_SERVER}/api/lab6/todos`;
type Todo = { _id: string; title: string; completed: boolean };
export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("Learn Mongoose");
  const [selected, setSelected] = useState<Todo | null>(null);
  const findAll = async () => {
    const { data } = await axios.get(TODOS_API);
    setTodos(data);
  };
  const findCompleted = async () => {
    const { data } = await axios.get(`${TODOS_API}?completed=true`);
    setTodos(data);
  };
  const create = async () => {
    const { data } = await axios.post(TODOS_API, { title });
    setTodos([...todos, data]);
  };
  const findById = async (id: string) => {
    const { data } = await axios.get(`${TODOS_API}/${id}`);
    setSelected(data);
  };
  const toggle = async (todo: Todo) => {
    const { data } = await axios.put(`${TODOS_API}/${todo._id}`, {
      completed: !todo.completed,
    });
    setTodos(todos.map((t) => (t._id === todo._id ? data : t)));
  };
  const remove = async (id: string) => {
    await axios.delete(`${TODOS_API}/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
    if (selected?._id === id) setSelected(null);
  };
  return (
    <div id="wd-lab6-todos">
      <h3 className="mb-2 text-xl font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="mb-2 flex gap-2">
        <button type="button" onClick={() => void findAll()} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Find all</button>
        <button type="button" onClick={() => void findCompleted()} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">Find completed</button>
        <button type="button" onClick={() => void create()} className="rounded bg-green-600 px-3 py-1.5 text-sm text-white">Create</button>
      </div>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="mb-2 rounded border border-neutral-300 px-2 py-1"
      />
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b border-neutral-200 py-1">
            <input type="checkbox" checked={todo.completed} onChange={() => void toggle(todo)} />
            <span className={todo.completed ? "line-through" : ""}>{todo.title}</span>
            <button type="button" onClick={() => void findById(todo._id)} className="ms-auto rounded bg-neutral-200 px-2 py-0.5 text-xs">Find by id</button>
            <button type="button" onClick={() => void remove(todo._id)} className="rounded bg-red-600 px-2 py-0.5 text-xs text-white">Delete</button>
          </li>
        ))}
      </ul>
      {selected && (
        <pre className="mt-2 text-sm">{JSON.stringify(selected, null, 2)}</pre>
      )}
    </div>
  );
}
