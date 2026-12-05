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
    spellTier,
    spellTierName,
    canRespawnCheckpoint,
    checkpointLabel,
    mistakes,
  } = hud;

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-6 bg-[#130e08]/75 overflow-y-auto">
      <div className="w-full max-w-3xl bg-[#f5ebd6]/96 border-2 border-[#b68938] rounded-2xl shadow-2xl p-6 sm:p-8 my-auto text-[#241a10]">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#d5be90]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#8f5b12]">
              {selectionLabel}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1e140a] mt-0.5">
              Expedition Ended · Revision Chest
            </h2>
          </div>
          <div className="text-right text-xs text-[#5c452a]">
            <div>Final G.One Spell Tier</div>
            <div className="text-sm font-bold text-[#16314c]">
              Tier {spellTier} · {spellTierName}
            </div>
          </div>
        </div>

        {/* Tabular Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl p-3.5">
            <div className="text-xs font-medium text-[#5c452a]">Districts Explored</div>
            <div className="font-mono-num text-2xl font-bold text-[#1e140a] mt-0.5">
              {districtsExplored}
            </div>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl p-3.5">
            <div className="text-xs font-medium text-[#5c452a]">Demons Defeated</div>
            <div className="font-mono-num text-2xl font-bold text-[#9a4412] mt-0.5">
              {demonsDefeated}
            </div>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl p-3.5">
            <div className="text-xs font-medium text-[#5c452a]">Lore Crystals</div>
            <div className="font-mono-num text-2xl font-bold text-[#8f5b12] mt-0.5">
              {crystals}
            </div>
          </div>
          <div className="bg-[#efe2c6] border border-[#d3bb8d] rounded-xl p-3.5">
            <div className="text-xs font-medium text-[#5c452a]">Mistakes to Review</div>
            <div className="font-mono-num text-2xl font-bold text-[#9f2d42] mt-0.5">
              {mistakes.length}
            </div>
          </div>
        </div>

        {/* Revision Chest List */}
        <div className="mt-4">
          <h3 className="text-sm font-bold text-[#241a10] mb-3">
            Missed Questions & 1-Line Concept Explanations
          </h3>

          {mistakes.length === 0 ? (
            <div className="bg-emerald-900/10 border border-emerald-700/35 rounded-xl p-5 flex items-center gap-3.5 text-emerald-950">
              <Award className="w-6 h-6 text-emerald-700 shrink-0" />
              <div className="text-sm font-medium">
                Flawless Run — every treasure chest quiz you opened was answered correctly with zero mistakes in the Revision Chest.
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
                    className="bg-[#fbf4e4] border border-[#d3bb8d] rounded-xl p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6b5335]">
                      <span className="font-semibold">
                        {m.question.subject} · {m.quizPhase}
                      </span>
                      <span className="font-mono-num">District {m.districtAt}</span>
                    </div>
                    <div className="text-sm font-semibold text-[#1e140a]">
                      {m.question.prompt}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1 font-medium">
                      <div className="flex items-center gap-1.5 text-[#9f2d42]">
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>Your answer: {chosenText}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Correct: {correctText}</span>
                      </div>
                    </div>
                    <div className="text-xs text-[#4f3b23] pt-1 border-t border-[#e4d2ad]">
                      {m.question.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="mt-6 pt-5 border-t border-[#d5be90] flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onChangeCurriculum}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ead9b7] hover:bg-[#e1cb9e] border border-[#b68938] text-[#241a10] text-sm font-semibold cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Change Curriculum</span>
          </button>
          <button
            type="button"
            onClick={onPlayAgain}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ead9b7] hover:bg-[#e1cb9e] border border-[#b68938] text-[#241a10] font-semibold text-sm cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>New Run</span>
          </button>
          {canRespawnCheckpoint && (
            <button
              type="button"
              onClick={onRespawnCheckpoint}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#b87b1f] hover:bg-[#a36a14] text-[#fffaf0] font-semibold text-sm cursor-pointer"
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
