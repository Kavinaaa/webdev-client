"use client";
import { useState } from "react";
import RichText from "../../RichText";
import type { Choice, Question, QuestionType } from "../../client";

export const TYPE_LABELS: Record<QuestionType, string> = {
  MULTIPLE_CHOICE: "Multiple Choice",
  TRUE_FALSE: "True/False",
  FILL_IN_BLANK: "Fill in the Blank",
};

export default function QuestionEditor({
  question,
  startEditing,
  onUpdate,
  onDelete,
}: {
  question: Question;
  startEditing: boolean;
  onUpdate: (q: Question) => void;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(startEditing);
  const [draft, setDraft] = useState<Question>(question);

  const cancel = () => {
    setDraft(question);
    setEditing(false);
  };
  const saveQuestion = () => {
    onUpdate(draft);
    setEditing(false);
  };

  // Multiple choice helpers
  const setChoice = (id: string, changes: Partial<Choice>) =>
    setDraft({
      ...draft,
      choices: draft.choices.map((c) => (c._id === id ? { ...c, ...changes } : c)),
    });
  const markCorrect = (id: string) =>
    setDraft({ ...draft, choices: draft.choices.map((c) => ({ ...c, correct: c._id === id })) });
  const addChoice = () =>
    setDraft({
      ...draft,
      choices: [...draft.choices, { _id: crypto.randomUUID(), text: "", correct: false }],
    });
  const removeChoice = (id: string) =>
    setDraft({ ...draft, choices: draft.choices.filter((c) => c._id !== id) });

  // Fill in the blank helpers
  const setAnswer = (i: number, text: string) =>
    setDraft({
      ...draft,
      possibleAnswers: draft.possibleAnswers.map((a, j) => (j === i ? text : a)),
    });
  const addAnswer = () =>
    setDraft({ ...draft, possibleAnswers: [...draft.possibleAnswers, ""] });
  const removeAnswer = (i: number) =>
    setDraft({ ...draft, possibleAnswers: draft.possibleAnswers.filter((_, j) => j !== i) });

  const button = "rounded bg-neutral-200 px-3 py-1 text-sm";
  const input = "rounded border border-neutral-300 px-2 py-1";

  if (!editing) {
    return (
      <div className="wd-question rounded border border-neutral-300 p-3">
        <div className="flex justify-between">
          <div>
            <b>{question.title}</b>{" "}
            <span className="text-sm text-neutral-500">({TYPE_LABELS[question.type]})</span>
          </div>
          <div className="text-sm">{question.points} pts</div>
        </div>
        <div className="my-2" dangerouslySetInnerHTML={{ __html: question.question }} />
        {question.type === "MULTIPLE_CHOICE" && (
          <ul className="ms-6 list-disc text-sm">
            {question.choices.map((c) => (
              <li key={c._id} className={c.correct ? "font-semibold text-green-700" : ""}>
                {c.text || "(empty choice)"}
                {c.correct && " ✓"}
              </li>
            ))}
          </ul>
        )}
        {question.type === "TRUE_FALSE" && (
          <p className="text-sm">
            Correct answer:{" "}
            <b className="text-green-700">{question.correctTrueFalse ? "True" : "False"}</b>
          </p>
        )}
        {question.type === "FILL_IN_BLANK" && (
          <p className="text-sm">
            Accepted answers:{" "}
            <b className="text-green-700">
              {question.possibleAnswers.filter((a) => a.trim()).join(", ") || "(none)"}
            </b>
          </p>
        )}
        <div className="mt-2 flex gap-2">
          <button type="button" className={button} onClick={() => setEditing(true)}>
            Edit
          </button>
          <button type="button" className={button} onClick={() => onDelete(question._id)}>
            Delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="wd-question-editor space-y-3 rounded border-2 border-red-300 p-3">
      <div className="flex flex-wrap gap-3">
        <div>
          <label htmlFor={`title-${draft._id}`} className="block text-sm font-semibold">Title</label>
          <input
            id={`title-${draft._id}`}
            className={input}
            value={draft.title}
            placeholder="Question title"
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor={`type-${draft._id}`} className="block text-sm font-semibold">Type</label>
          <select
            id={`type-${draft._id}`}
            className={input}
            value={draft.type}
            onChange={(e) => setDraft({ ...draft, type: e.target.value as QuestionType })}
          >
            <option value="MULTIPLE_CHOICE">Multiple Choice</option>
            <option value="TRUE_FALSE">True/False</option>
            <option value="FILL_IN_BLANK">Fill in the Blank</option>
          </select>
        </div>
        <div>
          <label htmlFor={`points-${draft._id}`} className="block text-sm font-semibold">Points</label>
          <input
            id={`points-${draft._id}`}
            className={`${input} w-24`}
            type="number"
            min={0}
            value={draft.points}
            onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
          />
        </div>
      </div>

      <div>
        <span className="block text-sm font-semibold">Question</span>
        <RichText value={draft.question} onChange={(html) => setDraft({ ...draft, question: html })} />
      </div>

      {draft.type === "MULTIPLE_CHOICE" && (
        <div>
          <span className="block text-sm font-semibold">Choices (select the correct one)</span>
          {draft.choices.map((c) => (
            <div key={c._id} className="mb-2 flex items-start gap-2">
              <input
                type="radio"
                name={`correct-${draft._id}`}
                checked={c.correct}
                onChange={() => markCorrect(c._id)}
                className="mt-2"
                aria-label="Correct answer"
              />
              <textarea
                className={`${input} flex-1`}
                rows={2}
                value={c.text}
                placeholder="Possible answer"
                onChange={(e) => setChoice(c._id, { text: e.target.value })}
              />
              <button type="button" className={button} onClick={() => removeChoice(c._id)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={button} onClick={addChoice}>
            + Add Another Answer
          </button>
        </div>
      )}

      {draft.type === "TRUE_FALSE" && (
        <div>
          <span className="block text-sm font-semibold">Correct answer</span>
          <label className="me-4 inline-flex items-center gap-1">
            <input
              type="radio"
              name={`tf-${draft._id}`}
              checked={draft.correctTrueFalse === true}
              onChange={() => setDraft({ ...draft, correctTrueFalse: true })}
            />
            True
          </label>
          <label className="inline-flex items-center gap-1">
            <input
              type="radio"
              name={`tf-${draft._id}`}
              checked={draft.correctTrueFalse === false}
              onChange={() => setDraft({ ...draft, correctTrueFalse: false })}
            />
            False
          </label>
        </div>
      )}

      {draft.type === "FILL_IN_BLANK" && (
        <div>
          <span className="block text-sm font-semibold">
            Possible correct answers (not case sensitive)
          </span>
          {draft.possibleAnswers.map((a, i) => (
            <div key={i} className="mb-2 flex gap-2">
              <input
                className={`${input} flex-1`}
                value={a}
                placeholder="Correct answer"
                onChange={(e) => setAnswer(i, e.target.value)}
              />
              <button type="button" className={button} onClick={() => removeAnswer(i)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={button} onClick={addAnswer}>
            + Add Another Answer
          </button>
        </div>
      )}

      <div className="flex gap-2">
        <button type="button" className={button} onClick={cancel}>
          Cancel
        </button>
        <button
          type="button"
          className="rounded bg-red-600 px-3 py-1 text-sm text-white"
          onClick={saveQuestion}
        >
          Update Question
        </button>
      </div>
    </div>
  );
}
