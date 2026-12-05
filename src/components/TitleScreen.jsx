import {
  BookOpen,
  Compass,
  Flag,
  GraduationCap,
  KeyRound,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  EDUCATION_STAGES,
  HIGHER_SECONDARY_CLASSES,
  HIGHER_SECONDARY_STREAMS,
  SCHOOL_CLASSES,
  UG_COURSES,
  formatSelectionBadge,
  getTierTuning,
} from "../data/curriculum.js";

export default function TitleScreen({
  selection,
  onChangeSelection,
  aiQuestionsCount,
  aiLoading,
  aiError,
  onGenerateAi,
  onStartRun,
  muted,
  onToggleMute,
}) {
  const tuning = getTierTuning(selection);
  const badge = formatSelectionBadge(selection);

  const handleStageChange = (stageId) => {
    if (stageId === "school") {
      onChangeSelection({
        stage: "school",
        classOrCourse: "Class 6",
        focusTopic: selection.focusTopic,
      });
    } else if (stageId === "higher_secondary") {
      onChangeSelection({
        stage: "higher_secondary",
        classOrCourse: "Class 11",
        stream: "Science",
        focusTopic: selection.focusTopic,
      });
    } else {
      onChangeSelection({
        stage: "ug",
        classOrCourse: UG_COURSES[3].id,
        focusTopic: selection.focusTopic,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-[#130e08]/50 overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#f7eedb]/96 border-2 border-[#b68938] rounded-2xl shadow-2xl p-6 sm:p-8 my-auto text-[#241a10]">
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#d5be90]">
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[#8f5b12]">
              3D Ancient City Labyrinth · Educational Action Adventure
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#1e140a] mt-1">
              Labyrinth of Lore
            </h1>
            <p className="text-sm text-[#4f3b23] mt-1.5 max-w-2xl">
              Explore winding sandstone bazaars, sunken aqueducts, and starlit observatories. Find Waystone Relics to unseal Shrine Chests, power up blue G.One spells, and step through Ancient Portals into new city districts.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#ead9b7] border border-[#b68938] text-[#241a10] hover:bg-[#e1cb9e] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#9f2d42]" /> : <Volume2 className="w-4 h-4 text-[#8f5b12]" />}
            <span>{muted ? "Sound Off" : "Sound On"}</span>
          </button>
        </div>

        {/* Concise 4-Card Exploration Loop Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl px-3 py-2 flex items-center gap-2 text-xs">
            <Flag className="w-4 h-4 text-[#8f5b12] shrink-0" />
            <span><strong className="text-[#1e140a]">Choose Routes</strong> · Save Path Checkpoints</span>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl px-3 py-2 flex items-center gap-2 text-xs">
            <KeyRound className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span><strong className="text-[#1e140a]">Waystones</strong> · Unseal Vault Chests</span>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl px-3 py-2 flex items-center gap-2 text-xs">
            <Zap className="w-4 h-4 text-[#0284c7] shrink-0" />
            <span><strong className="text-[#1e140a]">Quiz Power-Up</strong> · Upgrade G.One Spells</span>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl px-3 py-2 flex items-center gap-2 text-xs">
            <Compass className="w-4 h-4 text-[#8f5b12] shrink-0" />
            <span><strong className="text-[#1e140a]">Biome Portals</strong> · New District & Blessings</span>
          </div>
        </div>

        {/* Stage Tabs */}
        <div className="mt-5">
          <div className="text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-2 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#8f5b12]" />
            <span>Select Education Stage</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {EDUCATION_STAGES.map((stage) => {
              const active = selection.stage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => handleStageChange(stage.id)}
                  className={`text-left px-4 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#c58b2b] border-[#8c5a10] text-[#1a1106] shadow-sm"
                      : "bg-[#efe2c6] border-[#d3bb8d] text-[#3a2a17] hover:border-[#b68938]"
                  }`}
                >
                  <div className="text-sm font-bold">{stage.label}</div>
                  <div className={`text-xs mt-0.5 ${active ? "text-[#2c1d0b]" : "text-[#6b5335]"}`}>
                    {stage.subtitle}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Class / Stream / Course Selection */}
        <div className="mt-4">
          {selection.stage === "school" && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-2">
                Select Class (1 to 10)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {SCHOOL_CLASSES.map((cls) => {
                  const active = selection.classOrCourse === cls;
                  return (
                    <button
                      key={cls}
                      type="button"
                      onClick={() =>
                        onChangeSelection({ ...selection, classOrCourse: cls })
                      }
                      className={`px-3 py-2 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? "bg-[#c58b2b] text-[#1a1106] border-[#8c5a10]"
                          : "bg-[#efe2c6] border-[#d3bb8d] text-[#3a2a17] hover:border-[#b68938]"
                      }`}
                    >
                      {cls}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {selection.stage === "higher_secondary" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-2">
                  Class
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {HIGHER_SECONDARY_CLASSES.map((cls) => {
                    const active = selection.classOrCourse === cls;
                    return (
                      <button
                        key={cls}
                        type="button"
                        onClick={() =>
                          onChangeSelection({ ...selection, classOrCourse: cls })
                        }
                        className={`px-3 py-2.5 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? "bg-[#c58b2b] text-[#1a1106] border-[#8c5a10]"
                            : "bg-[#efe2c6] border-[#d3bb8d] text-[#3a2a17] hover:border-[#b68938]"
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-2">
                  Stream
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {HIGHER_SECONDARY_STREAMS.map((st) => {
                    const active = selection.stream === st.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() =>
                          onChangeSelection({ ...selection, stream: st.id })
                        }
                        className={`text-left px-3.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#c58b2b] border-[#8c5a10] text-[#1a1106]"
                            : "bg-[#efe2c6] border-[#d3bb8d] text-[#3a2a17] hover:border-[#b68938]"
                        }`}
                      >
                        <div className="text-sm font-bold">{st.id}</div>
                        <div className={`text-xs truncate ${active ? "text-[#2c1d0b]" : "text-[#6b5335]"}`}>
                          {st.subjects}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {selection.stage === "ug" && (
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-2">
                Select Degree or Competitive Track
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {UG_COURSES.map((course) => {
                  const active = selection.classOrCourse === course.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() =>
                        onChangeSelection({ ...selection, classOrCourse: course.id })
                      }
                      className={`text-left px-3.5 py-2 rounded-xl border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#c58b2b] border-[#8c5a10] text-[#1a1106]"
                          : "bg-[#efe2c6] border-[#d3bb8d] text-[#3a2a17] hover:border-[#b68938]"
                      }`}
                    >
                      <div className="text-sm font-bold">{course.id}</div>
                      <div className={`text-xs mt-0.5 truncate ${active ? "text-[#2c1d0b]" : "text-[#6b5335]"}`}>
                        {course.subjects}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Focus Topic + AI Pack Generator */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 items-end">
          <div>
            <label
              htmlFor="focus-topic-input"
              className="block text-xs font-bold uppercase tracking-wide text-[#6b4f2a] mb-1.5"
            >
              Optional Chapter or Focus Topic
            </label>
            <div className="relative">
              <BookOpen className="w-4 h-4 text-[#7c5c30] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="focus-topic-input"
                type="text"
                value={selection.focusTopic}
                maxLength={100}
                onChange={(e) =>
                  onChangeSelection({ ...selection, focusTopic: e.target.value })
                }
                placeholder="e.g. Fractions, Partnership Accounts, Data Structures..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#fbf4e4] border border-[#c8ae7d] text-sm text-[#241a10] placeholder:text-[#8c7351] focus:outline-none focus:border-[#8f5b12]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onGenerateAi}
            disabled={aiLoading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#16314c] hover:bg-[#1e4266] disabled:opacity-60 border border-[#38bdf8]/60 text-[#e0f2fe] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#38bdf8]" />
            <span>
              {aiLoading ? "Generating Questions..." : "Generate Fresh AI Questions"}
            </span>
          </button>
        </div>

        {aiError && (
          <div className="mt-3 px-3.5 py-2.5 rounded-lg bg-[#9f2d42]/15 border border-[#9f2d42]/40 text-[#7a1b2d] text-xs font-medium">
            {aiError}
          </div>
        )}

        {/* Active Tuning Summary & Start Action */}
        <div className="mt-5 pt-4 border-t border-[#d5be90] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#4f3b23] space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-semibold text-[#241a10]">
              <Compass className="w-4 h-4 text-[#8f5b12]" />
              <span>{badge}</span>
              <span aria-hidden="true" className="text-[#a98b58]">·</span>
              <span>{tuning.tierLabel}</span>
              <span aria-hidden="true" className="text-[#a98b58]">·</span>
              <span className="font-mono-num text-[#6a4412]">
                Walk {tuning.walkSpeed} / Sprint {tuning.sprintSpeed} m/s · {tuning.quizTimerSec}s quiz timer
              </span>
            </div>
            <div className="text-[#5c452a]">
              {aiQuestionsCount > 0
                ? `${aiQuestionsCount} AI-tailored questions queued ahead of the offline question bank.`
                : "Built-in offline question bank ready immediately (or generate fresh AI questions above)."}
            </div>
          </div>

          <button
            type="button"
            onClick={onStartRun}
            className="flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#b87b1f] hover:bg-[#a36a14] text-[#fffaf0] font-display text-lg font-bold tracking-wide shadow-lg border border-[#7c4e0b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Enter Ancient City</span>
          </button>
        </div>
      </div>
    </div>
  );
}
