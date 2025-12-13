import { useState } from "react";
import DecorativePaw from "./DecorativePaw";

type Question = {
  id: number;
  q: string;
  options: string[];
  answer: number;
};

const QUESTIONS: Question[] = [
  { id: 1, q: "What sound does a cat make?", options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"], answer: 1 },
  { id: 2, q: "What would you probably find in your fridge?", options: ["Shoes", "Ice Cream", "Books"], answer: 1 },
  { id: 3, q: "What color are bananas?", options: ["Blue", "Yellow", "Red"], answer: 1 },
  { id: 4, q: "How many stars are in the sky?", options: ["Two", "Infinite", "One Hundred"], answer: 1 },
];

function useQuiz(questions: Question[]) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);

  return {
    question: questions[current],
    current,
    selected,
    finished,
    select: (qid: number, opt: number) =>
      setSelected((p) => ({ ...p, [qid]: opt })),
    next: () => setCurrent((c) => Math.min(c + 1, questions.length - 1)),
    prev: () => setCurrent((c) => Math.max(c - 1, 0)),
    submit: () => setFinished(true),
    restart: () => {
      setCurrent(0);
      setSelected({});
      setFinished(false);
    },
    score: Math.round(
      (Object.entries(selected).filter(
        ([id, opt]) =>
          questions.find((q) => q.id === Number(id))?.answer === opt
      ).length /
        questions.length) *
        100
    ),
  };
}

export default function App() {
  const quiz = useQuiz(QUESTIONS);

  return (
    <div className="min-h-screen grid place-items-center">
      <main className="quiz-card">
        <div className="quiz-inner">

          {/* HERO (paw REMOVED from here) */}
          <div className="hero-bubble">
            <h1 className="hero-title">Test Your Knowledge</h1>
            <span className="hero-sub">
              Answer all questions to see your results
            </span>
          </div>

          {/* PROGRESS */}
          <div className="progress">
            <div
              className="progress-fill"
              style={{
                width: `${(quiz.current / (QUESTIONS.length - 1)) * 100}%`,
              }}
            />
          </div>

          {!quiz.finished ? (
            <>
              {/* QUESTION */}
              <div className="question-card">
                <h2>
                  {quiz.current + 1}. {quiz.question.q}
                </h2>

                {quiz.question.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => quiz.select(quiz.question.id, i)}
                    className={`option ${
                      quiz.selected[quiz.question.id] === i ? "selected" : ""
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              {/* FOOTER: paw + navigation on same line */}
              <div className="card-footer">
                <DecorativePaw />

                <div className="nav-bubble">
                  <button
                    onClick={quiz.prev}
                    disabled={quiz.current === 0}
                    className="nav-btn"
                  >
                    ←
                  </button>

                  {quiz.current < QUESTIONS.length - 1 ? (
                    <button onClick={quiz.next} className="nav-btn">
                      →
                    </button>
                  ) : (
                    <button onClick={quiz.submit} className="nav-btn">
                      ✓
                    </button>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="result">
              <h2>Your Score</h2>
              <div className="score">{quiz.score}%</div>
              <button onClick={quiz.restart}>Start Again</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
