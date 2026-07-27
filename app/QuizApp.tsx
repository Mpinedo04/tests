"use client";

import { useEffect, useMemo, useState } from "react";
import { buildTest, studyGuides, topics, type Topic } from "./content";

type Screen = "home" | "study" | "quiz" | "results";
type SavedProgress = Record<string, { score: number; completedAt: string }>;
type AppHistoryState = {
  app: "obra-segura";
  screen: Screen;
  topicId?: number;
  testNumber?: number;
  questionIndex?: number;
  selected?: number | null;
  checked?: boolean;
  answers?: (number | null)[];
};

const progressKey = "obra-segura-progress-v1";

const Arrow = () => <span aria-hidden="true">→</span>;
const Mark = () => <span aria-hidden="true">✓</span>;

function isAppHistoryState(value: unknown): value is AppHistoryState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<AppHistoryState>;
  return state.app === "obra-segura"
    && ["home", "study", "quiz", "results"].includes(state.screen ?? "");
}

function historyUrl(state: AppHistoryState) {
  if (state.screen === "study") return "#guia";
  if (state.screen === "quiz") return `#test-${state.topicId}-${state.testNumber}`;
  if (state.screen === "results") return `#resultado-${state.topicId}-${state.testNumber}`;
  return "#inicio";
}

