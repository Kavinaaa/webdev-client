"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAccountContext } from "../../../../../account/AccountContext";
import * as client from "../../client";
import { quizPoints, type Attempt, type Quiz } from "../../client";
import { isCorrect, scoreQuiz, type Answers } from "../../grading";
import { startOf, endOf } from "../../utils";

export default function TakeQuiz() {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty =
    currentUser?.role === "FACULTY" || currentUser?.role === "ADMIN";
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [submitted, setSubmitted] = useState(false);
  const [info, setInfo] = useState<{ count: number; latest: Attempt | null }>({
    count: 0,
    latest: null,
  });
  const [codeInput, setCodeInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    client.findQuizById(qid).then(setQuiz);
  }, [qid]);

  useEffect(() => {
    if (isFaculty || !currentUser) return;
    client.findMyLatestAttempt(qid).then((result) => {
      setInfo(result);
      if (result.latest) {
        setAnswers(result.latest.answers);
        setSubmitted(true);
      }
    });
  }, [qid, isFaculty, currentUser]);

  if (!quiz) return <p className="p-4">Loading...</p>;
  if (!isFaculty && !quiz.published) {
    return <p className="p-4">This quiz is not available.</p>;
  }

  const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const attemptsLeft = allowed - info.count;
  const needsCode =
    !isFaculty && !submitted && quiz.accessCode !== "" && !unlocked;
  const editUrl = `/courses/${cid}/quizzes/${qid}/edit?tab=questions`;

  const setAnswer = (questionId: string, value: string | boolean) =>
    setAnswers({ ...answers, [questionId]: value });

  const submit = async () => {
    if (isFaculty) {
      setSubmitted(true);
      return;
    }
    try {
      const attempt = await client.submitAttempt(qid, answers);
      setInfo({ count: info.count + 1, latest: attempt });
      setSubmitted(true);
      setError("");
    } catch {
      setError("Could not submit: you may have no attempts left.");
    }
  };

  const retake = () => {
    setAnswers({});
    setSubmitted(false);
    setUnlocked(false);
    setCodeInput("");
    setError("");
  };

  const score = isFaculty
    ? scoreQuiz(quiz, answers)
    : (info.latest?.score ?? 0);

  const now = new Date();
  const notYet = !!quiz.availableDate && now < startOf(quiz.availableDate);
  const closed = !!quiz.untilDate && now > endOf(quiz.untilDate);
  if (!isFaculty && !submitted && (notYet || closed)) {
    return (
      <div className="p-4">
        <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
        <p className="text-neutral-700">
          {closed
            ? "This quiz is closed."
            : `This quiz is not available until ${quiz.availableDate}.`}
        </p>
      </div>
    );
  }

  if (needsCode) {
    return (
      <div id="wd-quiz-access-code" className="max-w-md p-4">
        <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
        <label
          htmlFor="wd-access-code-input"
          className="mb-1 block font-semibold"
        >
          This quiz requires an access code
        </label>
        <input
          id="wd-access-code-input"
          className="mb-2 w-full rounded border border-neutral-300 px-2 py-1"
          placeholder="Access code"
          value={codeInput}
          onChange={(e) => setCodeInput(e.target.value)}
        />
        <button
          type="button"
          onClick={() =>
            codeInput === quiz.accessCode
              ? (setUnlocked(true), setError(""))
              : setError("Incorrect access code.")
          }
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          Start Quiz
        </button>
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
      </div>
    );
  }

  return (
    <div id="wd-take-quiz" className="max-w-3xl p-4">
      <h2 className="mb-2 text-2xl font-semibold">{quiz.title}</h2>
      {isFaculty && (
        <div className="mb-4 flex items-center justify-between rounded bg-yellow-100 p-3 text-sm">
          <span>This is a preview of the published version of the quiz.</span>
          <button
            type="button"
            id="wd-edit-quiz"
            onClick={() => router.push(editUrl)}
            className="rounded bg-neutral-200 px-3 py-1"
          >
            Edit Quiz
          </button>
        </div>
      )}
      {!isFaculty && submitted && info.latest && (
        <div className="mb-4 rounded bg-neutral-100 p-3 text-sm">
          Attempt {info.latest.attemptNumber} of {allowed} · Submitted{" "}
          {new Date(info.latest.submittedAt).toLocaleString()}
        </div>
      )}
      <div
        className="mb-4"
        dangerouslySetInnerHTML={{ __html: quiz.description }}
      />

      {quiz.questions.length === 0 && (
        <p className="text-neutral-600">This quiz has no questions yet.</p>
      )}

      <div className="space-y-4">
        {quiz.questions.map((q, index) => {
          const right = isCorrect(q, answers[q._id]);
          const border = submitted
            ? right
              ? "border-green-500"
              : "border-red-500"
            : "border-neutral-300";
          return (
            <div key={q._id} className={`rounded border-2 p-3 ${border}`}>
              <div className="mb-2 flex justify-between bg-neutral-100 px-2 py-1">
                <b>
                  Question {index + 1}: {q.title}
                </b>
                <span className="text-sm">{q.points} pts</span>
              </div>
              <div
                className="mb-2"
                dangerouslySetInnerHTML={{ __html: q.question }}
              />

              {q.type === "MULTIPLE_CHOICE" &&
                q.choices.map((c) => (
                  <label key={c._id} className="block">
                    <input
                      type="radio"
                      name={`q-${q._id}`}
                      checked={answers[q._id] === c._id}
                      onChange={() => setAnswer(q._id, c._id)}
                      disabled={submitted}
                      className="me-2"
                    />
                    {c.text}
                  </label>
                ))}

              {q.type === "TRUE_FALSE" &&
                [true, false].map((value) => (
                  <label key={String(value)} className="block">
                    <input
                      type="radio"
                      name={`q-${q._id}`}
                      checked={answers[q._id] === value}
                      onChange={() => setAnswer(q._id, value)}
                      disabled={submitted}
                      className="me-2"
                    />
                    {value ? "True" : "False"}
                  </label>
                ))}

              {q.type === "FILL_IN_BLANK" && (
                <input
                  className="rounded border border-neutral-300 px-2 py-1"
                  placeholder="Your answer"
                  value={String(answers[q._id] ?? "")}
                  onChange={(e) => setAnswer(q._id, e.target.value)}
                  disabled={submitted}
                />
              )}

              {submitted && (
                <p
                  className={`mt-2 text-sm font-semibold ${
                    right ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {right ? "✓ Correct" : "✗ Incorrect"}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

      <div className="mt-6 flex items-center justify-between">
        {submitted ? (
          <div id="wd-quiz-score" className="text-lg font-semibold">
            Score: {score} / {quizPoints(quiz)}
          </div>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-2">
          {!submitted && (
            <button
              type="button"
              id="wd-submit-quiz"
              onClick={() => void submit()}
              className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
            >
              Submit Quiz
            </button>
          )}
          {submitted && isFaculty && (
            <button
              type="button"
              onClick={retake}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Retake Preview
            </button>
          )}
          {submitted && !isFaculty && attemptsLeft > 0 && (
            <button
              type="button"
              id="wd-retake-quiz"
              onClick={retake}
              className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
            >
              Retake Quiz ({attemptsLeft} left)
            </button>
          )}
          {submitted && !isFaculty && attemptsLeft <= 0 && (
            <span className="text-sm text-neutral-600">No attempts left</span>
          )}
        </div>
      </div>
    </div>
  );
}
