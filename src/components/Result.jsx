export default function Result({ questions, answers, direction, onRetry }) {
  const score = answers.filter((ans, i) => ans === questions[i].correct).length;

  return (
    <div className="card">
      <div className="score-circle">
        <span className="score-num">{score}/{questions.length}</span>
        <span className="score-label">正解</span>
      </div>
      <div className="review-list">
        {questions.map((q, i) => {
          const correct = answers[i] === q.correct;
          return (
            <div key={i} className="review-item">
              <span className="review-mark">{correct ? '✅' : '❌'}</span>
              <div className="review-word-pair">
                <span className="review-en">{q.word}</span>
                <span className="review-ja">{q.meaning}</span>
              </div>
              <span className="review-answer">
                {correct ? (
                  <span className="correct-ans">正解</span>
                ) : (
                  <>
                    <span className="your-ans">{answers[i]}</span>
                    <span className="correct-ans">{q.correct}</span>
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>
      <button className="btn btn-primary" onClick={onRetry}>もう一度</button>
    </div>
  );
}
