import { useRef, useState } from "react";
import {
  Box,
  Compass,
  Flag,
  Flame,
  Gem,
  Heart,
  Lock,
  Pause,
  Play,
  Shield,
  Sword,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import MiniMapCompass from "./MiniMapCompass.jsx";

function MoveJoystick({ onAnalogMove }) {
  const padRef = useRef(null);
  const pointerIdRef = useRef(null);
  const [knob, setKnob] = useState({ x: 0, y: 0, active: false });

  const updateFromClient = (clientX, clientY) => {
    const el = padRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = 42;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    setKnob({ x: dx, y: dy, active: true });

    let move = -dy / maxR;
    let turn = -dx / maxR;
    if (Math.abs(move) < 0.12) move = 0;
    if (Math.abs(turn) < 0.12) turn = 0;
    onAnalogMove(move, turn);
  };

  const resetStick = () => {
    pointerIdRef.current = null;
    setKnob({ x: 0, y: 0, active: false });
    onAnalogMove(0, 0);
  };

  return (
    <div
      ref={padRef}
      role="application"
      aria-label="Explorer Movement Joystick (W A S D)"
      onPointerDown={(e) => {
        e.preventDefault();
        pointerIdRef.current = e.pointerId;
        e.currentTarget.setPointerCapture?.(e.pointerId);
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (pointerIdRef.current !== e.pointerId) return;
        updateFromClient(e.clientX, e.clientY);
      }}
      onPointerUp={(e) => {
        if (pointerIdRef.current === e.pointerId) resetStick();
      }}
      onPointerCancel={(e) => {
        if (pointerIdRef.current === e.pointerId) resetStick();
      }}
      onLostPointerCapture={() => {
        if (pointerIdRef.current !== null) resetStick();
      }}
      className="relative w-[134px] h-[134px] sm:w-[144px] sm:h-[144px] rounded-full bg-[#18130d]/92 border-2 border-[#b68938]/75 shadow-xl touch-none select-none cursor-grab active:cursor-grabbing flex items-center justify-center"
    >
      <div className="absolute inset-3 rounded-full border border-[#8e6728]/45 pointer-events-none" />
      <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono-num font-bold text-amber-200/80 pointer-events-none">
        W
      </span>
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono-num font-bold text-amber-200/70 pointer-events-none">
        S
      </span>
      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono-num font-bold text-amber-200/75 pointer-events-none">
        A
      </span>
      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono-num font-bold text-amber-200/75 pointer-events-none">
        D
      </span>

      <div
        className={`w-13 h-13 rounded-full border-2 shadow-lg flex items-center justify-center pointer-events-none transition-colors ${
          knob.active
            ? "bg-amber-400 border-amber-100 text-stone-950"
            : "bg-[#2e2317] border-[#c58b2b] text-amber-200"
        }`}
        style={{
          transform: `translate(${knob.x}px, ${knob.y}px)`,
        }}
      >
        <Compass className="w-5 h-5" />
      </div>
    </div>
  );
}

function HoldButton({ onHoldChange, className, ariaLabel, children }) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onPointerDown={(e) => {
        e.preventDefault();
        e.currentTarget.setPointerCapture?.(e.pointerId);
        onHoldChange(true);
      }}
      onPointerUp={() => onHoldChange(false)}
      onPointerCancel={() => onHoldChange(false)}
      onLostPointerCapture={() => onHoldChange(false)}
      className={`touch-none select-none cursor-pointer ${className}`}
    >
      {children}
    </button>
  );
}

