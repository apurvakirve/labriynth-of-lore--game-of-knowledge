import { Award, CheckCircle2, Flag, RotateCcw, SlidersHorizontal, XCircle } from "lucide-react";

export default function RevisionChestModal({
  hud,
  selectionLabel,
  onPlayAgain,
  onRespawnCheckpoint,
  onChangeCurriculum,
}) {
  const {
    districtsExplored,
    crystals,
    demonsDefeated,
    bladeRank,
    bladeRankName,
    weaponPower,
    canRespawnCheckpoint,
    checkpointLabel,
    mistakes,
  } = hud;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-[#0d0a07]/78 overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#f3ead8] border-2 border-[#8c6936] rounded-xl shadow-[0_24px_60px_rgba(0,0,0,0.72)] p-6 sm:p-8 my-auto text-[#1f1710]">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#cfb78a]">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#754f16]">
              {selectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#18110b] mt-0.5">
              Expedition Ended · Revision Chest
            </h2>
          </div>
          <div className="text-right text-xs text-[#544028]">
            <div>Final Silver Blade</div>
            <div className="text-sm font-bold text-[#18110b]">
              Rank {bladeRank} · {bladeRankName} ({weaponPower} PWR)
            </div>
          </div>
        </div>

        {/* Tabular Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg p-3.5">
            <div className="text-xs font-medium text-[#544028]">Districts Explored</div>
            <div className="font-mono-num text-2xl font-bold text-[#18110b] mt-0.5">
              {districtsExplored}
            </div>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg p-3.5">
            <div className="text-xs font-medium text-[#544028]">Monsters Slain</div>
            <div className="font-mono-num text-2xl font-bold text-[#8a3f15] mt-0.5">
              {demonsDefeated}
            </div>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg p-3.5">
            <div className="text-xs font-medium text-[#544028]">Lore Gold</div>
            <div className="font-mono-num text-2xl font-bold text-[#754f16] mt-0.5">
              {crystals}
            </div>
          </div>
          <div className="bg-[#eae0cb] border border-[#cfb78a] rounded-lg p-3.5">
            <div className="text-xs font-medium text-[#544028]">Mistakes to Review</div>
            <div className="font-mono-num text-2xl font-bold text-[#8b2635] mt-0.5">
              {mistakes.length}
            </div>
          </div>
        </div>

        {/* Revision Chest List */}
        <div className="mt-4">
          <h3 className="text-sm font-bold text-[#1f1710] mb-3">
            Missed Questions &amp; 1-Line Concept Explanations
          </h3>

          {mistakes.length === 0 ? (
            <div className="bg-[#235c54]/10 border border-[#235c54]/35 rounded-lg p-5 flex items-center gap-3.5 text-[#14352f]">
              <Award className="w-6 h-6 text-[#235c54] shrink-0" />
              <div className="text-sm font-medium">
                Flawless Run — every treasure chest trial you opened was answered correctly with zero mistakes in the Revision Chest.
              </div>
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto lore-scroll pr-1 space-y-3">
              {mistakes.map((m, idx) => {
                const correctText = m.question.options[m.question.correctIndex];
                const chosenText =
                  m.chosenIndex !== null && m.chosenIndex >= 0
                    ? m.question.options[m.chosenIndex]
                    : "Timed Out";
                return (
                  <div
                    key={`${m.question.id}-${idx}`}
                    className="bg-[#fbf6ea] border border-[#cfb78a] rounded-lg p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#634d33]">
                      <span className="font-semibold">
                        {m.question.subject} · {m.quizPhase}
                      </span>
                      <span className="font-mono-num">District {m.districtAt}</span>
                    </div>
                    <div className="text-sm font-semibold text-[#18110b]">
                      {m.question.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 font-medium">
                      <div className="flex items-center gap-1.5 text-[#8b2635]">
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Your answer: {chosenText}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#20583c]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Correct: {correctText}</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#453522] pt-1 border-t border-[#e0cea8]">
                      {m.question.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-[#cfb78a] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onChangeCurriculum}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#e6d7ba] hover:bg-[#dcc7a1] border border-[#9f7b44] text-[#1f1710] text-sm font-semibold cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Change Curriculum</span>
          </button>
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#e6d7ba] hover:bg-[#dcc7a1] border border-[#9f7b44] text-[#1f1710] font-semibold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>New Run</span>
          </button>
          {canRespawnCheckpoint && (
            <button
              type="button"
              onClick={onRespawnCheckpoint}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#8e6220] hover:bg-[#775017] text-[#faf4e8] font-semibold text-sm cursor-pointer"
            >
              <Flag className="w-4 h-4" />
              <span>
                {checkpointLabel
                  ? `Checkpoint: ${checkpointLabel}`
                  : "Continue from Checkpoint"}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
