import { useState } from 'react';
import { generateQuiz, generateWorksheet } from '../api/generateQuiz';
import { UNIT_KEYS } from '../data/words';

const GRADE_OPTIONS = ['中1', '中2', '中3'];

const MODES = [
  { value: 'quiz-en-ja', label: '英→日', sub: '4択テスト' },
  { value: 'quiz-ja-en', label: '日→英', sub: '4択テスト' },
  { value: 'sheet-en-ja', label: '英→日', sub: '問題用紙' },
  { value: 'sheet-ja-en', label: '日→英', sub: '問題用紙' },
];

const QUIZ_COUNTS  = [5, 10, 15];
const SHEET_COUNTS = [10, 20, 25];

export default function Setup({ onStartQuiz, onStartSheet }) {
  const [selectedGrades, setSelectedGrades] = useState([]); // 空 = 全学年
  const [selectedUnits,  setSelectedUnits]  = useState([]); // 空 = 全ユニット
  const [mode,         setMode]         = useState('quiz-en-ja');
  const [count,        setCount]        = useState(5);
  const [error,        setError]        = useState('');

  const allGrades = selectedGrades.length === 0;
  const singleGrade = selectedGrades.length === 1 ? selectedGrades[0] : null;
  const units = singleGrade ? UNIT_KEYS(singleGrade) : [];
  const allSelected = selectedUnits.length === 0;

  function handleGradeToggle(g) {
    setSelectedGrades(prev => {
      if (prev.includes(g)) {
        const next = prev.filter(x => x !== g);
        if (next.length !== 1) setSelectedUnits([]);
        return next;
      } else {
        const next = [...prev, g];
        if (next.length === GRADE_OPTIONS.length) return [];
        if (next.length !== 1) setSelectedUnits([]);
        return next;
      }
    });
  }

  function handleAllGrades() {
    setSelectedGrades([]);
    setSelectedUnits([]);
  }

  function handleUnitToggle(u) {
    setSelectedUnits(prev => {
      if (prev.includes(u)) {
        return prev.filter(x => x !== u); // 選択解除
      } else {
        const next = [...prev, u];
        // 全ユニット選択されたら空配列に戻す
        return next.length === units.length ? [] : next;
      }
    });
  }

  function handleAllUnits() {
    setSelectedUnits([]); // 全ユニット
  }

  function handleModeChange(m) {
    setMode(m);
    setCount(m.startsWith('sheet') ? 10 : 5);
  }

  function handleStart() {
    setError('');
    const gradeArg = allGrades ? '全学年' : singleGrade ? singleGrade : selectedGrades;
    const unitArg  = (!singleGrade || allSelected) ? '全ユニット' : selectedUnits;
    const gradeLabel = allGrades ? '全学年' : selectedGrades.join('・');
    const unitLabel  = !singleGrade ? '' : allSelected ? '全ユニット' : selectedUnits.join('・');
    try {
      if (mode === 'quiz-en-ja' || mode === 'quiz-ja-en') {
        const direction = mode === 'quiz-en-ja' ? 'en-ja' : 'ja-en';
        const data = generateQuiz({ grade: gradeArg, unit: unitArg, count, direction });
        onStartQuiz(data.questions, direction);
      } else {
        const direction = mode === 'sheet-en-ja' ? 'en-ja' : 'ja-en';
        const items = generateWorksheet({ grade: gradeArg, unit: unitArg, count });
        onStartSheet(items, direction, { grade: gradeLabel, unit: unitLabel });
      }
    } catch (e) {
      setError(`エラー: ${e.message}`);
    }
  }

  const isSheet = mode.startsWith('sheet');
  const counts  = isSheet ? SHEET_COUNTS : QUIZ_COUNTS;

  return (
    <div className="card">
      <div className="textbook-badge">NEW HORIZON（東京書籍）</div>

      <div className="section-label">
        学年
        <span className="multi-hint">（複数選択可）</span>
      </div>
      <div className="btn-group grade-group">
        <button
          className={`toggle-btn grade-btn ${allGrades ? 'active' : ''}`}
          onClick={handleAllGrades}
        >全学年</button>
        {GRADE_OPTIONS.map(g => (
          <button key={g}
            className={`toggle-btn grade-btn ${selectedGrades.includes(g) ? 'active' : ''}`}
            onClick={() => handleGradeToggle(g)}
          >{g}</button>
        ))}
      </div>

      {singleGrade && (
        <>
          <div className="section-label">
            ユニット
            <span className="multi-hint">（複数選択可）</span>
          </div>
          <div className="btn-group unit-group">
            <button
              className={`toggle-btn unit-btn ${allSelected ? 'active' : ''}`}
              onClick={handleAllUnits}
            >全ユニット</button>
            {units.map(u => (
              <button key={u}
                className={`toggle-btn unit-btn ${selectedUnits.includes(u) ? 'active' : ''}`}
                onClick={() => handleUnitToggle(u)}
              >{u}</button>
            ))}

          </div>
          {!allSelected && (
            <div className="unit-selected-label">
              選択中: {selectedUnits.join('・')}
            </div>
          )}
        </>
      )}

      <div className="section-label">モード</div>
      <div className="btn-group mode-group">
        {MODES.map(m => (
          <button key={m.value}
            className={`toggle-btn mode-btn ${mode === m.value ? 'active' : ''}`}
            onClick={() => handleModeChange(m.value)}
          >
            <span className="mode-sub">{m.sub}</span>
            <span className="mode-label">{m.label}</span>
          </button>
        ))}
      </div>

      <div className="section-label">問題数</div>
      <div className="btn-group count-group">
        {counts.map(c => (
          <button key={c}
            className={`toggle-btn count-btn ${count === c ? 'active' : ''}`}
            onClick={() => setCount(c)}
          >{c}問</button>
        ))}
      </div>

      <button className="btn btn-primary start-btn" onClick={handleStart}>
        {isSheet ? '問題用紙を作成 →' : 'テスト開始 →'}
      </button>
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
}
