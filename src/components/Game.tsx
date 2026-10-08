"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { createTiles, initialRotations, LEVELS, openDirections, poweredTiles, type Direction } from "@/lib/puzzle";

const lineEnds: Record<Direction, [number, number]> = {
  0: [50, 0],
  1: [100, 50],
  2: [50, 100],
  3: [0, 50],
};

const directionLabels: Record<Direction, string> = { 0: "góra", 1: "prawo", 2: "dół", 3: "lewo" };
const completionStorageKey = "light-puzzle-completed:v1";
const completionChangedEvent = "light-puzzle-completed-change";

function readStoredCompletion() {
  try {
    return window.localStorage.getItem(completionStorageKey) ?? window.localStorage.getItem("light-puzzle-completed");
  } catch {
    return null;
  }
}

function subscribeToCompletionChanges(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === null || event.key === completionStorageKey || event.key === "light-puzzle-completed") onChange();
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(completionChangedEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(completionChangedEvent, onChange);
  };
}

function serverCompletionSnapshot() { return null; }

function parseCompleted(stored: string | null): number[] {
  try {
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed) ? parsed.filter((value): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0 && value < LEVELS.length) : [];
  } catch {
    return [];
  }
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export default function Game() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [rotations, setRotations] = useState(() => initialRotations(LEVELS[0]));
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [sessionCompleted, setSessionCompleted] = useState<number[]>([]);
  const storedCompletion = useSyncExternalStore(subscribeToCompletionChanges, readStoredCompletion, serverCompletionSnapshot);
  const completed = useMemo(() => [...new Set([...parseCompleted(storedCompletion), ...sessionCompleted])], [storedCompletion, sessionCompleted]);
  const [hintPosition, setHintPosition] = useState<number | null>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const level = LEVELS[levelIndex];
  const tiles = useMemo(() => createTiles(level), [level]);
  const powered = useMemo(() => poweredTiles(level, tiles, rotations), [level, tiles, rotations]);
  const won = powered.has(level.path[level.path.length - 1]);

  useEffect(() => {
    if (won) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [won, levelIndex]);

  function rememberCompletion(index: number) {
    if (completed.includes(index)) return;
    const next = [...completed, index].sort((a, b) => a - b);
    try {
      window.localStorage.setItem(completionStorageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(completionChangedEvent));
    } catch {
      // Keep completion visible for this visit even when storage is unavailable.
      setSessionCompleted(next);
    }
  }

  function applyRotation(index: number, nextRotation: number) {
    if (won || tiles[index].kind === "source" || tiles[index].kind === "target") return;
    const next = [...rotations];
    next[index] = nextRotation % 4;
    setRotations(next);
    setMoves((value) => value + 1);
    setHintPosition(null);
    if (poweredTiles(level, tiles, next).has(level.path[level.path.length - 1])) rememberCompletion(levelIndex);
  }

  function selectLevel(index: number) {
    setLevelIndex(index);
    setRotations(initialRotations(LEVELS[index]));
    setMoves(0);
    setSeconds(0);
    setHintPosition(null);
  }

  function resetLevel() {
    setRotations(initialRotations(level));
    setMoves(0);
    setSeconds(0);
    setHintPosition(null);
  }

  function showHint() {
    const index = level.path.slice(1, -1).find((position) => {
      const current = openDirections(tiles[position], rotations[position]).sort().join("");
      const expected = [...tiles[position].base].sort().join("");
      return current !== expected;
    });
    if (index !== undefined) {
      applyRotation(index, 0);
      setHintPosition(index);
    }
  }

  function handleBoardKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!(event.target instanceof HTMLButtonElement)) return;
    const current = Number(event.target.dataset.index);
    const offsets: Record<string, number> = { ArrowUp: -level.size, ArrowRight: 1, ArrowDown: level.size, ArrowLeft: -1 };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const next = current + offsets[event.key];
    if (next < 0 || next >= tiles.length) return;
    if (event.key === "ArrowRight" && current % level.size === level.size - 1) return;
    if (event.key === "ArrowLeft" && current % level.size === 0) return;
    tileRefs.current[next]?.focus();
  }

  return (
    <div className="game-shell" id="gra">
      <div className="game-topline">
        <div>
          <span className="eyebrow eyebrow-light">GRA LOGICZNA ONLINE</span>
          <h2>Połącz światło.</h2>
          <p>Obracaj fragmenty trasy, aż jasna linia dotrze do końca.</p>
        </div>
        <div className="game-level-count"><strong>{String(levelIndex + 1).padStart(2, "0")}</strong><span>/ {String(LEVELS.length).padStart(2, "0")} poziomów</span></div>
      </div>

      <div className="game-content">
        <div className="board-area">
          <div className="board-frame">
            <div className="board-corner board-corner-tl" /><div className="board-corner board-corner-tr" />
            <div className="board-corner board-corner-bl" /><div className="board-corner board-corner-br" />
            <div className="puzzle-board" style={{ "--board-size": level.size } as CSSProperties} onKeyDown={handleBoardKeyDown} role="group" aria-describedby="game-keyboard-help" aria-label={`Plansza ${level.title}, ${level.size} na ${level.size} pól`}>
              {tiles.map((tile, index) => {
                const active = powered.has(index);
                const fixed = tile.kind === "source" || tile.kind === "target";
                const row = Math.floor(index / level.size) + 1;
                const column = index % level.size + 1;
                return (
                  <button
                    key={`${levelIndex}-${index}`}
                    ref={(node) => { tileRefs.current[index] = node; }}
                    data-index={index}
                    className={`tile tile-${tile.kind}${active ? " tile-active" : ""}${won && tile.kind === "target" ? " tile-won" : ""}`}
                    onClick={() => applyRotation(index, rotations[index] + 1)}
                    aria-label={`${tile.kind === "source" ? "Źródło światła" : tile.kind === "target" ? "Cel" : "Fragment trasy"}, rząd ${row}, kolumna ${column}. Kierunki: ${openDirections(tile, rotations[index]).map((direction) => directionLabels[direction]).join(", ")}. ${active ? "Połączony ze źródłem światła" : "Niepołączony ze źródłem światła"}.${fixed ? " Stały element." : won ? " Poziom ukończony." : " Naciśnij, aby obrócić o 90 stopni."}`}
                    aria-disabled={fixed || won}
                    title={fixed ? tile.kind === "source" ? "Początek trasy" : "Koniec trasy" : "Obróć o 90°"}
                    type="button"
                  >
                    <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                      {openDirections(tile, rotations[index]).map((direction) => (
                        <g key={direction}>
                          <line className="pipe-base" x1="50" y1="50" x2={lineEnds[direction][0]} y2={lineEnds[direction][1]} />
                          <line className="pipe-light" x1="50" y1="50" x2={lineEnds[direction][0]} y2={lineEnds[direction][1]} />
                        </g>
                      ))}
                      <circle className="tile-center" cx="50" cy="50" r={tile.kind === "source" || tile.kind === "target" ? "16" : "10"} />
                      {tile.kind === "source" && <circle className="tile-core" cx="50" cy="50" r="6" />}
                      {tile.kind === "target" && <circle className="tile-target-center" cx="50" cy="50" r="6" />}
                    </svg>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="board-legend"><span><i className="legend-dot source-dot" />Początek</span><span><i className="legend-dot target-dot" />Cel</span><span><i className="legend-line" />Połączona droga</span></div>
        </div>

        <div className="game-sidebar">
          <div className="level-heading"><span className="eyebrow eyebrow-light">AKTUALNE WYZWANIE</span><h3>{level.title}</h3><p>{level.subtitle}</p></div>
          <div className="game-stats"><div><span>RUCHY</span><strong>{String(moves).padStart(2, "0")}</strong></div><div><span>CZAS</span><strong>{formatTime(seconds)}</strong></div></div>
          <div className={`game-message${won ? " game-message-won" : ""}`} role="status" aria-live="polite">
            <span className="message-symbol">{won ? "✦" : "↗"}</span>
            <div><strong>{won ? "Światło dotarło do celu!" : hintPosition !== null ? "Jeden fragment jest na miejscu" : "Mały ruch, duża zmiana"}</strong><p>{won ? levelIndex < LEVELS.length - 1 ? "Świetnie! Wybierz następny poziom lub ułóż trasę jeszcze raz." : "Finał rozwiązany! Możesz wrócić do dowolnej planszy i spróbować ponownie." : hintPosition !== null ? `Podpowiedź ustawiła płytkę: rząd ${Math.floor(hintPosition / level.size) + 1}, kolumna ${hintPosition % level.size + 1}. Poszukaj kolejnego połączenia.` : "Dotknij płytki, aby obrócić ją o 90°. Połącz jasną linię z punktem końcowym."}</p></div>
          </div>
          <div className="game-actions">
            {won && levelIndex < LEVELS.length - 1 ? <button className="button button-coral" onClick={() => selectLevel(levelIndex + 1)} type="button">Następny poziom <span aria-hidden="true">↗</span></button> : <button className="button button-coral" onClick={showHint} disabled={won} type="button">Pokaż jeden ruch <span aria-hidden="true">✦</span></button>}
            <button className="button button-outline-light" onClick={resetLevel} type="button">Zacznij od nowa <span aria-hidden="true">↻</span></button>
          </div>
          <p className="game-note" id="game-keyboard-help">Bez pośpiechu i bez limitu prób. Strzałki na klawiaturze przenoszą między polami, Enter lub spacja obraca płytkę. Początek i cel pozostają nieruchome.</p>
        </div>
      </div>

      <div className="level-strip" aria-label="Wybierz poziom">
        {LEVELS.map((item, index) => <button key={item.title} className={`level-tab${levelIndex === index ? " level-tab-current" : ""}`} onClick={() => selectLevel(index)} type="button" aria-label={`Poziom ${index + 1}: ${item.title}. ${item.difficulty}.${completed.includes(index) ? " Ukończony." : ""}`} aria-current={levelIndex === index ? "step" : undefined}><span className="level-tab-number">{String(index + 1).padStart(2, "0")}</span><span><strong>{item.title}</strong><small>{item.difficulty}</small></span><span className="level-tab-check" aria-hidden="true">{completed.includes(index) ? "✓" : "↗"}</span></button>)}
      </div>
    </div>
  );
}
