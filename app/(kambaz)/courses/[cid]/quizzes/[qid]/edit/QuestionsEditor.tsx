"use client";
import { useState } from "react";
import QuestionEditor from "./QuestionEditor";
import { quizPoints, type Question, type Quiz } from "../../client";

const newQuestion = (): Question => ({
  _id: crypto.randomUUID(),
  type: "MULTIPLE_CHOICE",
  title: "New Question",
  points: 1,
  question: "",
  choices: [
    { _id: crypto.randomUUID(), text: "", correct: true },
    { _id: crypto.randomUUID(), text: "", correct: false },
  ],
  correctTrueFalse: true,
  possibleAnswers: [""],
});

export default function QuestionsEditor({
  quiz,
  setQuiz,
  onSave,
}: {
  quiz: Quiz;
  setQuiz: (q: Quiz) => void;
  onSave: () => void;
}) {
  const [newId, setNewId] = useState<string | null>(null);

  const addQuestion = () => {
    const q = newQuestion();
    setQuiz({ ...quiz, questions: [...quiz.questions, q] });
    setNewId(q._id);
  };
  const updateQuestion = (q: Question) =>
    setQuiz({ ...quiz, questions: quiz.questions.map((x) => (x._id === q._id ? q : x)) });
  const deleteQuestion = (id: string) =>
    setQuiz({ ...quiz, questions: quiz.questions.filter((x) => x._id !== id) });

  return (
    <div id="wd-quiz-questions" className="space-y-3">
      <div className="text-right text-sm font-semibold">Points: {quizPoints(quiz)}</div>

      {quiz.questions.length === 0 && (
        <p className="text-neutral-600">No questions yet. Click + New Question to add one.</p>
      )}

      {quiz.questions.map((q) => (
        <QuestionEditor
          key={q._id}
          question={q}
          startEditing={q._id === newId}
          onUpdate={updateQuestion}
          onDelete={deleteQuestion}
        />
      ))}

      <div className="flex justify-center">
        <button
          type="button"
          id="wd-new-question"
          onClick={addQuestion}
          className="rounded bg-neutral-200 px-3 py-1.5 text-sm"
        >
          + New Question
        </button>
      </div>

      <hr />
      <div className="flex justify-end">
        <button
          type="button"
          id="wd-questions-save"
          onClick={onSave}
          className="rounded bg-red-600 px-3 py-1.5 text-sm text-white"
        >
          Save
        </button>
      </div>
    </div>
  );
}
