import * as THREE from "three";

export function createTrackFloorTexture(maxAnisotropy) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Warm weathered cobblestone mortar base
  ctx.fillStyle = "#2b2620";
  ctx.fillRect(0, 0, 512, 512);

  // Hand-laid interlocking old-world cobblestones
  const rows = 8;
  const cols = 8;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (cellW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * cellW + offset + 3;
      const y = r * cellH + 3;
      const w = cellW - 6;
      const h = cellH - 6;
      const hash = ((r * 37 + c * 73) & 255) % 28;
      const rCol = 92 + hash;
      const gCol = 84 + hash;
      const bCol = 72 + Math.floor(hash * 0.8);

      ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();

      // Top highlight bevel
      ctx.strokeStyle = "rgba(255, 240, 215, 0.14)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Moss patches growing between stones
  ctx.fillStyle = "rgba(54, 112, 62, 0.24)";
  for (let i = 0; i < 20; i++) {
    const mx = (i * 89 + 24) % 480;
    const my = (i * 137 + 18) % 480;
    ctx.beginPath();
    ctx.ellipse(mx + 14, my + 10, 18, 9, (i % 5) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createTempleWallTexture(maxAnisotropy) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  // Warm sandstone & plaster wall base
  ctx.fillStyle = "#5c4c39";
  ctx.fillRect(0, 0, 512, 512);

  // Staggered weathered sandstone ashlar courses
  for (let row = 0; row < 8; row++) {
    const y = row * 64;
    const shift = (row % 2) * 64;
    for (let col = -1; col < 4; col++) {
      const x = col * 128 + shift;
      const tone = ((row * 19 + col * 41) & 255) % 18;
      ctx.fillStyle = `rgb(${112 + tone}, ${93 + tone}, ${69 + Math.floor(tone * 0.7)})`;
      ctx.fillRect(x + 3, y + 3, 122, 58);
      ctx.strokeStyle = "#362b1f";
      ctx.lineWidth = 3;
      ctx.strokeRect(x + 3, y + 3, 122, 58);
    }
  }

  // Dark weathered timber cornice & beam
  ctx.fillStyle = "#382516";
  ctx.fillRect(0, 210, 512, 26);
  ctx.fillRect(0, 468, 512, 44);

  // Creeping ivy / moss clusters
  ctx.fillStyle = "rgba(48, 108, 58, 0.34)";
  for (let i = 0; i < 16; i++) {
    const x = (i * 73) % 480;
    const y = (i * 113) % 460;
    ctx.beginPath();
    ctx.arc(x + 16, y + 16, 16 + (i % 12), 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

export function createGateBannerTexture(title, subtitle, accentHex) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(32, 22, 14, 0.94)";
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 176);

  ctx.fillStyle = accentHex;
  ctx.font = "bold 34px Cinzel, Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(title, 256, 72);

  ctx.fillStyle = "#f5e6c8";
  ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(subtitle, 256, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createSignpostTexture(label) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#4b321b";
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = "#2b1b0e";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 252, 60);

  ctx.fillStyle = "#f7e8c4";
  ctx.font = "bold 20px Cinzel, Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, 128, 33);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createContactShadowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  grad.addColorStop(0.55, "rgba(0, 0, 0, 0.28)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
