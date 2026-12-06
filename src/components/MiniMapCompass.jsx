import { Compass } from "lucide-react";

export default function MiniMapCompass({ miniMap }) {
  if (!miniMap) return null;

  const {
    playerX,
    playerZ,
    playerYaw,
    zones,
    chests,
    demons,
    waystones = [],
    portals = [],
    compassAngle,
    targetLabel,
    targetDistance,
  } = miniMap;

  const scale = 2.0;
  const halfSize = 50;
  const compassDeg = ((compassAngle - playerYaw) * 180) / Math.PI;
  const playerDeg = (-playerYaw * 180) / Math.PI;

  const toSvg = (wx, wz) => ({
    x: halfSize + (wx - playerX) * scale,
    y: halfSize + (wz - playerZ) * scale,
  });

  return (
    <div className="bg-[#16120f]/94 border border-[#785e3a] rounded-xl p-2.5 shadow-[inset_0_1px_0_rgba(255,235,200,0.08),0_10px_24px_rgba(0,0,0,0.55)] text-[#ebe1ce] w-[154px] sm:w-[166px]">
      <div className="flex items-center justify-between gap-1 text-[10px] font-semibold tracking-wide text-[#cbb894] mb-1.5">
        <span className="flex items-center gap-1 truncate">
          <Compass className="w-3.5 h-3.5 text-[#c89643] shrink-0" />
          <span className="truncate">{targetLabel}</span>
        </span>
        {targetDistance > 0 && (
          <span className="font-mono-num text-[#f3ead8] shrink-0">
            {targetDistance}m
          </span>
        )}
      </div>

      <div className="relative flex items-center justify-center rounded-lg bg-[#100d0a] border border-[#4e3d26] overflow-hidden">
        <svg
          viewBox={`0 0 ${halfSize * 2} ${halfSize * 2}`}
          className="w-[114px] h-[114px] sm:w-[124px] sm:h-[124px] block"
          aria-label="City street mini-map and compass"
        >
          {/* Explorable City Streets, Bridges & Alcoves */}
          {zones.map((z, idx) => {
            const topLeft = toSvg(z.minX, z.minZ);
            const w = (z.maxX - z.minX) * scale;
            const h = (z.maxZ - z.minZ) * scale;
            let fill = "#5a4b38";
            if (z.kind === "golden") fill = "#b88428";
            else if (z.kind === "cursed") fill = "#7b2232";
            else if (z.kind === "bridge") fill = "#235c54";
            else if (z.kind === "alcove") fill = "#3c4b62";
            else if (z.kind === "courtyard" || z.kind === "plaza" || z.kind === "portal") fill = "#746046";
            return (
              <rect
                key={idx}
                x={topLeft.x}
                y={topLeft.y}
                width={w}
                height={h}
                fill={fill}
                fillOpacity={0.92}
                stroke="#1c150f"
                strokeWidth={0.75}
              />
            );
          })}

          {/* Waystone Relics (Jade-Teal Diamonds) */}
          {waystones.map((ws, idx) => {
            const p = toSvg(ws.x, ws.z);
            return (
              <polygon
                key={`w-${idx}`}
                points={`${p.x},${p.y - 4.2} ${p.x + 4.2},${p.y} ${p.x},${p.y + 4.2} ${p.x - 4.2},${p.y}`}
                fill="#5eead4"
                stroke="#0d2b2a"
                strokeWidth={0.9}
              />
            );
          })}

          {/* District Portals */}
          {portals.map((pt, idx) => {
            const p = toSvg(pt.x, pt.z);
            return (
              <circle
                key={`p-${idx}`}
                cx={p.x}
                cy={p.y}
                r={4.2}
                fill={pt.open ? "#e2b053" : "#57534e"}
                fillOpacity={pt.open ? 0.95 : 0.55}
                stroke={pt.open ? "#fef3c7" : "#292524"}
                strokeWidth={1.1}
              />
            );
          })}

          {/* Shrine Treasure Chests */}
          {chests.map((ch, idx) => {
            const p = toSvg(ch.x, ch.z);
            return (
              <rect
                key={`c-${idx}`}
                x={p.x - 3.4}
                y={p.y - 3.4}
                width={6.8}
                height={6.8}
                rx={1.2}
                fill={ch.opened ? "#57534e" : "#d99b26"}
                stroke="#1c1308"
                strokeWidth={1}
              />
            );
          })}

          {/* Active Demons */}
          {demons.map((dm, idx) => {
            const p = toSvg(dm.x, dm.z);
            return (
              <circle
                key={`d-${idx}`}
                cx={p.x}
                cy={p.y}
                r={2.8}
                fill={dm.isCursed ? "#dc2626" : "#d97706"}
                stroke="#1c1308"
                strokeWidth={0.8}
              />
            );
          })}

          {/* Player Orientation Arrow */}
          <g transform={`translate(${halfSize}, ${halfSize}) rotate(${playerDeg})`}>
            <polygon
              points="0,-6.2 4.6,4.6 0,2.1 -4.6,4.6"
              fill="#e2e8f0"
              stroke="#1c1917"
              strokeWidth={1}
            />
          </g>

          {/* World-Aligned Target Compass Pointer */}
          <g transform={`translate(${halfSize}, ${halfSize}) rotate(${compassDeg})`}>
            <polygon
              points="0,-47 3.8,-38.5 -3.8,-38.5"
              fill="#d99b26"
              stroke="#291a08"
              strokeWidth={0.85}
            />
          </g>
        </svg>
      </div>

      {/* Tiny Color Key */}
      <div className="mt-1.5 flex items-center justify-between text-[10px] font-medium text-[#b9a582]">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rotate-45 bg-[#5eead4]" />
          <span>Relic</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 bg-[#d99b26]" />
          <span>Chest</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full bg-[#e2b053]" />
          <span>Portal</span>
        </span>
      </div>
    </div>
  );
}