export default function GameHud({
  hud,
  selectionLabel,
  muted,
  onToggleMute,
  onPause,
  onResume,
  onReturnToTitle,
  onAnalogMove,
  onToggleSprint,
  onJump,
  onDuckHold,
  onSlash,
  onCastHold,
  onOpenChest,
  onAnswerQuiz,
}) {
  const {
    phase,
    hp,
    maxHp,
    hasShield,
    weaponPower,
    spellTier,
    spellTierName,
    comboMultiplier,
    crystals,
    demonsDefeated,
    districtsExplored,
    districtName,
    objectiveText,
    chestSealed,
    waystonesCollected,
    waystonesRequired,
    checkpointLabel,
    sprinting,
    nearbyChest,
    slashComboStep,
    nearestDemon,
    activeQuiz,
    miniMap,
    bannerMessage,
    bannerTone,
  } = hud;

  const bannerColors =
    bannerTone === "gold"
      ? "bg-[#f7eedb]/96 border-[#b68938] text-[#241a10]"
      : bannerTone === "red"
        ? "bg-[#3d111b]/95 border-rose-400/75 text-rose-50"
        : "bg-[#0d1f3a]/95 border-sky-400/75 text-sky-50";

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-3 sm:p-5">
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Left: Core Explorer Vitals & G.One Gauntlet */}
        <div className="pointer-events-auto bg-[#18130d]/92 border border-[#b68938]/70 rounded-2xl px-4 py-2.5 shadow-lg flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="flex items-center gap-1" aria-label={`Health ${hp} of ${maxHp}`}>
              {Array.from({ length: maxHp }).map((_, idx) => (
                <Heart
                  key={idx}
                  className={`w-4 h-4 ${
                    idx < hp ? "text-emerald-400 fill-emerald-400" : "text-stone-700"
                  }`}
                />
              ))}
            </div>

            <div className="text-xs text-stone-200 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span className="font-bold text-white">Tier {spellTier}</span>
              <span className="text-stone-300 hidden md:inline">· {spellTierName}</span>
              <span className="font-mono-num text-sky-300 font-bold ml-1">
                {weaponPower} PWR
              </span>
            </div>

            {comboMultiplier > 1 && (
              <div className="text-xs font-mono-num font-bold text-amber-300">
                ×{comboMultiplier} Combo
              </div>
            )}

            {hasShield && (
              <div className="text-xs font-semibold text-cyan-300 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                <span>Shield</span>
              </div>
            )}
          </div>

          {checkpointLabel && (
            <div className="flex items-center gap-1.5 text-[11px] text-amber-200/90">
              <Flag className="w-3 h-3 text-amber-400 shrink-0" />
              <span className="truncate">Checkpoint: {checkpointLabel}</span>
            </div>
          )}
        </div>

        {/* Center: District Biome, Objective & Nearest Demon Bar */}
        <div className="flex flex-col items-center gap-2">
          <div className="bg-[#f7eedb]/95 border-2 border-[#b68938] rounded-2xl px-4 py-2 text-center shadow-lg">
            <div className="flex items-center justify-center gap-2 text-xs text-[#5c452a]">
              <Compass className="w-3.5 h-3.5 text-[#8f5b12]" />
              <span className="font-display text-base font-bold text-[#1e140a]">
                District {districtsExplored} · {districtName}
              </span>
              <span aria-hidden="true" className="text-[#a98b58] hidden sm:inline">·</span>
              <span className="truncate max-w-[150px] font-medium hidden sm:inline">
                {selectionLabel}
              </span>
            </div>
            <div className="text-[11px] font-semibold text-[#7c4e0b] mt-0.5">
              {objectiveText}
            </div>
          </div>

          {nearestDemon && phase === "EXPLORE" && (
            <div className="bg-[#18130d]/95 border border-orange-400/65 rounded-xl px-4 py-2 min-w-[260px] shadow-md">
              <div className="flex items-center justify-between gap-3 text-xs mb-0.5">
                <span className={nearestDemon.isCursed ? "text-rose-300 font-bold" : "text-orange-300 font-bold"}>
                  {nearestDemon.label}
                </span>
                <span className="font-mono-num text-stone-200">
                  {nearestDemon.hp}/{nearestDemon.maxHp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[10px] mb-1.5">
                <span className="text-stone-300">{nearestDemon.traitTag}</span>
                {nearestDemon.combatState === "WINDUP" ? (
                  <span className="font-bold text-rose-300">STRIKING — DODGE!</span>
                ) : nearestDemon.combatState === "STAGGER" ? (
                  <span className="font-bold text-sky-300">STAGGERED!</span>
                ) : nearestDemon.isGuarding ? (
                  <span className="font-bold text-amber-300">SHIELD GUARD</span>
                ) : null}
              </div>
              <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                <div
                  className={nearestDemon.isCursed ? "h-full bg-rose-500 transition-all duration-100" : "h-full bg-orange-500 transition-all duration-100"}
                  style={{
                    width: `${Math.max(0, (nearestDemon.hp / nearestDemon.maxHp) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Crystals, Demons, Audio/Pause & Mini-Map */}
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-[#18130d]/92 border border-[#b68938]/70 rounded-xl px-3.5 py-2 flex items-center gap-3 text-xs shadow-md">
              <div className="flex items-center gap-1.5 font-mono-num font-bold text-amber-300">
                <Gem className="w-4 h-4 text-amber-400" />
                <span>{crystals}</span>
              </div>
              <div className="flex items-center gap-1 font-mono-num text-stone-200">
                <Flame className="w-3.5 h-3.5 text-orange-400" />
                <span>{demonsDefeated}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="p-2.5 rounded-xl bg-[#18130d]/92 border border-[#b68938]/70 text-stone-100 hover:border-amber-300 cursor-pointer shadow-md"
            >
              {muted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-amber-300" />}
            </button>

            {phase === "EXPLORE" && (
              <button
                type="button"
                onClick={onPause}
                aria-label="Pause"
                className="p-2.5 rounded-xl bg-[#18130d]/92 border border-[#b68938]/70 text-stone-100 hover:border-amber-300 cursor-pointer shadow-md"
              >
                <Pause className="w-4 h-4" />
              </button>
            )}
          </div>

          {phase === "EXPLORE" && <MiniMapCompass miniMap={miniMap} />}
        </div>
      </div>

      {/* Transient Event Banner */}
      {bannerMessage && (
        <div className="self-center mt-2">
          <div
            className={`px-4 py-2 rounded-xl border-2 text-xs sm:text-sm font-bold shadow-xl ${bannerColors}`}
          >
            {bannerMessage}
          </div>
        </div>
      )}

      {/* Dual-Quiz Chest Modal Overlay */}
      {(phase === "QUIZ_1" || phase === "QUIZ_2") && activeQuiz && (
        <div className="pointer-events-auto self-center my-auto w-full max-w-2xl bg-[#f7eedb]/97 border-2 border-[#b68938] rounded-2xl p-5 sm:p-7 shadow-2xl text-[#241a10]">
          <div className="flex items-center justify-between gap-4 text-xs mb-2">
            <span className="font-bold text-[#8f5b12] uppercase tracking-wide">
              {activeQuiz.step === 1
                ? "Quiz 1 of 2 · Gauntlet Power-Up"
                : "Quiz 2 of 2 · Gate & Portal Unlock"}
              {" · "}
              {activeQuiz.question.subject}
            </span>
            <span className="font-mono-num font-bold text-[#16314c]">
              {Math.max(0, activeQuiz.timeRemaining).toFixed(1)}s
            </span>
          </div>

          <div className="w-full h-2 bg-[#dfd0ae] rounded-full overflow-hidden mb-4 border border-[#c8ae7d]">
            <div
              className={activeQuiz.step === 1 ? "h-full bg-[#0284c7]" : "h-full bg-[#b87b1f]"}
              style={{
                width: `${Math.max(0, (activeQuiz.timeRemaining / activeQuiz.totalTime) * 100)}%`,
              }}
            />
          </div>

          <h2 className="text-base sm:text-lg font-bold text-[#1e140a] leading-snug mb-2">
            {activeQuiz.question.prompt}
          </h2>
          <p className="text-xs text-[#5c452a] mb-4">
            {activeQuiz.step === 1
              ? "Answer correctly to upgrade your G.One spell tier and Weapon Power."
              : "Answer correctly to open the Golden Avenue & Ancient Portal; wrong opens the Cursed Catacomb route."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {activeQuiz.question.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onAnswerQuiz(idx)}
                className="text-left px-3.5 py-3 rounded-xl bg-[#fbf4e4] hover:bg-[#e8d5ac] border border-[#c8ae7d] hover:border-[#8f5b12] text-sm font-medium text-[#241a10] transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <span className="font-mono-num font-bold text-[#8f5b12] shrink-0">
                  {idx + 1}.
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Manual Controls: Left Movement Pad + Right Action Cluster */}
      {phase === "EXPLORE" && (
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          {/* Bottom-Left Analog Joystick */}
          <div className="pointer-events-auto flex flex-col items-start gap-1.5">
            <MoveJoystick onAnalogMove={onAnalogMove} />
            <div className="text-[10px] font-medium text-stone-300/85 pl-1 hidden sm:block">
              WASD / Stick Move · Drag Turn · Click Slash · F / R-Click Sign
            </div>
          </div>

          {/* Bottom-Right Action Cluster */}
          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <button
              type="button"
              disabled={!nearbyChest}
              onClick={onOpenChest}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shadow-lg ${
                nearbyChest && !chestSealed
                  ? "bg-amber-400 hover:bg-amber-300 border-amber-200 text-stone-950 cursor-pointer"
                  : nearbyChest && chestSealed
                    ? "bg-[#3d111b]/95 border-rose-400/75 text-rose-100 cursor-pointer"
                    : "bg-[#18130d]/82 border-[#5a4424]/60 text-stone-400 cursor-not-allowed"
              }`}
            >
              {nearbyChest && chestSealed ? (
                <>
                  <Lock className="w-4 h-4 text-rose-300" />
                  <span>
                    Sealed · Find Waystone ({waystonesCollected}/{waystonesRequired})
                  </span>
                </>
              ) : (
                <>
                  <Box className="w-4 h-4" />
                  <span>{nearbyChest ? "Open Treasure Chest (E)" : "Chest Nearby: E"}</span>
                </>
              )}
            </button>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 bg-[#18130d]/90 border border-[#b68938]/65 rounded-2xl p-2.5 shadow-xl">
              <button
                type="button"
                onClick={onToggleSprint}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex flex-col items-center justify-center min-w-[68px] cursor-pointer transition-colors ${
                  sprinting
                    ? "bg-amber-400 text-stone-950 border-amber-200"
                    : "bg-[#2a2117] hover:bg-[#3a2d1f] text-stone-100 border-[#8e6728]"
                }`}
              >
                <span>{sprinting ? "RUN" : "WALK"}</span>
                <span className="text-[10px] font-mono-num opacity-80">Shift</span>
              </button>

              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  onJump();
                }}
                className="px-3 py-2.5 rounded-xl bg-[#2a2117] hover:bg-[#3a2d1f] active:bg-[#c58b2b] active:text-[#1a1106] border border-[#8e6728] text-stone-100 text-xs font-bold flex flex-col items-center justify-center min-w-[68px] touch-none select-none cursor-pointer"
              >
                <span>JUMP</span>
                <span className="text-[10px] font-mono-num opacity-80">Space</span>
              </button>

              <HoldButton
                ariaLabel="Duck or Dodge (C / Ctrl)"
                onHoldChange={onDuckHold}
                className="px-3 py-2.5 rounded-xl bg-[#2a2117] hover:bg-[#3a2d1f] active:bg-[#c58b2b] active:text-[#1a1106] border border-[#8e6728] text-stone-100 text-xs font-bold flex flex-col items-center justify-center min-w-[68px]"
              >
                <span>DODGE</span>
                <span className="text-[10px] font-mono-num opacity-80">C / Ctrl</span>
              </HoldButton>

              <button
                type="button"
                aria-label="Silver Sword Slash (J / Q / Left Click)"
                onPointerDown={(e) => {
                  e.preventDefault();
                  onSlash();
                }}
                className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 active:bg-amber-200 border border-amber-100 text-stone-950 text-xs font-bold flex flex-col items-center justify-center min-w-[82px] shadow-lg touch-none select-none cursor-pointer"
              >
                <span className="flex items-center gap-1">
                  <Sword className="w-3.5 h-3.5" />
                  <span>{slashComboStep > 0 ? `SLASH ×${slashComboStep}` : "SLASH"}</span>
                </span>
                <span className="text-[10px] font-mono-num opacity-85">J / Click</span>
              </button>

              <HoldButton
                ariaLabel="Cast G.One Sign Spell (F / Right Click)"
                onHoldChange={onCastHold}
                className="px-3.5 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 active:bg-sky-200 border border-sky-200 text-slate-950 text-xs font-bold flex flex-col items-center justify-center min-w-[82px] shadow-lg"
              >
                <span className="flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>SIGN T{spellTier}</span>
                </span>
                <span className="text-[10px] font-mono-num opacity-85">F / R-Click</span>
              </HoldButton>
            </div>
          </div>
        </div>
      )}

      {/* Pause Overlay */}
      {phase === "PAUSED" && (
        <div className="fixed inset-0 z-30 pointer-events-auto flex items-center justify-center bg-[#130e08]/72 p-4">
          <div className="w-full max-w-sm bg-[#f7eedb] border-2 border-[#b68938] rounded-2xl p-6 text-center space-y-4 text-[#241a10] shadow-2xl">
            <h2 className="font-display text-3xl font-bold text-[#1e140a]">Game Paused</h2>
            <p className="text-sm text-[#5c452a]">
              Catch your breath before continuing through {districtName}.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={onResume}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#b87b1f] hover:bg-[#a36a14] text-[#fffaf0] font-semibold cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Resume Exploration</span>
              </button>
              <button
                type="button"
                onClick={onReturnToTitle}
                className="w-full py-2.5 rounded-xl bg-[#ead9b7] hover:bg-[#e1cb9e] border border-[#b68938] text-[#241a10] text-sm font-medium cursor-pointer"
              >
                Change Curriculum
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
