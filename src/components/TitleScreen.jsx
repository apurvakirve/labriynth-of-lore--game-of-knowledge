import {
  BookOpen,
  Compass,
  Flag,
  GraduationCap,
  KeyRound,
  Play,
  Sparkles,
  Sword,
  Volume2,
  VolumeX,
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
    <div className="fixed inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-[#0d0a07]/62 overflow-y-auto">
      <div className="w-full max-w-4xl bg-[#f3ead8] border-2 border-[#8c6936] rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.68)] p-6 sm:p-8 my-auto text-[#1f1710]">
        {/* Header Row */}
        <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#cfb78a]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#754f16]">
              Ancient City Labyrinth · Witcher Sword &amp; Lore Expedition
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#18110b] mt-1">
              Labyrinth of Lore
            </h1>
            <p className="text-sm text-[#453522] mt-1.5 max-w-2xl leading-relaxed">
              Roam sandstone bazaars, sunken aqueducts, and starlit observatories. Gather Waystone Relics to unseal Shrine Chests, temper your silver blade with correct answers, duel patrolling monsters, and advance through ancient portals.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? "Unmute audio" : "Mute audio"}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#e6d7ba] border border-[#9f7b44] text-[#1f1710] hover:bg-[#dcc7a1] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4 text-[#8b2635]" /> : <Volume2 className="w-4 h-4 text-[#754f16]" />}
            <span>{muted ? "Sound Off" : "Sound On"}</span>
          </button>
        </div>

        {/* Expedition Loop Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 text-xs text-[#3b2c1a]">
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg px-3 py-2.5 flex items-center gap-2">
            <Flag className="w-4 h-4 text-[#754f16] shrink-0" />
            <span><strong className="text-[#18110b]">Choose Streets</strong> · Save Checkpoints</span>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg px-3 py-2.5 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#235c54] shrink-0" />
            <span><strong className="text-[#18110b]">Waystones</strong> · Unseal Chests</span>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg px-3 py-2.5 flex items-center gap-2">
            <Sword className="w-4 h-4 text-[#8b2635] shrink-0" />
            <span><strong className="text-[#18110b]">Parry &amp; Dodge</strong> · Build Whirlwind Fury</span>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg px-3 py-2.5 flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#754f16] shrink-0" />
            <span><strong className="text-[#18110b]">Trials</strong> · Wrong Boosts Monsters</span>
          </div>
        </div>

        {/* Stage Tabs */}
        <div className="mt-5">
          <div className="text-xs font-bold text-[#5d4323] mb-2 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#754f16]" />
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
                  className={`text-left px-4 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#8e6220] border-[#5f3f10] text-[#faf4e8] shadow-sm"
                      : "bg-[#eae0cb] border-[#cfb78a] text-[#2e2214] hover:border-[#8c6936]"
                  }`}
                >
                  <div className="text-sm font-bold">{stage.label}</div>
                  <div className={`text-xs mt-0.5 ${active ? "text-[#f2e2c2]" : "text-[#634d33]"}`}>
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
              <div className="text-xs font-bold text-[#5d4323] mb-2">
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
                          ? "bg-[#8e6220] text-[#faf4e8] border-[#5f3f10]"
                          : "bg-[#eae0cb] border-[#cfb78a] text-[#2e2214] hover:border-[#8c6936]"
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
                <div className="text-xs font-bold text-[#5d4323] mb-2">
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
                            ? "bg-[#8e6220] text-[#faf4e8] border-[#5f3f10]"
                            : "bg-[#eae0cb] border-[#cfb78a] text-[#2e2214] hover:border-[#8c6936]"
                        }`}
                      >
                        {cls}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="text-xs font-bold text-[#5d4323] mb-2">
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
                            ? "bg-[#8e6220] border-[#5f3f10] text-[#faf4e8]"
                            : "bg-[#eae0cb] border-[#cfb78a] text-[#2e2214] hover:border-[#8c6936]"
                        }`}
                      >
                        <div className="text-sm font-bold">{st.id}</div>
                        <div className={`text-xs truncate ${active ? "text-[#f2e2c2]" : "text-[#634d33]"}`}>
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
              <div className="text-xs font-bold text-[#5d4323] mb-2">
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
                      className={`text-left px-3.5 py-2 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#8e6220] border-[#5f3f10] text-[#faf4e8]"
                          : "bg-[#eae0cb] border-[#cfb78a] text-[#2e2214] hover:border-[#8c6936]"
                      }`}
                    >
                      <div className="text-sm font-bold">{course.id}</div>
                      <div className={`text-xs mt-0.5 truncate ${active ? "text-[#f2e2c2]" : "text-[#634d33]"}`}>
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
              className="block text-xs font-bold text-[#5d4323] mb-1.5"
            >
              Optional Chapter or Focus Topic
            </label>
            <div className="relative">
              <BookOpen className="w-4 h-4 text-[#754f16] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="focus-topic-input"
                type="text"
                value={selection.focusTopic}
                maxLength={100}
                onChange={(e) =>
                  onChangeSelection({ ...selection, focusTopic: e.target.value })
                }
                placeholder="e.g. Fractions, Partnership Accounts, Data Structures..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#fbf6ea] border border-[#bfa373] text-sm text-[#1f1710] placeholder:text-[#846d4c] focus:outline-none focus:border-[#754f16]"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onGenerateAi}
            disabled={aiLoading}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#233329] hover:bg-[#2d4235] disabled:opacity-60 border border-[#54755d] text-[#edf3ee] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#d4a448]" />
            <span>
              {aiLoading ? "Generating Questions..." : "Generate Fresh AI Questions"}
            </span>
          </button>
        </div>

        {aiError && (
          <div className="mt-3 px-3.5 py-2.5 rounded-lg bg-[#8b2635]/12 border border-[#8b2635]/40 text-[#721b28] text-xs font-medium">
            {aiError}
          </div>
        )}

        {/* Active Tuning Summary & Start Action */}
        <div className="mt-5 pt-4 border-t border-[#cfb78a] flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#453522] space-y-1">
            <div className="flex flex-wrap items-center gap-2 font-semibold text-[#18110b]">
              <Compass className="w-4 h-4 text-[#754f16]" />
              <span>{badge}</span>
              <span aria-hidden="true" className="text-[#9f7b44]">·</span>
              <span>{tuning.tierLabel}</span>
              <span aria-hidden="true" className="text-[#9f7b44]">·</span>
              <span className="font-mono-num text-[#5d3d12]">
                Walk {tuning.walkSpeed} / Sprint {tuning.sprintSpeed} m/s · {tuning.quizTimerSec}s quiz timer
              </span>
            </div>
            <div className="text-[#56422b]">
              {aiQuestionsCount > 0
                ? `${aiQuestionsCount} AI-tailored questions queued ahead of the offline question bank.`
                : "Built-in offline question bank ready immediately (or generate fresh AI questions above)."}
            </div>
          </div>

          <button
            type="button"
            onClick={onStartRun}
            className="flex items-center gap-2.5 px-7 py-3 rounded-lg bg-[#8e6220] hover:bg-[#775017] text-[#faf4e8] font-display text-lg font-bold tracking-wide shadow-lg border border-[#57380c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Enter Ancient City</span>
          </button>
        </div>
      </div>
    </div>
  );
}
