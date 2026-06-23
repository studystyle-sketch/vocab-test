import { useState } from 'react';

const LABELS = ['A', 'B', 'C', 'D'];

export default function Quiz({ questions, direction, onFinish }) {
  const [current,  setCurrent]  = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers,  setAnswers]  = useState([]);

  const q      = questions[current];
  const isLast = current === questions.length - 1;

  function handleSelect(choice) {
    if (selected !== null) return;
    setSelected(choice);
  }

  function handleNext() {
    const newAnswers = [...answers, selected];
    if (isLast) {
      onFinish(newAnswers);
    } else {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
    }
  }

  function choiceClass(choice) {
    if (selected === null) return 'choice-btn';
    if (choice === q.correct) return 'choice-btn reveal';
    if (choice === selected)  return 'choice-btn wrong';
    return 'choice-btn';
  }

  const isCorrect = selected === q.correct;
  const dirLabel  = direction === 'en-ja' ? '英語 → 日本語' : '日本語 → 英語';

  return (
    <div className="card">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${(current / questions.length) * 100}%` }} />
      </div>
      <div className="progress">問題 {current + 1} / {questions.length}　<span className="dir-label">{dirLabel}</span></div>

      <div className="question-label">
        {direction === 'en-ja' ? 'この単語の意味は？' : 'この意味に合う英単語は？'}
      </div>
      <div className="word">{q.question}</div>

      <div className="choices">
        {q.choices.map((choice, i) => (
          <button key={choice} className={choiceClass(choice)}
            onClick={() => handleSelect(choice)} disabled={selected !== null}>
            <span className="choice-label">{LABELS[i]}</span>
            <span className="choice-text">{choice}</span>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className={`feedback ${isCorrect ? 'ok' : 'ng'}`}>
          {isCorrect ? '✅ 正解！' : `❌ 不正解 — 正解は「${q.correct}」`}
        </div>
      )}
      {selected !== null && (
        <div className="next-btn-wrap">
          <button className="btn btn-primary" onClick={handleNext}>
            {isLast ? '結果を見る →' : '次の問題 →'}
          </button>
        </div>
      )}
    </div>
  );
}
