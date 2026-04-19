'use client';

import { useEffect, useMemo, useState } from 'react';
import { getSupabaseClient } from '@/lib/supabaseClient';

const CATEGORIES = [
  'Science and Technology',
  'History and Politics',
  'Geography',
  'General Knowledge',
  'Entertainment',
  'Food and Drink',
  'Business and Economy',
  'Sports',
  'Literature and Arts',
  'Culture and Society'
];

const DIFFICULTY_OPTIONS = [
  { value: 'easy', label: 'Easy', multiplier: 1, timeLimit: 30 },
  { value: 'medium', label: 'Medium', multiplier: 2, timeLimit: 45 },
  { value: 'hard', label: 'Hard', multiplier: 3, timeLimit: 60 }
];

const DEFAULT_STATS = { attempted: 0, correct: 0, score: 0 };

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDifficultyConfig(value) {
  return DIFFICULTY_OPTIONS.find((item) => item.value === value) || DIFFICULTY_OPTIONS[0];
}

export default function HomePage() {
  const supabase = useMemo(() => getSupabaseClient(), []);

  const [session, setSession] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [category, setCategory] = useState(CATEGORIES[0]);
  const [difficulty, setDifficulty] = useState('easy');
  const [questionData, setQuestionData] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [resultMessage, setResultMessage] = useState('');
  const [answerOutcome, setAnswerOutcome] = useState('idle');
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [questionError, setQuestionError] = useState('');

  const [stats, setStats] = useState(DEFAULT_STATS);
  const [statsSyncMessage, setStatsSyncMessage] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);

  const [timeLeft, setTimeLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setSession(data.session ?? null);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  useEffect(() => {
    if (!questionData || selectedAnswer || !timerRunning) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [questionData, selectedAnswer, timerRunning]);

  useEffect(() => {
    if (!session?.user?.id) {
      setStats(DEFAULT_STATS);
      setLeaderboard([]);
      return;
    }

    loadUserStats();
    loadLeaderboard();
  }, [session?.user?.id]);

  async function loadUserStats() {
    if (!supabase || !session?.user?.id) return;

    const { data, error } = await supabase
      .from('user_scores')
      .select('attempted_count, correct_count, score_points')
      .eq('user_id', session.user.id)
      .maybeSingle();

    if (error) {
      setStatsSyncMessage('Leaderboard table is not set yet. App still works in local mode.');
      return;
    }

    if (!data) {
      await supabase.from('user_scores').upsert(
        {
          user_id: session.user.id,
          email: session.user.email,
          attempted_count: 0,
          correct_count: 0,
          score_points: 0
        },
        { onConflict: 'user_id' }
      );
      setStats(DEFAULT_STATS);
      return;
    }

    setStats({
      attempted: data.attempted_count || 0,
      correct: data.correct_count || 0,
      score: data.score_points || 0
    });
  }

  async function loadLeaderboard() {
    if (!supabase) return;

    const { data, error } = await supabase
      .from('user_scores')
      .select('email, attempted_count, correct_count, score_points')
      .order('score_points', { ascending: false })
      .order('attempted_count', { ascending: false })
      .limit(10);

    if (error) {
      setLeaderboard([]);
      return;
    }

    setLeaderboard(data || []);
  }

  async function syncStatsToSupabase(nextStats) {
    if (!supabase || !session?.user?.id) return;

    const { error } = await supabase.from('user_scores').upsert(
      {
        user_id: session.user.id,
        email: session.user.email,
        attempted_count: nextStats.attempted,
        correct_count: nextStats.correct,
        score_points: nextStats.score
      },
      { onConflict: 'user_id' }
    );

    if (!error) {
      setStatsSyncMessage('');
      loadLeaderboard();
    }
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();

    if (!supabase) {
      setAuthMessage('Auth is not configured yet. Add Supabase env vars first.');
      return;
    }

    setAuthLoading(true);
    setAuthMessage('');

    try {
      if (authMode === 'signup') {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setAuthMessage('Account created. Check your email for verification, then log in.');
      }

      if (authMode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        setAuthMessage('Welcome back. Ready for trivia.');
      }

      if (authMode === 'reset') {
        const redirectTo = typeof window !== 'undefined' ? window.location.origin : undefined;
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        setAuthMessage('Password reset email sent.');
      }
    } catch (error) {
      setAuthMessage(error.message || 'Something went wrong. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  }

  async function generateQuestion() {
    setLoadingQuestion(true);
    setQuestionError('');
    setSelectedAnswer(null);
    setResultMessage('');
    setAnswerOutcome('idle');
    setTimerRunning(false);

    try {
      const response = await fetch('/api/trivia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category, difficulty })
      });

      if (!response.ok) {
        throw new Error('Could not generate a trivia question.');
      }

      const data = await response.json();
      const options = shuffle([
        data.correctAnswer,
        ...(Array.isArray(data.incorrectAnswers) ? data.incorrectAnswers : [])
      ]).slice(0, 4);

      if (options.length < 4) {
        throw new Error('Generated question did not have enough options.');
      }

      setQuestionData({
        question: data.question,
        correctAnswer: data.correctAnswer,
        options,
        category: data.category || category,
        explanation: data.explanation || ''
      });

      const config = getDifficultyConfig(difficulty);
      setTimeLeft(config.timeLimit);
      setTimerRunning(true);
    } catch (error) {
      setQuestionError(error.message || 'Question generation failed.');
      setQuestionData(null);
      setTimerRunning(false);
      setTimeLeft(0);
    } finally {
      setLoadingQuestion(false);
    }
  }

  function updateStats({ attemptedDelta, correctDelta, scoreDelta }) {
    setStats((prev) => {
      const nextStats = {
        attempted: prev.attempted + attemptedDelta,
        correct: prev.correct + correctDelta,
        score: prev.score + scoreDelta
      };

      syncStatsToSupabase(nextStats);
      return nextStats;
    });
  }

  function handleTimeUp() {
    if (!questionData || selectedAnswer) return;

    setSelectedAnswer('__TIMEOUT__');
    setTimerRunning(false);
    setAnswerOutcome('timeout');
    setResultMessage(`⏰ Time is up. ✅ Correct answer: ${questionData.correctAnswer}`);

    updateStats({ attemptedDelta: 1, correctDelta: 0, scoreDelta: 0 });
  }

  function handleSelectAnswer(answer) {
    if (!questionData || selectedAnswer) return;

    const isCorrect = answer === questionData.correctAnswer;
    const config = getDifficultyConfig(difficulty);
    const attemptPoints = config.multiplier;
    const correctBonus = isCorrect ? 3 * config.multiplier : 0;

    setSelectedAnswer(answer);
    setTimerRunning(false);
    setAnswerOutcome(isCorrect ? 'correct' : 'incorrect');
    setResultMessage(
      isCorrect
        ? '✔ Correct! Beautiful answer.'
        : `❌ Incorrect. ✅ Correct answer: ${questionData.correctAnswer}`
    );

    updateStats({
      attemptedDelta: 1,
      correctDelta: isCorrect ? 1 : 0,
      scoreDelta: attemptPoints + correctBonus
    });
  }

  function getAnswerClass(answer) {
    if (!selectedAnswer || !questionData) return 'optionButton';

    if (answer === questionData.correctAnswer) return 'optionButton correct';
    return 'optionButton incorrect';
  }

  async function handleLogout() {
    if (!supabase) return;
    await supabase.auth.signOut();
    setQuestionData(null);
    setSelectedAnswer(null);
    setResultMessage('');
    setAnswerOutcome('idle');
    setTimerRunning(false);
  }

  return (
    <main className="pageWrap">
      <div className="bgOrb bgOrbOne" />
      <div className="bgOrb bgOrbTwo" />
      <div className="bgGrid" />

      <section className="heroCard heroGlow">
        <p className="eyebrow">AI Trivia Studio</p>
        <h1>Think fast. Learn instantly.</h1>
        <p className="subText">
          A futuristic trivia experience with live AI, instant feedback, and friendly competition.
        </p>

        <div className="howItWorks">
          <h2>How-It-Works</h2>
          <ol>
            <li>Sign up once, or log in if you already have an account.</li>
            <li>Pick a topic and a difficulty level.</li>
            <li>Generate one trivia question with four options.</li>
            <li>Answer before the timer ends and get instant feedback.</li>
            <li>Hit Next Question and keep climbing the leaderboard.</li>
          </ol>
        </div>
      </section>

      {!supabase && (
        <section className="card warningCard">
          <p>
            Supabase is not configured. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code>.
          </p>
        </section>
      )}

      {!session ? (
        <section className="card cardElevated">
          <h2>Account Access</h2>
          <div className="modeRow">
            <button
              className={authMode === 'login' ? 'smallBtn active' : 'smallBtn'}
              onClick={() => setAuthMode('login')}
            >
              Login
            </button>
            <button
              className={authMode === 'signup' ? 'smallBtn active' : 'smallBtn'}
              onClick={() => setAuthMode('signup')}
            >
              Sign Up
            </button>
            <button
              className={authMode === 'reset' ? 'smallBtn active' : 'smallBtn'}
              onClick={() => setAuthMode('reset')}
            >
              Reset Password
            </button>
          </div>

          <form className="authForm" onSubmit={handleAuthSubmit}>
            <label>Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {authMode !== 'reset' && (
              <>
                <label>Password</label>
                <input
                  type="password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={6}
                  required
                />
              </>
            )}

            <button className="primaryBtn" type="submit" disabled={authLoading}>
              {authLoading
                ? 'Please wait...'
                : authMode === 'signup'
                ? 'Create Account'
                : authMode === 'reset'
                ? 'Send Reset Email'
                : 'Login'}
            </button>
          </form>

          {authMessage && <p className="helperMessage">{authMessage}</p>}
        </section>
      ) : (
        <>
          <section className="card cardElevated">
            <div className="topBar">
              <div>
                <h2>Play Trivia</h2>
                <p className="subText">Logged in as {session.user.email}</p>
              </div>
              <button className="smallBtn" onClick={handleLogout}>
                Logout
              </button>
            </div>

            <div className="controlsGrid">
              <div>
                <label>Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Difficulty</label>
                <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  {DIFFICULTY_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="buttonRow">
              <button className="primaryBtn" onClick={generateQuestion} disabled={loadingQuestion}>
                {loadingQuestion ? 'Generating...' : 'Generate Trivia'}
              </button>
              {selectedAnswer && (
                <button className="secondaryBtn" onClick={generateQuestion}>
                  Next Question
                </button>
              )}
            </div>

            <div className="statsRow">
              <span>Attempted: {stats.attempted}</span>
              <span>Correct: {stats.correct}</span>
              <span>Score: {stats.score}</span>
            </div>

            {statsSyncMessage && <p className="helperMessage">{statsSyncMessage}</p>}
            {questionError && <p className="errorText">{questionError}</p>}

            {questionData && (
              <article className={`triviaCard ${answerOutcome === 'correct' ? 'correctFlash' : ''}`}>
                <div className="triviaHead">
                  <p className="metaTag">
                    {questionData.category} • {difficulty}
                  </p>
                  <p className={`timerPill ${timeLeft <= 8 ? 'urgent' : ''}`}>
                    ⏱ {timeLeft}s
                  </p>
                </div>

                <h3>{questionData.question}</h3>

                <div className="optionsGrid">
                  {questionData.options.map((option) => (
                    <button
                      key={option}
                      className={getAnswerClass(option)}
                      onClick={() => handleSelectAnswer(option)}
                      disabled={Boolean(selectedAnswer)}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {resultMessage && <p className="resultMessage">{resultMessage}</p>}
                {selectedAnswer && questionData.explanation && (
                  <p className="explanation">Why: {questionData.explanation}</p>
                )}
              </article>
            )}
          </section>

          <section className="card cardElevated">
            <div className="leaderboardHead">
              <h2>Leaderboard</h2>
              <button className="smallBtn" onClick={loadLeaderboard}>
                Refresh
              </button>
            </div>

            {leaderboard.length === 0 ? (
              <p className="subText">No leaderboard data yet. Play a few rounds to populate it.</p>
            ) : (
              <div className="leaderboardTable">
                <div className="leaderboardRow header">
                  <span>#</span>
                  <span>Player</span>
                  <span>Score</span>
                  <span>Attempts</span>
                  <span>Correct</span>
                </div>
                {leaderboard.map((entry, index) => (
                  <div className="leaderboardRow" key={`${entry.email}-${index}`}>
                    <span>{index + 1}</span>
                    <span>{entry.email}</span>
                    <span>{entry.score_points}</span>
                    <span>{entry.attempted_count}</span>
                    <span>{entry.correct_count}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
