import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";
export default function Lab6() {
  return (
    <div id="wd-lab6" className="p-4">
      <h2 className="mb-2 text-2xl font-bold">Lab 6</h2>
      <p className="mb-4">
        Programming MongoDB with Mongoose. These demos call the Express server,
        which reads and writes the kambaz database.
      </p>
      <Connection />
      <hr className="my-4" />
      <Todos />
      <hr className="my-4" />
      <Users />
    </div>
  );
}
