"use client";
import { useEffect, useState } from "react";
import * as client from "../../(kambaz)/account/client";
type User = { _id: string; firstName: string; lastName: string; role: string; email?: string };
export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  const [editing, setEditing] = useState<User | null>(null);
  const fetchUsers = async () => {
    setUsers(await client.findAllUsers());
  };
  useEffect(() => {
    client.findAllUsers().then((data) => setUsers(data));
  }, []);
  const filterByRole = async (next: string) => {
    setRole(next);
    if (next) setUsers(await client.findUsersByRole(next));
    else await fetchUsers();
  };
  const filterByName = async (next: string) => {
    setName(next);
    if (next) setUsers(await client.findUsersByPartialName(next));
    else await fetchUsers();
  };
  const createUser = async () => {
    const user = await client.createUser({
      firstName: "New",
      lastName: `User ${users.length + 1}`,
      username: `newuser${Date.now()}`,
      password: "password123",
      role: "STUDENT",
    });
    setUsers([...users, user]);
  };
  const saveUser = async () => {
    if (!editing) return;
    await client.updateUser(editing);
    setEditing(null);
    await fetchUsers();
  };
  const removeUser = async () => {
    if (!editing) return;
    await client.deleteUser(editing._id);
    setEditing(null);
    await fetchUsers();
  };
  return (
    <div id="wd-lab6-users">
      <h3 className="mb-2 text-xl font-semibold">Users</h3>
      <div className="mb-2 flex gap-2">
        <button type="button" onClick={() => void createUser()} className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">+ Users</button>
        <input value={name} onChange={(e) => void filterByName(e.target.value)} placeholder="Search people" className="rounded border border-neutral-300 px-2 py-1" />
        <select value={role} onChange={(e) => void filterByRole(e.target.value)} className="rounded border border-neutral-300 px-2 py-1">
          <option value="">All Roles</option>
          <option value="STUDENT">Students</option>
          <option value="TA">Assistants</option>
          <option value="FACULTY">Faculty</option>
          <option value="ADMIN">Administrators</option>
        </select>
      </div>
      {editing && (
        <div className="mb-2 flex flex-wrap items-center gap-2 rounded border border-neutral-300 p-2">
          <input value={editing.firstName} onChange={(e) => setEditing({ ...editing, firstName: e.target.value })} className="rounded border border-neutral-300 px-2 py-1" />
          <input value={editing.lastName} onChange={(e) => setEditing({ ...editing, lastName: e.target.value })} className="rounded border border-neutral-300 px-2 py-1" />
          <button type="button" onClick={() => void saveUser()} className="rounded bg-green-600 px-3 py-1 text-sm text-white">Save</button>
          <button type="button" onClick={() => void removeUser()} className="rounded bg-red-600 px-3 py-1 text-sm text-white">Delete</button>
          <button type="button" onClick={() => setEditing(null)} className="rounded bg-neutral-200 px-3 py-1 text-sm">Cancel</button>
        </div>
      )}
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Name</th>
            <th className="p-2">Role</th>
            <th className="p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id} className="odd:bg-neutral-50">
              <td className="p-2">
                <button type="button" onClick={() => setEditing(u)} className="text-blue-600 underline">
                  {u.firstName} {u.lastName}
                </button>
              </td>
              <td className="p-2">{u.role}</td>
              <td className="p-2">{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
