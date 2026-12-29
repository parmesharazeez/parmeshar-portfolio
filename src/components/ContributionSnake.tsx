"use client";

import { useEffect, useRef, useState } from "react";

const controls = [
  { key: "ArrowLeft", label: "Left", symbol: "←", dx: -1, dy: 0 },
  { key: "ArrowUp", label: "Up", symbol: "↑", dx: 0, dy: -1 },
  { key: "ArrowDown", label: "Down", symbol: "↓", dx: 0, dy: 1 },
  { key: "ArrowRight", label: "Right", symbol: "→", dx: 1, dy: 0 },
];

type Direction = typeof controls[number];
type Game = {
  body: number[];
  direction: Direction;
  food: number;
  status: "running" | "paused" | "over" | "won";
};

// The calendar is column-major, with seven days per column.
function start(): Game {
  return { body: [31, 24, 17], direction: controls[3], food: 59, status: "running" };
}

function advance(game: Game, direction: Direction, levels: number[], random: number): Game {
  if (game.status !== "running") return game;
  const head = game.body[0];
  const width = levels.length / 7;
  const x = (Math.floor(head / 7) + direction.dx + width) % width;
  const y = (head % 7 + direction.dy + 7) % 7;
  const next = x * 7 + y;
  const eating = next === game.food;
  const tail = eating ? game.body : game.body.slice(0, -1);
  if (tail.includes(next)) return { ...game, status: "over" };

  const body = [next, ...tail];
  if (!eating) return { ...game, body, direction };
  const free = levels.map((_, index) => index).filter((index) => !body.includes(index));
  if (!free.length) return { ...game, body, status: "won", food: -1 };
  // Pick an actual contribution first, falling back to any free day.
  const active = free.filter((index) => levels[index] > 0);
  const choices = active.length ? active : free;
  return { ...game, body, direction, food: choices[Math.floor(random * choices.length)] };
}

export function ContributionSnake({ levels, onExit }: { levels: number[]; onExit: () => void }) {
  const [game, setGame] = useState(start);
  const turn = useRef<Direction | null>(null);
  const board = useRef<HTMLDivElement>(null);
  const score = game.body.length - 3;
  const finished = game.status === "over" || game.status === "won";

  useEffect(() => {
    board.current?.focus({ preventScroll: true });
    const pause = () => setGame((g) => g.status === "running" ? { ...g, status: "paused" } : g);
    window.addEventListener("blur", pause);
    return () => window.removeEventListener("blur", pause);
  }, []);

  useEffect(() => {
    if (game.status !== "running") return;
    const timer = window.setInterval(() => {
      const next = turn.current;
      turn.current = null;
      const random = Math.random();
      setGame((g) => advance(g, next ?? g.direction, levels, random));
    }, Math.max(100, 220 - score * 6));
    return () => window.clearInterval(timer);
  }, [levels, game.status, score]);

  function steer(direction: Direction) {
    if (game.status !== "running" || turn.current) return;
    if (direction.dx === -game.direction.dx && direction.dy === -game.direction.dy) return;
    turn.current = direction;
  }

  function toggle() {
    turn.current = null;
    setGame(finished ? start() : { ...game, status: game.status === "running" ? "paused" : "running" });
    board.current?.focus({ preventScroll: true });
  }

  return (
    <div
      ref={board}
      tabIndex={-1}
      aria-label="Snake on the contribution grid"
      className="text-sm font-medium outline-none"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && game.status === "running") {
          setGame((g) => ({ ...g, status: "paused" }));
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") return onExit();
        if (event.key === " " && event.target === board.current) {
          event.preventDefault();
          toggle();
        }
        const direction = controls.find((control) => control.key === event.key);
        if (direction) {
          event.preventDefault();
          steer(direction);
        }
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div aria-live="polite" aria-atomic="true" className="font-arcade flex items-baseline gap-2 text-lg leading-tight sm:gap-3 sm:text-2xl">
          <span className="text-red-400">
            {finished ? (game.status === "won" ? "You won" : "Game over") : "Snake"}
          </span>
          <span className="text-foreground tabular-nums">
            <span className="sr-only">Score </span>
            {String(score).padStart(3, "0")}
          </span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          <button type="button" className="min-h-10 rounded-lg px-2 text-foreground hover:bg-white/5 hover:text-red-300" onClick={toggle}>
            {finished ? "Retry" : game.status === "paused" ? "Resume" : "Pause"}
          </button>
          <button type="button" className="min-h-10 rounded-lg px-2 text-muted-foreground hover:bg-white/5 hover:text-white" onClick={onExit}>
            Exit <span aria-hidden="true" className="ml-1">×</span>
          </button>
        </div>
      </div>
      <div className="grid grid-flow-col grid-rows-7 gap-[5px]" aria-hidden="true">
        {levels.map((level, index) => (
          <span key={index} className={`mx-auto size-[min(3vw,13px)] rounded-full ${
            index === game.body[0] ? "bg-white shadow-[0_0_8px_white]" :
            game.body.includes(index) ? "bg-red-500" :
            index === game.food ? "bg-amber-300 ring-2 ring-amber-300/30" :
            level > 0 ? "bg-red-950" : "bg-[#211919]"
          }`} />
        ))}
      </div>
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <span className="text-foreground/75">Collect the gold dot. Avoid your tail.</span>
        <div className="flex gap-1.5">
          {controls.map((control) => (
            <button
              key={control.key}
              type="button"
              aria-label={control.label}
              className="size-11 touch-manipulation rounded-lg border border-white/15 bg-white/[0.03] text-xl font-semibold hover:border-red-400 active:bg-red-500/25"
              onClick={() => steer(control)}
            >
              {control.symbol}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
