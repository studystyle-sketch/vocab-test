import { useState } from 'react';

export default function Worksheet({ items, direction, meta, onBack }) {
  const [showAnswers, setShowAnswers] = useState(false);

  const title    = direction === 'en-ja' ? '英語→日本語' : '日本語→英語';
  const gradeStr = meta.grade === '全学年' ? '全学年' : meta.grade;
  const unitStr  = meta.unit  === '全ユニット' ? '全ユニット' : meta.unit;

  return (
    <div className="worksheet-wrap">
      <div className="no-print worksheet-actions">
        <button className="btn btn-primary" onClick={() => window.print()}>
          印刷する 🖨️
        </button>
        <label className="answer-toggle">
          <input
            type="checkbox"
            checked={showAnswers}
            onChange={e => setShowAnswers(e.target.checked)}
          />
          解答を含める
        </label>
        <button className="btn btn-secondary" onClick={onBack}>← 戻る</button>
      </div>

      <div className="worksheet">
        <div className="ws-header">
          <div className="ws-title">
            英単語テスト（{title}）
            {showAnswers && <span className="ws-answer-badge">解答入り</span>}
          </div>
          <div className="ws-meta">
            <span>{gradeStr}　{unitStr}</span>
            <span className="ws-score">　　点 / {items.length}点</span>
          </div>
          <div className="ws-info">
            <span>名前：＿＿＿＿＿＿＿＿＿＿</span>
            <span>日付：＿＿＿＿年＿＿月＿＿日</span>
          </div>
        </div>

        <table className="ws-table">
          <thead>
            <tr>
              <th className="ws-no">No.</th>
              <th>{direction === 'en-ja' ? '英単語' : '日本語'}</th>
              <th>{direction === 'en-ja' ? '日本語（答え）' : '英単語（答え）'}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i}>
                <td className="ws-no">{i + 1}</td>
                <td className="ws-question">
                  {direction === 'en-ja' ? item.word : item.meanings.join(' / ')}
                </td>
                <td className={`ws-answer ${showAnswers ? 'ws-answer-filled' : ''}`}>
                  {showAnswers
                    ? (direction === 'en-ja' ? item.meanings.join(' / ') : item.word)
                    : ''}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
