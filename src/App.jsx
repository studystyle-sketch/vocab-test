import { useState } from 'react';
import Setup from './components/Setup';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Worksheet from './components/Worksheet';
import './App.css';

export default function App() {
  const [phase,     setPhase]     = useState('setup');
  const [questions, setQuestions] = useState([]);
  const [answers,   setAnswers]   = useState([]);
  const [direction, setDirection] = useState('en-ja');
  const [wsItems,   setWsItems]   = useState([]);
  const [wsMeta,    setWsMeta]    = useState({});

  function handleStartQuiz(qs, dir) {
    setQuestions(qs);
    setAnswers([]);
    setDirection(dir);
    setPhase('quiz');
  }

  function handleStartSheet(items, dir, meta) {
    setWsItems(items);
    setDirection(dir);
    setWsMeta(meta);
    setPhase('worksheet');
  }

  function handleFinish(ans) {
    setAnswers(ans);
    setPhase('result');
  }

  function handleRetry() {
    setPhase('setup');
    setQuestions([]);
    setAnswers([]);
  }

  return (
    <div className="app">
      <h1>英単語テスト</h1>
      {phase === 'setup' && (
        <Setup onStartQuiz={handleStartQuiz} onStartSheet={handleStartSheet} />
      )}
      {phase === 'quiz' && (
        <Quiz questions={questions} direction={direction} onFinish={handleFinish} />
      )}
      {phase === 'result' && (
        <Result questions={questions} answers={answers} direction={direction} onRetry={handleRetry} />
      )}
      {phase === 'worksheet' && (
        <Worksheet items={wsItems} direction={direction} meta={wsMeta} onBack={handleRetry} />
      )}
    </div>
  );
}
