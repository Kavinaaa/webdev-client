"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import * as client from "../client";
import { quizPoints, type Quiz } from "../client";
import { formatDate } from "../utils";

const yesNo = (b: boolean) => (b ? "Yes" : "No");

export default function QuizDetails() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  const [quiz, setQuiz] = useState<Quiz | null>(null);

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
  }, [qid]);

  if (!quiz) return <p className="p-4">Loading...</p>;

  const rows: [string, string | number][] = [
    ["Quiz Type", quiz.quizType],
    ["Points", quizPoints(quiz)],
    ["Assignment Group", quiz.assignmentGroup],
    ["Shuffle Answers", yesNo(quiz.shuffleAnswers)],
    ["Time Limit", `${quiz.timeLimit} Minutes`],
    ["Multiple Attempts", yesNo(quiz.multipleAttempts)],
    ["How Many Attempts", quiz.howManyAttempts],
    ["Show Correct Answers", quiz.showCorrectAnswers],
    ["Access Code", quiz.accessCode || "None"],
    ["One Question at a Time", yesNo(quiz.oneQuestionAtATime)],
    ["Webcam Required", yesNo(quiz.webcamRequired)],
    ["Lock Questions After Answering", yesNo(quiz.lockQuestionsAfterAnswering)],
  ];
  const base = `/courses/${cid}/quizzes/${qid}`;

  return (
    <div id="wd-quiz-details" className="p-4">
      <div className="mb-4 flex justify-center gap-2">
        {isFaculty ? (
          <>
            <button
              type="button"
              id="wd-quiz-preview"
              onClick={() => router.push(`${base}/take`)}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Preview
            </button>
            <button
              type="button"
              id="wd-quiz-edit"
              onClick={() => router.push(`${base}/edit`)}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Edit
            </button>
          </>
        ) : (
          <button
            type="button"
            id="wd-quiz-start"
            onClick={() => router.push(`${base}/take`)}
            className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
          >
            Start Quiz
          </button>
        )}
      </div>
      <hr className="mb-4" />
      <h2 className="mb-4 text-2xl font-semibold">{quiz.title}</h2>

      {isFaculty && (
        <dl className="mb-6 grid max-w-xl grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-right font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}

      <table className="w-full max-w-2xl border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-neutral-300">
            <th className="p-2">Due</th>
            <th className="p-2">Available from</th>
            <th className="p-2">Until</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="p-2">{formatDate(quiz.dueDate)}</td>
            <td className="p-2">{formatDate(quiz.availableDate)}</td>
            <td className="p-2">{formatDate(quiz.untilDate)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
