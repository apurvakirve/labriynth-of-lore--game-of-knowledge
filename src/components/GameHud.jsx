import { useRef, useState } from "react";
import {
  Box,
  Compass,
  Flag,
  Flame,
  Gem,
  Lock,
  Pause,
  Play,
  Shield,
  Skull,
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
      className="relative w-[134px] h-[134px] sm:w-[144px] sm:h-[144px] rounded-full bg-[#16120f]/94 border border-[#785e3a] shadow-[inset_0_2px_10px_rgba(0,0,0,0.75),0_10px_24px_rgba(0,0,0,0.55)] touch-none select-none cursor-grab active:cursor-grabbing flex items-center justify-center"
    >
      <div className="absolute inset-3 rounded-full border border-[#594429]/60 pointer-events-none" />
      <span className="absolute top-2 left-1/2 -translate-x-1/2 text-[10px] font-mono-num font-bold text-[#cbb894] pointer-events-none">
        W
      </span>
      <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-mono-num font-bold text-[#a99470] pointer-events-none">
        S
      </span>
      <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono-num font-bold text-[#b8a37e] pointer-events-none">
        A
      </span>
      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono-num font-bold text-[#b8a37e] pointer-events-none">
        D
      </span>

      <div
        className={`w-13 h-13 rounded-full border shadow-lg flex items-center justify-center pointer-events-none transition-colors ${
          knob.active
            ? "bg-[#9c6f29] border-[#e7cfa2] text-[#fff8ea]"
            : "bg-[#282019] border-[#8b6b3e] text-[#d8c39b]"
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
  onOpenChest,
  onAnswerQuiz,
}) {
  const {
    phase,
    hpPercent = 100,
    hasShield,
    weaponPower,
    bladeRank,
    bladeRankName,
    adrenaline = 0,
    monsterDamageBonus,
    comboMultiplier,
    crystals,
    demonsDefeated,
    demonsRemaining = 0,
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
    combatCallout,
    nearestDemon,
    activeQuiz,
    miniMap,
    bannerMessage,
    bannerTone,
  } = hud;

  const isDulled = weaponPower <= 16;
  const isLowHp = hpPercent <= 30;
  const whirlwindReady = adrenaline >= 100;

  const bannerColors =
    bannerTone === "gold"
      ? "bg-[#f3ead8] border-[#8c6936] text-[#1f1710]"
      : bannerTone === "red"
        ? "bg-[#361217]/96 border-[#a83846] text-[#fcecee]"
        : "bg-[#1a1511]/95 border-[#8c6936] text-[#f3ead8]";

  return (
    <div className="fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-3 sm:p-5">
      {/* Top HUD Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Left: Percentage Vitality Bar, Adrenaline, Silver Blade & Monster Threat */}
        <div className="pointer-events-auto bg-[#16120f]/94 border border-[#785e3a] rounded-xl px-4 py-2.5 shadow-[inset_0_1px_0_rgba(255,235,200,0.08),0_10px_24px_rgba(0,0,0,0.55)] flex flex-col gap-2 min-w-[260px]">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 flex-1">
              <span className="text-xs font-semibold text-[#d8c39b]">Vitality</span>
              <div
                className="w-28 sm:w-32 h-2.5 bg-[#29201a] rounded-full overflow-hidden border border-[#544028]"
                role="progressbar"
                aria-valuenow={hpPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`Vitality ${hpPercent}%`}
              >
                <div
                  className={`h-full transition-all duration-150 ${
                    isLowHp ? "bg-[#d94452]" : "bg-[#b33240]"
                  }`}
                  style={{ width: `${hpPercent}%` }}
                />
              </div>
              <span
                className={`font-mono-num text-sm font-bold ${
                  isLowHp ? "text-[#f29aa4]" : "text-[#f6efe0]"
                }`}
              >
                {hpPercent}%
              </span>
              {isLowHp && (
                <span className="text-[11px] font-bold text-[#f29aa4]">Low!</span>
              )}
            </div>

            {hasShield && (
              <div className="text-xs font-semibold text-[#e5b963] flex items-center gap-1 shrink-0">
                <Shield className="w-3.5 h-3.5" />
                <span>Aegis</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#e5dac6]">
            <div className="flex items-center gap-1.5">
              <Sword className={`w-3.5 h-3.5 ${isDulled ? "text-[#9ca3af]" : "text-[#d4a448]"}`} />
              <span className="font-semibold text-[#f6efe0]">Rank {bladeRank}</span>
              <span className="text-[#baa786] hidden md:inline">· {bladeRankName}</span>
              <span
                className={`font-mono-num font-bold ml-0.5 ${
                  isDulled ? "text-[#e07a85]" : "text-[#e5b963]"
                }`}
              >
                {weaponPower} PWR
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <Zap className={`w-3.5 h-3.5 ${whirlwindReady ? "text-[#fde68a]" : "text-[#9f7b44]"}`} />
              <span className={whirlwindReady ? "font-bold text-[#fde68a]" : "text-[#baa786]"}>
                {whirlwindReady ? "Whirlwind Ready!" : `Fury ${adrenaline}%`}
              </span>
            </div>

            {monsterDamageBonus > 0 && (
              <div className="font-semibold text-[#f29aa4] flex items-center gap-1">
                <Skull className="w-3.5 h-3.5 text-[#d14d5c]" />
                <span className="font-mono-num">Enemy +{monsterDamageBonus}% DMG</span>
              </div>
            )}

            {comboMultiplier > 1 && (
              <div className="font-mono-num font-bold text-[#e5b963]">
                ×{comboMultiplier} Streak
              </div>
            )}
          </div>

          {checkpointLabel && (
            <div className="flex items-center gap-1.5 text-[11px] text-[#cbb894]">
              <Flag className="w-3 h-3 text-[#c89643] shrink-0" />
              <span className="truncate">Checkpoint: {checkpointLabel}</span>
            </div>
          )}
        </div>

        {/* Center: District Header, Objective & Close-Combat Duel Bar */}
        <div className="flex flex-col items-center gap-2">
          <div className="bg-[#f3ead8] border border-[#8c6936] rounded-xl px-4 py-2 text-center shadow-[0_10px_28px_rgba(0,0,0,0.48)]">
            <div className="flex items-center justify-center gap-2 text-xs text-[#544028]">
              <Compass className="w-3.5 h-3.5 text-[#754f16]" />
              <span className="font-display text-base font-bold text-[#18110b]">
                District {districtsExplored} · {districtName}
              </span>
              <span aria-hidden="true" className="text-[#9f7b44] hidden sm:inline">·</span>
              <span className="truncate max-w-[150px] font-medium hidden sm:inline">
                {selectionLabel}
              </span>
            </div>
            <div className="text-[11px] font-semibold text-[#6b4612] mt-0.5">
              {objectiveText}
              {demonsRemaining > 0 ? ` · ${demonsRemaining} Foes Left for Purge Bonus` : " · District Cleared!"}
            </div>
          </div>

          {combatCallout && phase === "EXPLORE" && (
            <div className="bg-[#16120f]/95 border border-[#c89643] rounded-lg px-3.5 py-1 text-xs font-mono-num font-bold text-[#fde68a] shadow-lg">
              {combatCallout}
            </div>
          )}

          {nearestDemon && phase === "EXPLORE" && (
            <div className="bg-[#16120f]/95 border border-[#8b4c2f] rounded-xl px-4 py-2 min-w-[275px] shadow-[0_10px_24px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between gap-3 text-xs mb-0.5">
                <span className={nearestDemon.isCursed ? "text-[#f29aa4] font-bold" : "text-[#e5b963] font-bold"}>
                  {nearestDemon.label}
                </span>
                <span className="font-mono-num text-[#e5dac6]">
                  {nearestDemon.hp}/{nearestDemon.maxHp}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px] mb-1.5">
                <span className="text-[#baa786]">
                  {nearestDemon.traitTag} · Hits {nearestDemon.attackDamage}% HP
                </span>
                {nearestDemon.combatState === "WINDUP" ? (
                  <span className="font-bold text-[#f29aa4]">STRIKING — DODGE!</span>
                ) : nearestDemon.combatState === "STAGGER" ? (
                  <span className="font-bold text-[#93c5fd]">STAGGERED!</span>
                ) : nearestDemon.isGuarding ? (
                  <span className="font-bold text-[#e5b963]">SHIELD GUARD</span>
                ) : null}
              </div>
              <div className="w-full h-2 bg-[#2b221c] rounded-full overflow-hidden border border-[#4a3a2c]">
                <div
                  className={nearestDemon.isCursed ? "h-full bg-[#b93848] transition-all duration-100" : "h-full bg-[#c96a2b] transition-all duration-100"}
                  style={{
                    width: `${Math.max(0, (nearestDemon.hp / nearestDemon.maxHp) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Gold, Demons Slain, Audio/Pause & Mini-Map */}
        <div className="pointer-events-auto flex flex-col items-end gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-[#16120f]/94 border border-[#785e3a] rounded-xl px-3.5 py-2 flex items-center gap-3 text-xs shadow-md">
              <div className="flex items-center gap-1.5 font-mono-num font-bold text-[#e5b963]">
                <Gem className="w-4 h-4 text-[#c89643]" />
                <span>{crystals}</span>
              </div>
              <div className="flex items-center gap-1 font-mono-num text-[#e5dac6]">
                <Flame className="w-3.5 h-3.5 text-[#c96a2b]" />
                <span>{demonsDefeated}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? "Unmute" : "Mute"}
              className="p-2.5 rounded-xl bg-[#16120f]/94 border border-[#785e3a] text-[#ebe1ce] hover:border-[#c89643] cursor-pointer shadow-md"
            >
              {muted ? <VolumeX className="w-4 h-4 text-[#d14d5c]" /> : <Volume2 className="w-4 h-4 text-[#d4a448]" />}
            </button>

            {phase === "EXPLORE" && (
              <button
                type="button"
                onClick={onPause}
                aria-label="Pause"
                className="p-2.5 rounded-xl bg-[#16120f]/94 border border-[#785e3a] text-[#ebe1ce] hover:border-[#c89643] cursor-pointer shadow-md"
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
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold shadow-xl ${bannerColors}`}
          >
            {bannerMessage}
          </div>
        </div>
      )}

      {/* Dual-Quiz Chest Modal Overlay */}
      {(phase === "QUIZ_1" || phase === "QUIZ_2") && activeQuiz && (
        <div className="pointer-events-auto self-center my-auto w-full max-w-2xl bg-[#f3ead8] border-2 border-[#8c6936] rounded-xl p-5 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.72)] text-[#1f1710]">
          <div className="flex items-center justify-between gap-4 text-xs mb-2">
            <span className="font-bold text-[#754f16] tracking-wide">
              {activeQuiz.step === 1
                ? "Trial 1 of 2 · Silver Blade Tempering"
                : "Trial 2 of 2 · Gate & Portal Passage"}
              {" · "}
              {activeQuiz.question.subject}
            </span>
            <span className="font-mono-num font-bold text-[#1f1710]">
              {Math.max(0, activeQuiz.timeRemaining).toFixed(1)}s
            </span>
          </div>

          <div className="w-full h-2 bg-[#dfd2b9] rounded-full overflow-hidden mb-4 border border-[#bfa373]">
            <div
              className={activeQuiz.step === 1 ? "h-full bg-[#235c54]" : "h-full bg-[#8e6220]"}
              style={{
                width: `${Math.max(0, (activeQuiz.timeRemaining / activeQuiz.totalTime) * 100)}%`,
              }}
            />
          </div>

          <h2 className="text-base sm:text-lg font-bold text-[#18110b] leading-snug mb-2">
            {activeQuiz.question.prompt}
          </h2>
          <p className="text-xs text-[#544028] mb-4">
            {activeQuiz.step === 1
              ? "Correct strengthens your Silver Sword. Wrong weakens your blade and makes monster strikes deadlier."
              : "Correct unlocks the Golden Avenue & Portal. Wrong weakens your blade, empowers monsters, and opens the Cursed Detour & Portal forward."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {activeQuiz.question.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onAnswerQuiz(idx)}
                className="text-left px-3.5 py-3 rounded-lg bg-[#fbf6ea] hover:bg-[#e6d7ba] border border-[#bfa373] hover:border-[#754f16] text-sm font-medium text-[#1f1710] transition-colors flex items-start gap-2.5 cursor-pointer"
              >
                <span className="font-mono-num font-bold text-[#754f16] shrink-0">
                  {idx + 1}.
                </span>
                <span>{opt}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Manual Controls: Left Movement Pad + Right 4-Action Combat Cluster */}
      {phase === "EXPLORE" && (
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          {/* Bottom-Left Analog Joystick */}
          <div className="pointer-events-auto flex flex-col items-start gap-1.5">
            <MoveJoystick onAnalogMove={onAnalogMove} />
            <div className="text-[11px] font-medium text-[#d6c9b2] pl-1 hidden sm:block drop-shadow">
              WASD / Stick Move · Drag Turn · Click / J Sword Slash · E Chest
            </div>
          </div>

          {/* Bottom-Right Action Cluster */}
          <div className="pointer-events-auto flex flex-col items-end gap-2">
            <button
              type="button"
              disabled={!nearbyChest}
              onClick={onOpenChest}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shadow-lg ${
                nearbyChest && !chestSealed
                  ? "bg-[#9c6f29] hover:bg-[#865e21] border-[#e7cfa2] text-[#fff8ea] cursor-pointer"
                  : nearbyChest && chestSealed
                    ? "bg-[#361217]/95 border-[#a83846] text-[#fcecee] cursor-pointer"
                    : "bg-[#16120f]/86 border-[#4e3d26] text-[#9b8970] cursor-not-allowed"
              }`}
            >
              {nearbyChest && chestSealed ? (
                <>
                  <Lock className="w-4 h-4 text-[#f29aa4]" />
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

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-[#16120f]/94 border border-[#785e3a] rounded-xl p-2 shadow-[inset_0_1px_0_rgba(255,235,200,0.08),0_12px_28px_rgba(0,0,0,0.6)]">
              <button
                type="button"
                onClick={onToggleSprint}
                className={`px-3 py-2.5 rounded-lg border text-xs font-bold flex flex-col items-center justify-center min-w-[70px] cursor-pointer transition-colors whitespace-nowrap ${
                  sprinting
                    ? "bg-[#9c6f29] text-[#fff8ea] border-[#e7cfa2]"
                    : "bg-[#251d17] hover:bg-[#32271e] text-[#ebe1ce] border-[#6d5432]"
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
                className="px-3 py-2.5 rounded-lg bg-[#251d17] hover:bg-[#32271e] active:bg-[#9c6f29] active:text-[#fff8ea] border border-[#6d5432] text-[#ebe1ce] text-xs font-bold flex flex-col items-center justify-center min-w-[70px] touch-none select-none cursor-pointer whitespace-nowrap"
              >
                <span>JUMP</span>
                <span className="text-[10px] font-mono-num opacity-80">Space</span>
              </button>

              <HoldButton
                ariaLabel="Duck or Dodge (C / Ctrl)"
                onHoldChange={onDuckHold}
                className="px-3 py-2.5 rounded-lg bg-[#251d17] hover:bg-[#32271e] active:bg-[#9c6f29] active:text-[#fff8ea] border border-[#6d5432] text-[#ebe1ce] text-xs font-bold flex flex-col items-center justify-center min-w-[70px] whitespace-nowrap"
              >
                <span>DODGE</span>
                <span className="text-[10px] font-mono-num opacity-80">C / Ctrl</span>
              </HoldButton>

              <button
                type="button"
                aria-label="Silver Sword Slash (J / Q / Click)"
                onPointerDown={(e) => {
                  e.preventDefault();
                  onSlash();
                }}
                className={`px-4 py-2.5 rounded-lg border text-xs font-bold flex flex-col items-center justify-center min-w-[96px] shadow-md touch-none select-none cursor-pointer whitespace-nowrap transition-colors ${
                  whirlwindReady
                    ? "bg-[#b07b26] hover:bg-[#c48b2f] border-[#fde68a] text-[#fffbeb]"
                    : "bg-[#8e6220] hover:bg-[#a37328] active:bg-[#b88435] border-[#dfbe83] text-[#fff8ea]"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Sword className="w-3.5 h-3.5" />
                  <span>
                    {whirlwindReady
                      ? "WHIRLWIND"
                      : slashComboStep > 0
                        ? `SLASH ×${slashComboStep}`
                        : "SLASH"}
                  </span>
                </span>
                <span className="text-[10px] font-mono-num opacity-85">J / Click</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pause Overlay */}
      {phase === "PAUSED" && (
        <div className="fixed inset-0 z-30 pointer-events-auto flex items-center justify-center bg-[#0d0a07]/75 p-4">
          <div className="w-full max-w-sm bg-[#f3ead8] border-2 border-[#8c6936] rounded-xl p-6 text-center space-y-4 text-[#1f1710] shadow-2xl">
            <h2 className="font-display text-3xl font-bold text-[#18110b]">Expedition Paused</h2>
            <p className="text-sm text-[#544028]">
              Catch your breath before continuing through {districtName}.
            </p>
            <div className="flex flex-col gap-2.5 pt-2">
              <button
                type="button"
                onClick={onResume}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#8e6220] hover:bg-[#775017] text-[#faf4e8] font-semibold cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Resume Exploration</span>
              </button>
              <button
                type="button"
                onClick={onReturnToTitle}
                className="w-full py-2.5 rounded-lg bg-[#e6d7ba] hover:bg-[#dcc7a1] border border-[#9f7b44] text-[#1f1710] text-sm font-medium cursor-pointer"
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
