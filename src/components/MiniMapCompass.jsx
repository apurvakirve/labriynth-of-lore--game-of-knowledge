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
    <div className="bg-[#f7eedb]/95 border-2 border-[#b68938] rounded-2xl p-2.5 shadow-xl text-[#241a10] w-[154px] sm:w-[166px]">
      <div className="flex items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider text-[#6a4b1e] mb-1.5">
        <span className="flex items-center gap-1 truncate">
          <Compass className="w-3.5 h-3.5 text-[#a46a18] shrink-0" />
          <span className="truncate">{targetLabel}</span>
        </span>
        {targetDistance > 0 && (
          <span className="font-mono-num text-[#241a10] shrink-0">
            {targetDistance}m
          </span>
        )}
      </div>

      <div className="relative flex items-center justify-center rounded-xl bg-[#19140e] border border-[#8e6728] overflow-hidden">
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
            let fill = "#736045";
            if (z.kind === "golden") fill = "#d99b26";
            else if (z.kind === "cursed") fill = "#9f2d42";
            else if (z.kind === "bridge") fill = "#0f766e";
            else if (z.kind === "alcove") fill = "#4c5f82";
            else if (z.kind === "courtyard" || z.kind === "plaza" || z.kind === "portal") fill = "#947b59";
            return (
              <rect
                key={idx}
                x={topLeft.x}
                y={topLeft.y}
                width={w}
                height={h}
                fill={fill}
                fillOpacity={0.9}
                stroke="#2c2216"
                strokeWidth={0.75}
              />
            );
          })}

          {/* Waystone Relics (Cyan Diamonds) */}
          {waystones.map((ws, idx) => {
            const p = toSvg(ws.x, ws.z);
            return (
              <polygon
                key={`w-${idx}`}
                points={`${p.x},${p.y - 4.2} ${p.x + 4.2},${p.y} ${p.x},${p.y + 4.2} ${p.x - 4.2},${p.y}`}
                fill="#22d3ee"
                stroke="#083344"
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
                fill={pt.open ? "#38bdf8" : "#64748b"}
                fillOpacity={pt.open ? 0.95 : 0.5}
                stroke={pt.open ? "#e0f2fe" : "#334155"}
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
                fill={ch.opened ? "#64748b" : "#fbbf24"}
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
                r={2.7}
                fill={dm.isCursed ? "#f43f5e" : "#fb923c"}
                stroke="#1c1308"
                strokeWidth={0.8}
              />
            );
          })}

          {/* Player Orientation Arrow */}
          <g transform={`translate(${halfSize}, ${halfSize}) rotate(${playerDeg})`}>
            <polygon
              points="0,-6.2 4.6,4.6 0,2.1 -4.6,4.6"
              fill="#38bdf8"
              stroke="#082f49"
              strokeWidth={1}
            />
          </g>

          {/* World-Aligned Target Compass Pointer */}
          <g transform={`translate(${halfSize}, ${halfSize}) rotate(${compassDeg})`}>
            <polygon
              points="0,-47 3.8,-38.5 -3.8,-38.5"
              fill="#fbbf24"
              stroke="#451a03"
              strokeWidth={0.85}
            />
          </g>
        </svg>
      </div>

      {/* Tiny Color Key */}
      <div className="mt-1.5 flex items-center justify-between text-[9px] font-semibold text-[#5c452a]">
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rotate-45 bg-[#22d3ee]" />
          <span>Relic</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 bg-[#fbbf24]" />
          <span>Chest</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block w-2 h-2 rounded-full bg-[#38bdf8]" />
          <span>Portal</span>
        </span>
      </div>
    </div>
  );
}
