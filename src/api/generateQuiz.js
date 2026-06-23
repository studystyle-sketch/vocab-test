import { words } from '../data/words';

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getPool(grade, unit) {
  if (grade === '全学年') return Object.values(words).flatMap(g => Object.values(g)).flat();
  if (Array.isArray(grade)) return grade.flatMap(g => Object.values(words[g] ?? {}).flat());
  if (unit === '全ユニット') return Object.values(words[grade] ?? {}).flat();
  if (Array.isArray(unit)) return unit.flatMap(u => words[grade]?.[u] ?? []);
  return words[grade]?.[unit] ?? [];
}

// 全訳の一覧（誤答選択肢に使用）
function getAllMeanings() {
  return Object.values(words).flatMap(g => Object.values(g)).flat().flatMap(w => w.meanings);
}

function getAllWords() {
  return Object.values(words).flatMap(g => Object.values(g)).flat().map(w => w.word);
}

export function generateQuiz({ grade, unit, count = 5, direction = 'en-ja' }) {
  const pool = getPool(grade, unit);
  if (pool.length < 4) throw new Error('単語データが不足しています（最低4語必要）');

  const allMeanings = getAllMeanings();
  const allWords    = getAllWords();
  const selected    = shuffle(pool).slice(0, Math.min(count, pool.length));

  const questions = selected.map(({ word, meanings }) => {
    // meanings から1つをランダムに正解として選ぶ
    const correct = meanings[Math.floor(Math.random() * meanings.length)];

    if (direction === 'en-ja') {
      const wrongs  = shuffle(allMeanings.filter(m => !meanings.includes(m))).slice(0, 3);
      const choices = shuffle([correct, ...wrongs]);
      return { word, meaning: meanings.join('・'), question: word, correct, choices };
    } else {
      const wrongs  = shuffle(allWords.filter(w => w !== word)).slice(0, 3);
      const choices = shuffle([word, ...wrongs]);
      return { word, meaning: meanings.join('・'), question: correct, correct: word, choices };
    }
  });

  return { questions };
}

export function generateWorksheet({ grade, unit, count = 20 }) {
  const pool = getPool(grade, unit);
  if (pool.length < 1) throw new Error('単語データが不足しています');
  return shuffle(pool).slice(0, Math.min(count, pool.length));
}