export default function QuizApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [topic, setTopic] = useState<Topic>(topics[0]);
  const [testNumber, setTestNumber] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(15).fill(null));
  const [progress, setProgress] = useState<SavedProgress>({});
  const [hydrated, setHydrated] = useState(false);

  const questions = useMemo(() => buildTest(topic, testNumber), [topic, testNumber]);
  const current = questions[questionIndex];
  const score = answers.reduce<number>(
    (total, answer, index) => total + (answer === questions[index]?.correct ? 1 : 0),
    0,
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(progressKey);
      if (saved) setProgress(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    const restore = (nextState: AppHistoryState) => {
      const restoredTopic = topics.find((item) => item.id === nextState.topicId);
      if (restoredTopic) setTopic(restoredTopic);
      if (typeof nextState.testNumber === "number") setTestNumber(nextState.testNumber);
      if (typeof nextState.questionIndex === "number") setQuestionIndex(nextState.questionIndex);
      if ("selected" in nextState) setSelected(nextState.selected ?? null);
      if (typeof nextState.checked === "boolean") setChecked(nextState.checked);
      if (nextState.answers?.length === 15) setAnswers(nextState.answers);
      setScreen(nextState.screen);
    };

    const currentState = window.history.state;
    if (isAppHistoryState(currentState)) {
      restore(currentState);
    } else {
      window.history.replaceState(
        { app: "obra-segura", screen: "home" } satisfies AppHistoryState,
        "",
        window.location.hash || "#inicio",
      );
    }

    const handlePopState = (event: PopStateEvent) => {
      if (isAppHistoryState(event.state)) restore(event.state);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  function pushHistory(nextState: AppHistoryState) {
    window.history.pushState(nextState, "", historyUrl(nextState));
  }

  function replaceQuizHistory(patch: Partial<AppHistoryState>) {
    const currentState = window.history.state;
    if (!isAppHistoryState(currentState) || currentState.screen !== "quiz") return;
    const nextState = { ...currentState, ...patch } as AppHistoryState;
    window.history.replaceState(nextState, "", historyUrl(nextState));
  }

  function startTest(nextTopic: Topic, nextTest: number) {
    const nextAnswers = Array<number | null>(15).fill(null);
    setTopic(nextTopic);
    setTestNumber(nextTest);
    setQuestionIndex(0);
    setSelected(null);
    setChecked(false);
    setAnswers(nextAnswers);
    pushHistory({
      app: "obra-segura",
      screen: "quiz",
      topicId: nextTopic.id,
      testNumber: nextTest,
      questionIndex: 0,
      selected: null,
      checked: false,
      answers: nextAnswers,
    });
    setScreen("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function chooseAnswer(answer: number) {
    setSelected(answer);
    replaceQuizHistory({ selected: answer });
  }

  function checkAnswer() {
    if (selected === null) return;
    const nextAnswers = [...answers];
    nextAnswers[questionIndex] = selected;
    setAnswers(nextAnswers);
    setChecked(true);
    replaceQuizHistory({ answers: nextAnswers, selected, checked: true });
  }

  function nextQuestion() {
    if (questionIndex < 14) {
      const nextIndex = questionIndex + 1;
      setQuestionIndex(nextIndex);
      setSelected(null);
      setChecked(false);
      replaceQuizHistory({
        questionIndex: nextIndex,
        selected: null,
        checked: false,
        answers,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const key = `${topic.id}-${testNumber}`;
    const nextProgress = {
      ...progress,
      [key]: { score, completedAt: new Date().toISOString() },
    };
    setProgress(nextProgress);
    try {
      window.localStorage.setItem(progressKey, JSON.stringify(nextProgress));
    } catch {}
    pushHistory({
      app: "obra-segura",
      screen: "results",
      topicId: topic.id,
      testNumber,
      questionIndex,
      selected,
      checked,
      answers,
    });
    setScreen("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function goHome() {
    if (screen !== "home") {
      pushHistory({ app: "obra-segura", screen: "home" });
    }
    setScreen("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openStudy(topicId?: number) {
    pushHistory({ app: "obra-segura", screen: "study" });
    setScreen("study");
    window.setTimeout(() => {
      if (topicId) {
        document.getElementById(`resumen-${topicId}`)?.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 0);
  }

  if (screen === "home") {
    return (
      <main>
        <section className="hero">
          <nav className="topbar" aria-label="Navegación principal">
            <a className="brand" href="#inicio" aria-label="Obra Segura, inicio">
              <span className="brand-mark"><span /></span><span>OBRA SEGURA</span>
            </a>
            <div className="topbar-actions">
              <button className="guide-nav-button" onClick={() => openStudy()}>Guía de estudio</button>
              <a className="manual-pill" href="#temas">8 temas · 40 tests</a>
            </div>
          </nav>

          <div className="hero-grid" id="inicio">
            <div className="hero-copy">
              <p className="eyebrow"><span /> ENTRENAMIENTO PRL · NIVEL BÁSICO</p>
              <h1>Prepárate.<br /><em>Pregunta a pregunta.</em></h1>
              <p className="hero-lede">
                Practica el manual de Seguridad y Salud en obras de construcción
                con 5 tests por unidad y corrección explicada.
              </p>
              <div className="hero-actions">
                <a className="primary-link" href="#temas">Elegir un tema <Arrow /></a>
                <button className="study-link" onClick={() => openStudy()}>Leer resumen completo <span>↗</span></button>
              </div>
            </div>
            <div className="hero-visual" aria-label="Resumen del banco de preguntas">
              <div className="measure-line top" />
              <div className="question-card">
                <div className="card-meta"><span>BANCO COMPLETO</span><span>2023</span></div>
                <strong>600</strong>
                <p>preguntas de práctica</p>
                <div className="bar-code" aria-hidden="true">
                  {Array.from({ length: 18 }).map((_, index) => <i key={index} />)}
                </div>
              </div>
              <div className="safety-stripe" />
              <div className="measure-line bottom" />
            </div>
          </div>

          <div className="hero-stats">
            <div><strong>8</strong><span>unidades didácticas</span></div>
            <div><strong>5</strong><span>variaciones por tema</span></div>
            <div><strong>15</strong><span>preguntas por test</span></div>
            <div><strong>{hydrated ? Object.keys(progress).length : "—"}<small>/40</small></strong><span>tests completados</span></div>
          </div>
        </section>

        <section className="topics-section" id="temas">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark"><span /> PLAN DE ESTUDIO</p>
              <h2>Elige tu unidad</h2>
            </div>
            <p>Cada test contiene 15 preguntas. Tu resultado queda guardado en este dispositivo.</p>
          </div>

          <div className="topic-list">
            {topics.map((item) => {
              const topicDone = Array.from({ length: 5 }).filter((_, index) => progress[`${item.id}-${index + 1}`]).length;
              return (
                <article className="topic-row" key={item.id}>
                  <div className="topic-number">{String(item.id).padStart(2, "0")}</div>
                  <div className="topic-info">
                    <span>{item.short}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <div className="topic-tests">
                    <button className="summary-button" onClick={() => openStudy(item.id)}>Resumen</button>
                    <div className="test-picker" aria-label={`Tests de ${item.title}`}>
                      {Array.from({ length: 5 }).map((_, index) => {
                        const key = `${item.id}-${index + 1}`;
                        const result = progress[key];
                        return (
                          <button
                            key={key}
                            onClick={() => startTest(item, index + 1)}
                            aria-label={`Empezar test ${index + 1} de ${item.title}${result ? `, resultado ${result.score} de 15` : ""}`}
                            title={result ? `Resultado: ${result.score}/15` : `Empezar test ${index + 1}`}
                            className={result ? "done" : ""}
                          >
                            {result ? <Mark /> : index + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="topic-progress">
                    <span>{topicDone}/5</span>
                    <div><i style={{ width: `${topicDone * 20}%` }} /></div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <footer>
          <span>OBRA SEGURA</span>
          <p>Contenido de práctica basado en las 8 unidades del manual aportado.</p>
          <a href="#inicio">Volver arriba ↑</a>
        </footer>
      </main>
    );
  }

  if (screen === "study") {
    return (
      <main className="study-shell">
        <header className="quiz-header">
          <button className="brand button-brand" onClick={goHome}>
            <span className="brand-mark"><span /></span><span>OBRA SEGURA</span>
          </button>
          <span>GUÍA DE ESTUDIO · 8 UNIDADES</span>
        </header>

        <section className="study-hero">
          <div>
            <p className="eyebrow"><span /> RESUMEN DEL MANUAL</p>
            <h1>Lo esencial de<br /><em>cada tema.</em></h1>
          </div>
          <div className="study-intro">
            <p>
              Repasa las ideas que debes dominar antes de hacer los tests.
              Los resúmenes siguen la estructura de las ocho unidades del manual.
            </p>
            <button className="primary-button" onClick={() => startTest(topics[0], 1)}>
              Empezar a practicar <Arrow />
            </button>
          </div>
        </section>

        <nav className="study-index" aria-label="Índice de la guía">
          {topics.map((item) => (
            <a key={item.id} href={`#resumen-${item.id}`}>
              <span>{String(item.id).padStart(2, "0")}</span>
              <strong>{item.short}</strong>
            </a>
          ))}
        </nav>

        <section className="study-content">
          {studyGuides.map((guide) => {
            const item = topics[guide.topicId - 1];
            return (
              <article className="study-topic" id={`resumen-${item.id}`} key={item.id}>
                <div className="study-topic-number">
                  <span>{item.short}</span>
                  <strong>{String(item.id).padStart(2, "0")}</strong>
                </div>
                <div className="study-topic-body">
                  <p className="study-label">UNIDAD DIDÁCTICA {item.id}</p>
                  <h2>{item.title}</h2>
                  <p className="study-overview">{guide.overview}</p>

                  <div className="study-notes">
                    <div className="study-notes-heading">
                      <span>APUNTES DEL TEMA</span>
                      <p>Lectura completa</p>
                    </div>
                    <div className="study-note-sections">
                      {guide.notes.map((section, sectionIndex) => (
                        <section key={section.title}>
                          <div className="study-note-title">
                            <span>{String(sectionIndex + 1).padStart(2, "0")}</span>
                            <h3>{section.title}</h3>
                          </div>
                          {section.paragraphs.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                          ))}
                        </section>
                      ))}
                    </div>
                  </div>

                  <div className="study-grid">
                    <div>
                      <h3>Puntos clave</h3>
                      <ol>
                        {guide.keyPoints.map((point, index) => (
                          <li key={point}><span>{String(index + 1).padStart(2, "0")}</span><p>{point}</p></li>
                        ))}
                      </ol>
                    </div>
                    <aside>
                      <p>RECUERDA</p>
                      <strong>{guide.remember}</strong>
                      <div className="concept-tags">
                        {item.facts.slice(0, 6).map((fact) => <span key={fact.term}>{fact.term}</span>)}
                      </div>
                    </aside>
                  </div>

                  <div className="study-practice">
                    <span>Practicar esta unidad</span>
                    <div>
                      {Array.from({ length: 5 }).map((_, index) => (
                        <button key={index} onClick={() => startTest(item, index + 1)}>
                          Test {index + 1} <Arrow />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <footer>
          <span>OBRA SEGURA</span>
          <p>Resumen de estudio basado en el manual aportado.</p>
          <button onClick={goHome}>Volver a los tests →</button>
        </footer>
      </main>
    );
  }

  if (screen === "results") {
    const percentage = Math.round((score / 15) * 100);
    const message = score >= 13 ? "Dominio excelente" : score >= 10 ? "Buen trabajo" : score >= 8 ? "Vas por buen camino" : "Toca reforzar";
    return (
      <main className="quiz-shell">
        <header className="quiz-header">
          <button className="brand button-brand" onClick={goHome}>
            <span className="brand-mark"><span /></span><span>OBRA SEGURA</span>
          </button>
          <span>{topic.short} · TEST {testNumber}</span>
        </header>
        <section className="result-wrap">
          <div className="result-hero">
            <p className="eyebrow"><span /> RESULTADO FINAL</p>
            <h1>{message}</h1>
            <div className="score-ring" style={{ "--score": `${percentage * 3.6}deg` } as React.CSSProperties}>
              <div><strong>{score}</strong><span>/15</span></div>
            </div>
            <p>Has acertado el {percentage}% de las preguntas.</p>
            <div className="result-actions">
              <button className="primary-button" onClick={() => startTest(topic, testNumber)}>Repetir test <span>↻</span></button>
              <button className="secondary-button" onClick={goHome}>⌂ Elegir otro test</button>
            </div>
          </div>

          <div className="review">
            <div className="review-heading">
              <h2>Revisión de respuestas</h2><span>{15 - score} por repasar</span>
            </div>
            {questions.map((question, index) => {
              const correct = answers[index] === question.correct;
              return (
                <details className={correct ? "review-item correct" : "review-item wrong"} key={question.id}>
                  <summary>
                    <span>{correct ? "✓" : "×"}</span>
                    <div><small>PREGUNTA {String(index + 1).padStart(2, "0")}</small><strong>{question.concept}</strong></div>
                    <i>⌄</i>
                  </summary>
                  <p>{question.explanation}</p>
                  {!correct && <p className="your-answer">Tu respuesta: {answers[index] === null ? "Sin responder" : question.options[answers[index]!]}</p>}
                </details>
              );
            })}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="quiz-shell">
      <header className="quiz-header">
        <button className="brand button-brand" onClick={goHome}>
          <span className="brand-mark"><span /></span><span>OBRA SEGURA</span>
        </button>
        <div className="quiz-position"><span>{topic.short} · TEST {testNumber}</span><strong>{String(questionIndex + 1).padStart(2, "0")} / 15</strong></div>
      </header>
      <div className="progress-track" aria-label={`Pregunta ${questionIndex + 1} de 15`}><i style={{ width: `${((questionIndex + 1) / 15) * 100}%` }} /></div>

      <section className="question-layout">
        <aside className="question-side">
          <button onClick={goHome}>← Salir del test</button>
          <div className="unit-tag">{topic.short}</div>
          <h2>{topic.title}</h2>
          <p>TEST {testNumber} · 15 PREGUNTAS</p>
          <div className="question-map" aria-label="Progreso de respuestas">
            {questions.map((question, index) => (
              <span key={question.id} className={index === questionIndex ? "current" : answers[index] === null ? "" : answers[index] === question.correct ? "correct" : "wrong"}>{index + 1}</span>
            ))}
          </div>
        </aside>

        <div className="question-main">
          <p className="question-kicker">PREGUNTA {String(questionIndex + 1).padStart(2, "0")}</p>
          <h1>{current.prompt}</h1>
          <div className="options" role="radiogroup" aria-label="Opciones de respuesta">
            {current.options.map((option, index) => {
              const isSelected = selected === index;
              const isCorrect = checked && index === current.correct;
              const isWrong = checked && isSelected && index !== current.correct;
              return (
                <button
                  key={option}
                  role="radio"
                  aria-checked={isSelected}
                  disabled={checked}
                  className={`${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
                  onClick={() => chooseAnswer(index)}
                >
                  <span>{String.fromCharCode(65 + index)}</span><p>{option}</p><i>{isCorrect ? "✓" : isWrong ? "×" : ""}</i>
                </button>
              );
            })}
          </div>

          {checked && (
            <div className={`feedback ${selected === current.correct ? "correct" : "wrong"}`} role="status">
              <strong>{selected === current.correct ? "¡Correcto!" : "Respuesta incorrecta"}</strong>
              <p>{current.explanation}</p>
            </div>
          )}
          <div className="question-actions">
            {!checked
              ? <button className="primary-button" disabled={selected === null} onClick={checkAnswer}>Comprobar respuesta <Arrow /></button>
              : <button className="primary-button" onClick={nextQuestion}>{questionIndex === 14 ? "Ver resultado" : "Siguiente pregunta"} <Arrow /></button>}
          </div>
        </div>
      </section>
    </main>
  );
}
