import { useMemo, useState } from "react";
import { quizzes } from "../data/quizzes";
import { loadState, updateState } from "../utils/storage";

export default function QuizCard({ routeKey }){
  const quiz = quizzes[routeKey];
  const prior = useMemo(() => loadState().quizResults?.[routeKey], [routeKey]);
  const [choice, setChoice] = useState(prior?.chosen ?? "");
  const [result, setResult] = useState(prior ?? null);

  if(!quiz) return null;

  const check = () => {
    const correct = choice === quiz.answer;
    const payload = { chosen: choice, correct, timestamp: new Date().toISOString() };
    updateState(s => ({ ...s, quizResults: { ...s.quizResults, [routeKey]: payload }}));
    setResult(payload);
  };

  return (
    <div className="card-soft p-4 reveal">
      <h3 className="h5 fw-bold mb-2">Quick Check: {quiz.pageTitle}</h3>

      <div className="mb-2 fw-semibold">{quiz.question}</div>

      <div className="vstack gap-2">
        {quiz.choices.map(c => (
          <label key={c.id} className="form-check card-soft p-3" style={{ boxShadow:"none" }}>
            <input
              className="form-check-input me-2"
              type="radio"
              name={`quiz_${routeKey}`}
              value={c.id}
              checked={choice === c.id}
              onChange={(e) => setChoice(e.target.value)}
            />
            <span className="form-check-label">{c.text}</span>
          </label>
        ))}
      </div>

      <div className="d-flex gap-2 mt-3">
        <button className="btn btn-earth" onClick={check} disabled={!choice}>
          Check answer
        </button>
        {result && (
          <span className={`alert mb-0 py-2 ${result.correct ? "alert-success" : "alert-warning"}`}>
            {result.correct ? "Correct!" : "Not quite."} {quiz.explanation}
          </span>
        )}
      </div>
    </div>
  );
}
