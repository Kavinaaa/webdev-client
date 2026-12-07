import {
  useModulesStore,
  type CourseModule,
} from "../../../store/modulesStore";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "../../client";
import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";
export default function Module({ module }: { module: CourseModule }) {
  const updateModule = useModulesStore((state) => state.updateModule);
  const { currentUser } = useAccountContext();
  const isFaculty =
    currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  return (
    <li className="wd-module mb-5 border border-neutral-300">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3">
        <span className="font-semibold">
          {module.editing && isFaculty ? (
            <input
              className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
              defaultValue={module.name}
              onChange={(e) =>
                updateModule({ ...module, name: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  client
                    .updateModule({ ...module, editing: false })
                    .then(updateModule);
                }
              }}
            />
          ) : (
            module.name
          )}
        </span>
        {isFaculty && <ModuleControlButtons moduleId={module._id} />}
      </div>
      {module.lessons && module.lessons.length > 0 && (
        <ul className="wd-lessons m-0 list-none p-0">
          {module.lessons.map((lesson) => (
            <Lesson key={lesson._id} title={lesson.name} />
          ))}
        </ul>
      )}
    </li>
  );
}
