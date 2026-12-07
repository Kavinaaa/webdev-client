"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaCheckCircle, FaBan, FaRocket } from "react-icons/fa";
import { IoEllipsisVertical } from "react-icons/io5";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "./client";
import { quizPoints, type Quiz } from "./client";

const startOf = (d: string) => new Date(`${d}T00:00`);
const endOf = (d: string) => new Date(`${d}T23:59`);
const formatDate = (d?: string) =>
  d
    ? startOf(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "No date";

const availability = (quiz: Quiz) => {
  const now = new Date();
  if (quiz.availableDate && now < startOf(quiz.availableDate))
    return `Not available until ${formatDate(quiz.availableDate)}`;
  if (quiz.untilDate && now > endOf(quiz.untilDate)) return "Closed";
  return "Available";
};

export default function Quizzes() {
  const { cid } = useParams<{ cid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"none" | "name" | "due" | "available">("none");
  const [scores, setScores] = useState<Record<string, number>>({});

  useEffect(() => {
    client.findQuizzesForCourse(cid).then(setQuizzes);
  }, [cid]);

  useEffect(() => {
    if (currentUser && !isFaculty) client.findMyCourseScores(cid).then(setScores);
  }, [cid, currentUser, isFaculty]);

  const addQuiz = async () => {
    const quiz = await client.createQuizForCourse(cid);
    router.push(`/courses/${cid}/quizzes/${quiz._id}`);
  };

  const togglePublish = async (quiz: Quiz) => {
    const saved = await client.updateQuiz({ _id: quiz._id, published: !quiz.published });
    setQuizzes(quizzes.map((q) => (q._id === quiz._id ? saved : q)));
    setOpenMenu(null);
  };

  const removeQuiz = async (quizId: string) => {
    if (!window.confirm("Delete this quiz?")) return;
    await client.deleteQuiz(quizId);
    setQuizzes(quizzes.filter((q) => q._id !== quizId));
    setOpenMenu(null);
  };

  const sortedQuizzes = [...quizzes].sort((a, b) => {
    if (sortBy === "name") return a.title.localeCompare(b.title);
    if (sortBy === "due") return (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999");
    if (sortBy === "available")
      return (a.availableDate ?? "9999").localeCompare(b.availableDate ?? "9999");
    return 0;
  });

  const menuItem = "block w-full px-3 py-1.5 text-left text-sm hover:bg-neutral-100";

  return (
    <div id="wd-quizzes" className="p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Quizzes</h2>
        {isFaculty && (
          <button
            type="button"
            id="wd-add-quiz"
            onClick={() => void addQuiz()}
            className="rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus className="me-1 inline" /> Quiz
          </button>
        )}
      </div>

      {quizzes.length === 0 && (
        <p id="wd-quizzes-empty" className="text-neutral-600">
          No quizzes yet.{isFaculty && " Click + Quiz to create one."}
        </p>
      )}

      <ul id="wd-quiz-list" className="divide-y divide-neutral-200 rounded border border-neutral-300">
        {sortedQuizzes.map((quiz) => (
          <li key={quiz._id} className="relative flex items-center gap-3 p-3">
            <FaRocket className={quiz.published ? "text-green-600" : "text-neutral-400"} />
            <div className="flex-1">
              <Link
                href={`/courses/${cid}/quizzes/${quiz._id}`}
                className="font-semibold text-neutral-900 hover:underline"
              >
                {quiz.title}
              </Link>
              <div className="text-sm text-neutral-600">
                <b>{availability(quiz)}</b> | <b>Due</b> {formatDate(quiz.dueDate)} |{" "}
                {quizPoints(quiz)} pts | {quiz.questions.length} Questions
                {scores[quiz._id] !== undefined && (
                  <> | <b>Score:</b> {scores[quiz._id]} / {quizPoints(quiz)}</>
                )}
              </div>
            </div>
            {isFaculty && (
              <>
                <button
                  type="button"
                  onClick={() => void togglePublish(quiz)}
                  title={quiz.published ? "Unpublish" : "Publish"}
                >
                  {quiz.published ? (
                    <FaCheckCircle className="text-xl text-green-600" />
                  ) : (
                    <FaBan className="text-xl text-neutral-500" />
                  )}
                </button>
                <button
                  type="button"
                  className="wd-quiz-menu-button"
                  onClick={() => setOpenMenu(openMenu === quiz._id ? null : quiz._id)}
                  title="Options"
                >
                  <IoEllipsisVertical className="text-xl" />
                </button>
              </>
            )}
            {openMenu === quiz._id && (
              <div className="absolute right-2 top-full z-10 w-48 rounded border border-neutral-300 bg-white py-1 shadow">
                <button
                  type="button"
                  className={menuItem}
                  onClick={() => router.push(`/courses/${cid}/quizzes/${quiz._id}`)}
                >
                  Edit
                </button>
                <button type="button" className={menuItem} onClick={() => void removeQuiz(quiz._id)}>
                  Delete
                </button>
                <button type="button" className={menuItem} onClick={() => void togglePublish(quiz)}>
                  {quiz.published ? "Unpublish" : "Publish"}
                </button>
                <hr className="my-1" />
                <div className="px-3 py-1 text-xs font-semibold text-neutral-500">Sort by</div>
                <button
                  type="button"
                  className={menuItem}
                  onClick={() => { setSortBy("name"); setOpenMenu(null); }}
                >
                  Name
                </button>
                <button
                  type="button"
                  className={menuItem}
                  onClick={() => { setSortBy("due"); setOpenMenu(null); }}
                >
                  Due date
                </button>
                <button
                  type="button"
                  className={menuItem}
                  onClick={() => { setSortBy("available"); setOpenMenu(null); }}
                >
                  Available date
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
