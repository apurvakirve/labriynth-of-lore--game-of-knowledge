/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import GameHud from "./components/GameHud.jsx";
import RevisionChestModal from "./components/RevisionChestModal.jsx";
import TitleScreen from "./components/TitleScreen.jsx";
import { formatSelectionBadge } from "./data/curriculum.js";
import { AncientCityEngine } from "./game/AncientCityEngine.js";
import { soundEngine } from "./game/soundEngine.js";

const INITIAL_HUD = {
  phase: "TITLE",
  hp: 5,
  maxHp: 5,
  hasShield: false,
  weaponPower: 20,
  spellTier: 1,
  spellTierName: "Blue Energy Bolt",
  comboMultiplier: 1,
  crystals: 0,
  demonsDefeated: 0,
  districtsExplored: 1,
  districtName: "Heritage Bazaar",
  objectiveText: "Open the Shrine Chest",
  waystonesCollected: 0,
  waystonesRequired: 0,
  chestSealed: false,
  sprinting: false,
  sprintToggled: false,
  nearbyChest: false,
  slashComboStep: 0,
  canRespawnCheckpoint: false,
  checkpointLabel: null,
  nearestDemon: null,
  activeQuiz: null,
  miniMap: null,
  bannerMessage: null,
  bannerTone: "cyan",
  mistakes: [],
};

export default function App() {
  const canvasMountRef = useRef(null);
  const engineRef = useRef(null);

  const [selection, setSelection] = useState({
    stage: "school",
    classOrCourse: "Class 6",
    focusTopic: "",
  });
  const [aiQuestions, setAiQuestions] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [muted, setMuted] = useState(false);
  const [hud, setHud] = useState(INITIAL_HUD);

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const engine = new AncientCityEngine(mount, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;

    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleSelectionChange = (next) => {
    setSelection(next);
    setAiQuestions([]);
    setAiError(null);
  };

  const handleToggleMute = () => {
    soundEngine.unlock();
    const nowMuted = soundEngine.toggleMute();
    setMuted(nowMuted);
  };

  const handleGenerateAi = async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch("/api/questions/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stage: selection.stage,
          classOrCourse: selection.classOrCourse,
          stream: selection.stream,
          focusTopic: selection.focusTopic,
          count: 12,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to generate AI questions.");
      }
      const list = Array.isArray(data.questions) ? data.questions : [];
      setAiQuestions(list);
      engineRef.current?.addAiQuestions(list);
    } catch (err) {
      setAiError(
        err instanceof Error ? err.message : "Could not generate AI questions.",
      );
    } finally {
      setAiLoading(false);
    }
  };

  const handleStartRun = () => {
    engineRef.current?.startRun(selection, aiQuestions);
  };

  const selectionLabel = formatSelectionBadge(selection);

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#070b17]">
      <div
        ref={canvasMountRef}
        className="fixed inset-0 z-0"
        aria-label="Labyrinth of Lore 3D temple viewport"
      />

      {hud.phase === "TITLE" && (
        <TitleScreen
          selection={selection}
          onChangeSelection={handleSelectionChange}
          aiQuestionsCount={aiQuestions.length}
          aiLoading={aiLoading}
          aiError={aiError}
          onGenerateAi={handleGenerateAi}
          onStartRun={handleStartRun}
          muted={muted}
          onToggleMute={handleToggleMute}
        />
      )}

      {hud.phase !== "TITLE" && hud.phase !== "GAME_OVER" && (
        <GameHud
          hud={hud}
          selectionLabel={selectionLabel}
          muted={muted}
          onToggleMute={handleToggleMute}
          onPause={() => engineRef.current?.pause()}
          onResume={() => engineRef.current?.resume()}
          onReturnToTitle={() => engineRef.current?.returnToTitle()}
          onAnalogMove={(move, turn) => engineRef.current?.setAnalogInput(move, turn)}
          onToggleSprint={() => engineRef.current?.toggleSprint()}
          onJump={() => engineRef.current?.jump()}
          onDuckHold={(active) => engineRef.current?.setDuck(active)}
          onSlash={() => engineRef.current?.swordSlash()}
          onCastHold={(active) => {
            if (active) engineRef.current?.castSpell();
            engineRef.current?.setMovementInput("castHold", active);
          }}
          onOpenChest={() => engineRef.current?.openNearbyChest()}
          onAnswerQuiz={(idx) => engineRef.current?.answerQuiz(idx)}
        />
      )}

      {hud.phase === "GAME_OVER" && (
        <RevisionChestModal
          hud={hud}
          selectionLabel={selectionLabel}
          onPlayAgain={handleStartRun}
          onRespawnCheckpoint={() => engineRef.current?.respawnAtCheckpoint()}
          onChangeCurriculum={() => engineRef.current?.returnToTitle()}
        />
      )}
    </div>
  );
}
