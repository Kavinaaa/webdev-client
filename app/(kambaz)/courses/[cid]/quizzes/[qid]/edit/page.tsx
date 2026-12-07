"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import * as client from "../../client";
import { quizPoints, type Quiz } from "../../client";
import RichText from "../../RichText";
import QuestionsEditor from "./QuestionsEditor";

type BoolKey =
  | "shuffleAnswers"
  | "multipleAttempts"
  | "oneQuestionAtATime"
  | "webcamRequired"
  | "lockQuestionsAfterAnswering";

export default function QuizEditor() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"details" | "questions">(
    searchParams.get("tab") === "questions" ? "questions" : "details"
  );

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
  }, [qid]);

  if (!quiz) return <p className="p-4">Loading...</p>;

  const update = <K extends keyof Quiz>(key: K, value: Quiz[K]) =>
    setQuiz({ ...quiz, [key]: value });

  const listUrl = `/courses/${cid}/quizzes`;
  const save = async () => {
    await client.updateQuiz(quiz);
    router.push(`${listUrl}/${qid}`);
  };
  const saveAndPublish = async () => {
    await client.updateQuiz({ ...quiz, published: true });
    router.push(listUrl);
  };

  const label = "mb-1 block text-sm font-semibold";
  const input = "w-full rounded border border-neutral-300 px-2 py-1";
  const tabClass = (t: string) =>
    `px-4 py-2 ${tab === t ? "border-b-2 border-red-600 font-semibold" : "text-neutral-600"}`;

  const checkbox = (key: BoolKey, text: string) => (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={quiz[key]}
        onChange={(e) => update(key, e.target.checked)}
      />
      {text}
    </label>
  );

  return (
    <div id="wd-quiz-editor" className="max-w-3xl p-4">
      <div className="mb-4 flex border-b border-neutral-300">
        <button type="button" className={tabClass("details")} onClick={() => setTab("details")}>
          Details
        </button>
        <button type="button" className={tabClass("questions")} onClick={() => setTab("questions")}>
          Questions
        </button>
      </div>

      {tab === "details" ? (
        <div className="space-y-4">
          <div>
            <label htmlFor="wd-quiz-title" className={label}>Title</label>
            <input
              id="wd-quiz-title"
              className={input}
              value={quiz.title}
              placeholder="Quiz title"
              onChange={(e) => update("title", e.target.value)}
            />
          </div>

          <div>
            <span className={label}>Description</span>
            <RichText
              id="wd-quiz-description"
              value={quiz.description}
              onChange={(html) => update("description", html)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="wd-quiz-type" className={label}>Quiz Type</label>
              <select
                id="wd-quiz-type"
                className={input}
                value={quiz.quizType}
                onChange={(e) => update("quizType", e.target.value)}
              >
                <option>Graded Quiz</option>
                <option>Practice Quiz</option>
                <option>Graded Survey</option>
                <option>Ungraded Survey</option>
              </select>
            </div>
            <div>
              <label htmlFor="wd-quiz-points" className={label}>Points</label>
              <input id="wd-quiz-points" className={input} type="number" value={quizPoints(quiz)} disabled />
            </div>
            <div>
              <label htmlFor="wd-quiz-group" className={label}>Assignment Group</label>
              <select
                id="wd-quiz-group"
                className={input}
                value={quiz.assignmentGroup}
                onChange={(e) => update("assignmentGroup", e.target.value)}
              >
                <option>Quizzes</option>
                <option>Exams</option>
                <option>Assignments</option>
                <option>Project</option>
              </select>
            </div>
            <div>
              <label htmlFor="wd-quiz-time" className={label}>Time Limit (Minutes)</label>
              <input
                id="wd-quiz-time"
                className={input}
                type="number"
                min={0}
                value={quiz.timeLimit}
                onChange={(e) => update("timeLimit", Number(e.target.value))}
              />
            </div>
          </div>

          <fieldset className="space-y-2 rounded border border-neutral-300 p-3">
            <legend className="px-1 text-sm font-semibold">Options</legend>
            {checkbox("shuffleAnswers", "Shuffle Answers")}
            {checkbox("multipleAttempts", "Allow Multiple Attempts")}
            {quiz.multipleAttempts && (
              <div className="ms-6">
                <label htmlFor="wd-quiz-attempts" className={label}>How Many Attempts</label>
                <input
                  id="wd-quiz-attempts"
                  className="w-24 rounded border border-neutral-300 px-2 py-1"
                  type="number"
                  min={1}
                  value={quiz.howManyAttempts}
                  onChange={(e) => update("howManyAttempts", Number(e.target.value))}
                />
              </div>
            )}
            {checkbox("oneQuestionAtATime", "One Question at a Time")}
            {checkbox("webcamRequired", "Webcam Required")}
            {checkbox("lockQuestionsAfterAnswering", "Lock Questions After Answering")}
          </fieldset>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="wd-quiz-show-answers" className={label}>Show Correct Answers</label>
              <select
                id="wd-quiz-show-answers"
                className={input}
                value={quiz.showCorrectAnswers}
                onChange={(e) => update("showCorrectAnswers", e.target.value)}
              >
                <option>Immediately</option>
                <option>After Last Attempt</option>
                <option>After Due Date</option>
                <option>Never</option>
              </select>
            </div>
            <div>
              <label htmlFor="wd-quiz-code" className={label}>Access Code</label>
              <input
                id="wd-quiz-code"
                className={input}
                value={quiz.accessCode}
                placeholder="Leave blank for no code"
                onChange={(e) => update("accessCode", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label htmlFor="wd-quiz-due" className={label}>Due</label>
              <input
                id="wd-quiz-due"
                className={input}
                type="date"
                value={quiz.dueDate ?? ""}
                onChange={(e) => update("dueDate", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="wd-quiz-available" className={label}>Available from</label>
              <input
                id="wd-quiz-available"
                className={input}
                type="date"
                value={quiz.availableDate ?? ""}
                onChange={(e) => update("availableDate", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="wd-quiz-until" className={label}>Until</label>
              <input
                id="wd-quiz-until"
                className={input}
                type="date"
                value={quiz.untilDate ?? ""}
                onChange={(e) => update("untilDate", e.target.value)}
              />
            </div>
          </div>

          <hr />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              id="wd-quiz-cancel"
              onClick={() => router.push(listUrl)}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Cancel
            </button>
            <button
              type="button"
              id="wd-quiz-save"
              onClick={() => void save()}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Save
            </button>
            <button
              type="button"
              id="wd-quiz-save-publish"
              onClick={() => void saveAndPublish()}
              className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
            >
              Save &amp; Publish
            </button>
          </div>
        </div>
      ) : (
        <QuestionsEditor quiz={quiz} setQuiz={setQuiz} onSave={() => void save()} />
      )}
    </div>
  );
}
