import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { getSpellTierName, getTierTuning } from "../data/curriculum.js";
import { QuestionDeck } from "../data/questionBank.js";
import {
  buildCheckpointPadMesh,
  buildCityBuilding,
  buildCollectibleMesh,
  buildDemonProjectileMesh,
  buildDemonRig,
  buildLanternMesh,
  buildOldWorldArchway,
  buildPlayerSpellMesh,
  buildPortalArchwayMesh,
  buildRunnerRig,
  buildSignpostMesh,
  buildTrapMesh,
  buildTreasureChest,
  buildWaystoneRelicMesh,
} from "./models.js";
import { soundEngine } from "./soundEngine.js";
import {
  createContactShadowTexture,
  createGateBannerTexture,
  createTempleWallTexture,
  createTrackFloorTexture,
} from "./textures.js";

const CELL = 6;
const GRID_COLS = 9;
const GRID_ROWS = 13;
const DISTRICT_DEPTH = 98;

const _camTarget = new THREE.Vector3();
const _desiredCamPos = new THREE.Vector3();

const DISTRICT_THEMES = [
  {
    name: "Heritage Bazaar",
    subtitle: "Cobblestone Alleys & Spice Alcoves",
    skyHex: 0x12151f,
    fogHex: 0x12151f,
    wallTint: 0xffffff,
    floorTint: 0xffffff,
    portalBlessing: "G.One Gauntlet Surge (+15 PWR)",
    routes: [
      { col: 1, row: 2, routeName: "West Spice Bazaar" },
      { col: 4, row: 2, routeName: "Grand Central Boulevard" },
      { col: 7, row: 2, routeName: "East Clocktower Passage" },
    ],
    signs: [
      ["WEST SPICE BAZAAR", "SHIELD ALCOVE"],
      ["GRAND BOULEVARD", "SHRINE PLAZA"],
      ["CLOCKTOWER PASSAGE", "ZIGZAG ROUTE"],
    ],
    grid: [
      "###CCC###",
      "###CCC###",
      "#..CCC..#",
      "#.##.##.#",
      "A.##.#..#",
      "#.##.#.##",
      "#..PPP..#",
      "###PPP###",
      "###PPPDD#",
      "####G##D#",
      "####G##D#",
      "####G##D#",
      "####XDDD#",
    ],
  },
  {
    name: "Sunken Aqueduct",
    subtitle: "Jade Bridges & Waystone Vault",
    skyHex: 0x0b1c20,
    fogHex: 0x0b1c20,
    wallTint: 0xb7ead9,
    floorTint: 0xa5e6dc,
    portalBlessing: "Aqueduct Vitality (+1 HP)",
    routes: [
      { col: 1, row: 2, routeName: "West Canal Walk" },
      { col: 4, row: 4, routeName: "Aqueduct Cross-Bridge" },
      { col: 7, row: 2, routeName: "East Sunken Gallery" },
    ],
    signs: [
      ["WEST CANAL WALK", "WAYSTONE VAULT"],
      ["CROSS-BRIDGE", "CENTER CAUSEWAY"],
      ["EAST GALLERY", "HEALTH ALCOVE"],
    ],
    grid: [
      "###CCC###",
      "###CCC###",
      "#..C#C..#",
      "#.#####.#",
      "#...B...#",
      "W.##.##.A",
      "#..PPP..#",
      "###PPP###",
      "###PPPDD#",
      "####G##D#",
      "####G##D#",
      "####G##D#",
      "####XDDD#",
    ],
  },
  {
    name: "Crimson Citadel",
    subtitle: "Twin Cloister Loop & Catacombs",
    skyHex: 0x1e1015,
    fogHex: 0x1e1015,
    wallTint: 0xf4c393,
    floorTint: 0xf0cfa0,
    portalBlessing: "Citadel Aegis (H.A.R.T. Shield)",
    routes: [
      { col: 1, row: 2, routeName: "West Citadel Cloister" },
      { col: 4, row: 4, routeName: "Inner Cloister Loop" },
      { col: 7, row: 2, routeName: "East Brazier Arcade" },
    ],
    signs: [
      ["WEST CLOISTER", "WAYSTONE I"],
      ["INNER LOOP", "CONNECTS WINGS"],
      ["EAST ARCADE", "WAYSTONE II"],
    ],
    grid: [
      "###CCC###",
      "###CCC###",
      "#..C#C..#",
      "#.#####.#",
      "W.#...#.#",
      "#...#...W",
      "#..PPP..#",
      "###PPP###",
      "#DDPPP###",
      "#D##G####",
      "#D##G####",
      "#D##G####",
      "#DDDX####",
    ],
  },
  {
    name: "Starlit Observatory",
    subtitle: "Four-Colonnade Royal Labyrinth",
    skyHex: 0x0e1129,
    fogHex: 0x0e1129,
    wallTint: 0xcbd5f5,
    floorTint: 0xd8d4fa,
    portalBlessing: "Astral Bounty (+50 Crystals)",
    routes: [
      { col: 1, row: 2, routeName: "West Colonnade" },
      { col: 4, row: 2, routeName: "Royal Concourse" },
      { col: 7, row: 2, routeName: "East Observatory Walk" },
    ],
    signs: [
      ["WEST COLONNADE", "SHIELD VAULT"],
      ["GRAND CONCOURSE", "4 ARCHWAYS"],
      ["EAST OBSERVATORY", "WAYSTONE SEAL"],
    ],
    grid: [
      "###CCC###",
      "###CCC###",
      "#..CCC..#",
      "#.##.##.#",
      "#.......#",
      "#.#.#.#.#",
      "A..PPP..W",
      "###PPP###",
      "###PPPDD#",
      "####G##D#",
      "####G##D#",
      "####G##D#",
      "####XDDD#",
    ],
  },
];

function detectSoftwareWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function pointInZone(x, z, zone) {
  return x >= zone.minX && x <= zone.maxX && z >= zone.minZ && z <= zone.maxZ;
}

function pointToSegmentDistSq(px, pz, x1, z1, x2, z2) {
  const vx = x2 - x1;
  const vz = z2 - z1;
  const lenSq = vx * vx + vz * vz;
  if (lenSq < 1e-6) {
    const dx = px - x1;
    const dz = pz - z1;
    return dx * dx + dz * dz;
  }
  const t = Math.max(0, Math.min(1, ((px - x1) * vx + (pz - z1) * vz) / lenSq));
  const projX = x1 + t * vx;
  const projZ = z1 + t * vz;
  const dx = px - projX;
  const dz = pz - projZ;
  return dx * dx + dz * dz;
}

function segmentsIntersect(ax, az, bx, bz, cx, cz, dx, dz) {
  const ccw = (p1x, p1z, p2x, p2z, p3x, p3z) =>
    (p3z - p1z) * (p2x - p1x) - (p2z - p1z) * (p3x - p1x);
  const d1 = ccw(ax, az, bx, bz, cx, cz);
  const d2 = ccw(ax, az, bx, bz, dx, dz);
  const d3 = ccw(cx, cz, dx, dz, ax, az);
  const d4 = ccw(cx, cz, dx, dz, bx, bz);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}

function segmentToSegmentDistSq(ax, az, bx, bz, cx, cz, dx, dz) {
  if (segmentsIntersect(ax, az, bx, bz, cx, cz, dx, dz)) return 0;
  return Math.min(
    pointToSegmentDistSq(ax, az, cx, cz, dx, dz),
    pointToSegmentDistSq(bx, bz, cx, cz, dx, dz),
    pointToSegmentDistSq(cx, cz, ax, az, bx, bz),
    pointToSegmentDistSq(dx, dz, ax, az, bx, bz),
  );
}

function cellCenterX(col) {
  return (col - 4) * CELL;
}

function cellCenterZ(oz, row) {
  return oz + 3 - row * CELL;
}

export class AncientCityEngine {
  constructor(container, onHudUpdate) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;

    this.isSoftwareGl = detectSoftwareWebGL();
    this.disposed = false;
    this.frameId = 0;
    this.lastTime = performance.now();
    this.hudEmitAccum = 0;

    this.selection = {
      stage: "school",
      classOrCourse: "Class 6",
      focusTopic: "",
    };
    this.tuning = getTierTuning(this.selection);
    this.deck = new QuestionDeck(this.selection, []);

    // Manual input state (zero auto-run)
    this.input = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprintHold: false,
      sprintToggle: false,
      duckHold: false,
      castHold: false,
    };

    this.analogMove = 0;
    this.analogTurn = 0;
    this.turnRamp = 0;

    this.pointerSteer = {
      active: false,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      moved: false,
      button: 0,
    };

    // Explorer state
    this.phase = "TITLE";
    this.playerX = 0;
    this.playerY = 0;
    this.playerZ = 3.2;
    this.playerVy = 0;
    this.playerYaw = 0;
    this.isGrounded = true;
    this.duckTimer = 0;
    this.walkAnimTime = 0;
    this.stepAccum = 0;
    this.castCooldown = 0;
    this.slashCooldown = 0;
    this.slashAnimTimer = 0;
    this.slashComboStep = 0;
    this.slashComboResetTimer = 0;

    this.hp = 5;
    this.maxHp = 5;
    this.invulnTimer = 0;
    this.shakeTimer = 0;
    this.hasShield = false;
    this.weaponPower = 20;
    this.comboMultiplier = 1;
    this.crystals = 0;
    this.demonsDefeated = 0;
    this.districtsExplored = 1;
    this.currentDistrictIndex = 0;

    this.nearbyChest = null;
    this.activeQuiz = null;
    this.activeCheckpoint = null;
    this.mistakes = [];

    this.bannerMessage = null;
    this.bannerTone = "cyan";
    this.bannerTimer = 0;

    this.districts = [];
    this.playerSpells = [];
    this.demonProjectiles = [];
    this.particles = [];
    this.lanterns = [];

    this._initScene();
    this._bindEvents();
    this._buildInitialCourtyardBackdrop();
    this._emitHud(true);
    this._startLoop();
  }

  _initScene() {
    const width = Math.max(this.container.clientWidth || window.innerWidth, 320);
    const height = Math.max(this.container.clientHeight || window.innerHeight, 240);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(DISTRICT_THEMES[0].skyHex);
    this.scene.fog = new THREE.FogExp2(DISTRICT_THEMES[0].fogHex, 0.0155);

    this.camera = new THREE.PerspectiveCamera(62, width / height, 0.1, 175);
    this.camera.position.set(0, 3.2, 8.2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: "high-performance",
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.innerHTML = "";
    this.container.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    this.renderer.domElement.style.touchAction = "none";

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRenderTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRenderTarget.texture;
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x3b2f24, 0.96);
    this.scene.add(hemi);

    this.keyLight = new THREE.DirectionalLight(0xffdeb3, 1.65);
    this.keyLight.position.set(12, 22, 14);
    if (!this.isSoftwareGl) {
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(1024, 1024);
      this.keyLight.shadow.camera.near = 1;
      this.keyLight.shadow.camera.far = 70;
      this.keyLight.shadow.camera.left = -24;
      this.keyLight.shadow.camera.right = 24;
      this.keyLight.shadow.camera.top = 24;
      this.keyLight.shadow.camera.bottom = -24;
      this.keyLight.shadow.bias = -0.0005;
    }
    this.scene.add(this.keyLight);
    this.scene.add(this.keyLight.target);

    this.playerGlowLight = new THREE.PointLight(0xffb86c, 1.4, 15);
    this.playerGlowLight.position.set(0, 2.2, 3);
    this.scene.add(this.playerGlowLight);

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.floorTex = createTrackFloorTexture(maxAniso);
    this.wallTex = createTempleWallTexture(maxAniso);
    this.shadowTex = createContactShadowTexture();

    this.runner = buildRunnerRig(this.shadowTex);
    this.scene.add(this.runner.root);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }
  }

  _bindEvents() {
    this._onResize = () => {
      if (this.disposed) return;
      const w = Math.max(this.container.clientWidth || window.innerWidth, 320);
      const h = Math.max(this.container.clientHeight || window.innerHeight, 240);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };
    window.addEventListener("resize", this._onResize);

    this._onKeyDown = (e) => {
      if (this.disposed) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "Escape" || e.key === "p" || e.key === "P") {
        if (this.phase === "EXPLORE") {
          this.pause();
          return;
        }
        if (this.phase === "PAUSED") {
          this.resume();
          return;
        }
      }

      if (this.phase === "QUIZ_1" || this.phase === "QUIZ_2") {
        if (e.key === "1") this.answerQuiz(0);
        else if (e.key === "2") this.answerQuiz(1);
        else if (e.key === "3") this.answerQuiz(2);
        return;
      }

      if (this.phase !== "EXPLORE") return;

      switch (e.key) {
        case "w":
        case "W":
        case "ArrowUp":
          e.preventDefault();
          this.input.forward = true;
          break;
        case "s":
        case "S":
        case "ArrowDown":
          e.preventDefault();
          this.input.backward = true;
          break;
        case "a":
        case "A":
        case "ArrowLeft":
          e.preventDefault();
          this.input.left = true;
          break;
        case "d":
        case "D":
        case "ArrowRight":
          e.preventDefault();
          this.input.right = true;
          break;
        case "Shift":
          this.input.sprintHold = true;
          break;
        case " ":
          e.preventDefault();
          if (!e.repeat) this.jump();
          break;
        case "c":
        case "C":
        case "Control":
          this.input.duckHold = true;
          break;
        case "f":
        case "F":
          e.preventDefault();
          if (!e.repeat) this.castSpell();
          this.input.castHold = true;
          break;
        case "j":
        case "J":
        case "q":
        case "Q":
          e.preventDefault();
          if (!e.repeat) this.swordSlash();
          break;
        case "e":
        case "E":
        case "Enter":
          e.preventDefault();
          if (!e.repeat) this.openNearbyChest();
          break;
        default:
          break;
      }
    };

    this._onKeyUp = (e) => {
      switch (e.key) {
        case "w":
        case "W":
        case "ArrowUp":
          this.input.forward = false;
          break;
        case "s":
        case "S":
        case "ArrowDown":
          this.input.backward = false;
          break;
        case "a":
        case "A":
        case "ArrowLeft":
          this.input.left = false;
          break;
        case "d":
        case "D":
        case "ArrowRight":
          this.input.right = false;
          break;
        case "Shift":
          this.input.sprintHold = false;
          break;
        case "c":
        case "C":
        case "Control":
          this.input.duckHold = false;
          break;
        case "f":
        case "F":
          this.input.castHold = false;
          break;
        default:
          break;
      }
    };

    this._onCanvasPointerDown = (e) => {
      if (this.phase !== "EXPLORE") return;
      soundEngine.unlock();
      if (e.button === 0 || e.button === 2 || e.pointerType === "touch") {
        this.pointerSteer.active = true;
        this.pointerSteer.pointerId = e.pointerId;
        this.pointerSteer.startX = e.clientX;
        this.pointerSteer.startY = e.clientY;
        this.pointerSteer.lastX = e.clientX;
        this.pointerSteer.moved = false;
        this.pointerSteer.button = e.button ?? 0;
        this.renderer.domElement.setPointerCapture?.(e.pointerId);
      }
    };

    this._onWindowPointerMove = (e) => {
      if (!this.pointerSteer.active || e.pointerId !== this.pointerSteer.pointerId) return;
      if (this.phase !== "EXPLORE") return;
      if (!this.pointerSteer.moved) {
        if (
          Math.hypot(
            e.clientX - this.pointerSteer.startX,
            e.clientY - this.pointerSteer.startY,
          ) > 6
        ) {
          this.pointerSteer.moved = true;
        }
      }
      if (this.pointerSteer.moved) {
        const dx = e.clientX - this.pointerSteer.lastX;
        this.playerYaw -= dx * 0.0062;
      }
      this.pointerSteer.lastX = e.clientX;
    };

    this._onWindowPointerUp = (e) => {
      if (!this.pointerSteer.active || e.pointerId !== this.pointerSteer.pointerId) return;
      const shouldAct = !this.pointerSteer.moved && this.phase === "EXPLORE";
      const btn = this.pointerSteer.button;
      this.pointerSteer.active = false;
      this.pointerSteer.pointerId = null;
      this.pointerSteer.moved = false;
      if (shouldAct) {
        if (btn === 2) {
          this.castSpell();
        } else {
          this.swordSlash();
        }
      }
    };

    this._onContextMenu = (e) => {
      if (this.phase === "EXPLORE") e.preventDefault();
    };

    this._onWindowBlur = () => {
      this._resetInputs();
    };

    window.addEventListener("keydown", this._onKeyDown);
    window.addEventListener("keyup", this._onKeyUp);
    window.addEventListener("pointermove", this._onWindowPointerMove);
    window.addEventListener("pointerup", this._onWindowPointerUp);
    window.addEventListener("pointercancel", this._onWindowPointerUp);
    window.addEventListener("blur", this._onWindowBlur);

    const dom = this.renderer.domElement;
    dom.addEventListener("pointerdown", this._onCanvasPointerDown);
    dom.addEventListener("contextmenu", this._onContextMenu);

    this._onContextLost = (e) => e.preventDefault();
    dom.addEventListener("webglcontextlost", this._onContextLost);
  }

  _resetInputs() {
    this.input.forward = false;
    this.input.backward = false;
    this.input.left = false;
    this.input.right = false;
    this.input.sprintHold = false;
    this.input.duckHold = false;
    this.input.castHold = false;
    this.analogMove = 0;
    this.analogTurn = 0;
    this.turnRamp = 0;
    this.pointerSteer.active = false;
    this.pointerSteer.pointerId = null;
    this.pointerSteer.moved = false;
  }

  // --- Public Controls ---

  setMovementInput(key, active) {
    soundEngine.unlock();
    if (key in this.input) {
      this.input[key] = active;
    }
  }

  setAnalogInput(move, turn) {
    soundEngine.unlock();
    this.analogMove = THREE.MathUtils.clamp(Number(move) || 0, -1, 1);
    this.analogTurn = THREE.MathUtils.clamp(Number(turn) || 0, -1, 1);
  }

  toggleSprint() {
    soundEngine.unlock();
    this.input.sprintToggle = !this.input.sprintToggle;
    this._emitHud(true);
  }

  setDuck(active) {
    soundEngine.unlock();
    this.input.duckHold = active;
    if (active) {
      this.duckTimer = Math.max(this.duckTimer, 0.9);
      soundEngine.playSlide();
    }
  }

  jump() {
    soundEngine.unlock();
    if (this.phase !== "EXPLORE") return;
    if (this.isGrounded) {
      this.playerVy = 11.8;
      this.isGrounded = false;
      this.duckTimer = 0;
      this.input.duckHold = false;
      soundEngine.playJump();
    }
  }

  _defeatDemon(d) {
    if (d.dead) return;
    d.dead = true;
    d.rig.root.visible = false;
    this.demonsDefeated += 1;
    this.crystals += d.isCursed ? 50 : d.archetype === "SENTINEL" ? 40 : 30;
    soundEngine.playDemonExplosion();
    this._spawnBurst(d.x, 1.6, d.z, 0xf59e0b, 24);
    this._showBanner(`${d.label} Slain!`, "gold", 2.0);
  }

  swordSlash() {
    soundEngine.unlock();
    if (this.phase !== "EXPLORE") return;
    if (this.slashCooldown > 0) return;

    this.slashComboStep = (this.slashComboStep % 3) + 1;
    this.slashComboResetTimer = 1.45;
    this.slashCooldown = this.slashComboStep === 3 ? 0.34 : 0.23;
    this.slashAnimTimer = 0.24;
    soundEngine.playSwordSlash(this.slashComboStep);

    // Auto-face nearest visible demon within 4.6m in front/side and step-in slightly
    let forwardX = -Math.sin(this.playerYaw);
    let forwardZ = -Math.cos(this.playerYaw);
    let bestTarget = null;
    let bestDist = 4.6;

    for (const dist of this.districts) {
      for (const d of dist.demons) {
        if (d.dead) continue;
        const dx = d.x - this.playerX;
        const dz = d.z - this.playerZ;
        const len = Math.hypot(dx, dz);
        if (len < 0.2 || len > bestDist) continue;
        const dot = (forwardX * dx + forwardZ * dz) / len;
        if (dot >= 0.22 && this._hasLineOfSight(this.playerX, this.playerZ, d.x, d.z)) {
          bestDist = len;
          bestTarget = d;
        }
      }
    }

    if (bestTarget) {
      const targetYaw = Math.atan2(-(bestTarget.x - this.playerX), -(bestTarget.z - this.playerZ));
      let diff = targetYaw - this.playerYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerYaw += diff * 0.78;
      forwardX = -Math.sin(this.playerYaw);
      forwardZ = -Math.cos(this.playerYaw);

      // Crisp Witcher melee step-in if slightly out of blade range
      if (bestDist > 1.85) {
        const lunge = Math.min(0.65, bestDist - 1.55);
        const nx = this.playerX + forwardX * lunge;
        const nz = this.playerZ + forwardZ * lunge;
        if (this._isWalkable(nx, this.playerZ)) this.playerX = nx;
        if (this._isWalkable(this.playerX, nz)) this.playerZ = nz;
      }
    }

    // Witcher Blade Parry: deflect nearby incoming demon projectiles
    let parriedBolt = false;
    for (let i = this.demonProjectiles.length - 1; i >= 0; i--) {
      const dp = this.demonProjectiles[i];
      if (Math.hypot(dp.x - this.playerX, dp.z - this.playerZ) < 2.75) {
        this._spawnBurst(dp.x, dp.y, dp.z, 0x7dd3fc, 12);
        this.scene.remove(dp.mesh);
        this.demonProjectiles.splice(i, 1);
        parriedBolt = true;
      }
    }
    if (parriedBolt) {
      this.crystals += 5;
      soundEngine.playSwordParry();
      this._showBanner("Bolt Deflected! (+5 Crystals)", "cyan", 1.3);
    }

    const tier = this._getSpellTier();
    const tierScale = tier === 3 ? 1.38 : tier === 2 ? 1.18 : 1.0;
    const comboScale = this.slashComboStep === 3 ? 1.75 : this.slashComboStep === 2 ? 1.38 : 1.25;
    const baseSwordDmg = Math.round(this.weaponPower * comboScale * tierScale);

    let hitAny = false;
    for (const dist of this.districts) {
      for (const d of dist.demons) {
        if (d.dead) continue;
        const dx = d.x - this.playerX;
        const dz = d.z - this.playerZ;
        const distLen = Math.hypot(dx, dz);
        if (distLen > 3.35) continue;

        const dot = distLen > 0.05 ? (forwardX * dx + forwardZ * dz) / distLen : 1;
        if (dot < 0.18) continue;
        if (!this._hasLineOfSight(this.playerX, this.playerZ, d.x, d.z)) continue;

        hitAny = true;

        // Sentinel Shield Guard interaction
        if (d.archetype === "SENTINEL" && d.isGuarding && this.slashComboStep < 3) {
          const chipDmg = Math.max(4, Math.round(baseSwordDmg * 0.35));
          d.hp = Math.max(0, d.hp - chipDmg);
          d.hitFlash = 0.12;
          soundEngine.playSwordHit(true);
          this._spawnBurst(d.x, 1.45, d.z, 0xfbbf24, 10);
          this._showBanner("Blocked by Shield! Land 3rd Heavy Slash or Sign!", "cyan", 1.4);
        } else {
          if (d.archetype === "SENTINEL" && d.isGuarding) {
            d.isGuarding = false;
            d.staggerTimer = 1.2;
            soundEngine.playSwordParry();
            this._showBanner("Shield Shattered!", "gold", 1.5);
          } else {
            soundEngine.playSwordHit(false);
          }

          d.hp = Math.max(0, d.hp - baseSwordDmg);
          d.hitFlash = 0.16;
          this._spawnBurst(d.x, 1.5, d.z, 0xbae6fd, 14);

          // Interrupt early demon windups & apply light knockback on 3rd heavy hit
          if (d.windupTimer > 0.18 || this.slashComboStep === 3) {
            d.windupTimer = 0;
            d.combatState = "STAGGER";
            d.staggerTimer = Math.max(d.staggerTimer, this.slashComboStep === 3 ? 0.75 : 0.42);
            const nx = distLen > 0.05 ? dx / distLen : forwardX;
            const nz = distLen > 0.05 ? dz / distLen : forwardZ;
            const kx = d.x + nx * 0.65;
            const kz = d.z + nz * 0.65;
            if (this._isWalkable(kx, d.z)) d.x = kx;
            if (this._isWalkable(d.x, kz)) d.z = kz;
            d.rig.root.position.set(d.x, 0, d.z);
          }
        }

        if (d.hp <= 0) {
          this._defeatDemon(d);
        }
      }
    }

    if (hitAny || parriedBolt) {
      this._emitHud(true);
    }
  }

  castSpell() {
    soundEngine.unlock();
    if (this.phase !== "EXPLORE") return;
    if (this.castCooldown > 0) return;

    const tier = this._getSpellTier();
    this.castCooldown = tier === 3 ? 0.22 : 0.26;
    soundEngine.playSpellBlast();

    const mesh = buildPlayerSpellMesh(tier);
    const forwardX = -Math.sin(this.playerYaw);
    const forwardZ = -Math.cos(this.playerYaw);

    // Subtle cone aim-assist toward visible demons within +/-28 deg of facing
    let aimX = forwardX;
    let aimZ = forwardZ;
    let bestScore = -Infinity;
    for (const dist of this.districts) {
      for (const d of dist.demons) {
        if (d.dead) continue;
        const dx = d.x - this.playerX;
        const dz = d.z - this.playerZ;
        const len = Math.hypot(dx, dz);
        if (len < 0.5 || len > 18) continue;
        const nx = dx / len;
        const nz = dz / len;
        const dot = forwardX * nx + forwardZ * nz;
        if (dot >= 0.88 && this._hasLineOfSight(this.playerX, this.playerZ, d.x, d.z)) {
          const score = dot - len * 0.01;
          if (score > bestScore) {
            bestScore = score;
            aimX = nx;
            aimZ = nz;
          }
        }
      }
    }

    mesh.position.set(
      this.playerX + aimX * 0.85,
      this.playerY + (this._isDucking() ? 0.75 : 1.28),
      this.playerZ + aimZ * 0.85,
    );
    mesh.rotation.y = Math.atan2(-aimX, -aimZ);
    this.scene.add(mesh);

    const damage = Math.round(
      this.weaponPower * (tier === 3 ? 1.5 : tier === 2 ? 1.25 : 1.0),
    );
    this.playerSpells.push({
      mesh,
      x: mesh.position.x,
      y: mesh.position.y,
      z: mesh.position.z,
      vx: aimX * 30,
      vz: aimZ * 30,
      damage,
      life: 1.4,
      tier,
    });
  }

  openNearbyChest() {
    soundEngine.unlock();
    if (this.phase !== "EXPLORE" || !this.nearbyChest || this.nearbyChest.opened) return;

    const dist = this.districts.find((d) => d.index === this.nearbyChest.districtIndex);
    if (dist && dist.waystonesCollected < dist.waystonesRequired) {
      soundEngine.playQuizWrong();
      const rem = dist.waystonesRequired - dist.waystonesCollected;
      this._showBanner(
        `Chest Sealed! Collect ${rem} more Waystone Relic${rem > 1 ? "s" : ""} in the City Maze`,
        "red",
        2.6,
      );
      return;
    }

    this._resetInputs();
    const chest = this.nearbyChest;
    chest.opened = true;
    soundEngine.playChestOpen();

    const lid = chest.mesh.getObjectByName("chestLid");
    if (lid) {
      lid.position.y = 1.5;
      lid.rotation.x = -0.4;
    }

    const q1 = this.deck.drawNext(this._getDifficultyTier());
    const totalTime = this.tuning.quizTimerSec;
    this.activeQuiz = {
      chest,
      step: 1,
      question: q1,
      timeRemaining: totalTime,
      totalTime,
    };
    this.phase = "QUIZ_1";
    this._emitHud(true);
  }

  answerQuiz(optionIndex) {
    if ((this.phase !== "QUIZ_1" && this.phase !== "QUIZ_2") || !this.activeQuiz) {
      return;
    }
    const { chest, step, question } = this.activeQuiz;
    const isCorrect = optionIndex === question.correctIndex;
    const district = this.districts.find((d) => d.index === chest.districtIndex);

    if (step === 1) {
      if (isCorrect) {
        this.comboMultiplier = Math.min(this.comboMultiplier + 1, 5);
        const gain = 25 + (this.comboMultiplier - 1) * 5;
        this.weaponPower += gain;
        this.crystals += 20;
        soundEngine.playQuizCorrect();
        this._showBanner(`Gauntlet Charged! +${gain} Weapon Power`, "cyan", 2.2);
      } else {
        this.comboMultiplier = 1;
        this.mistakes.push({
          question,
          chosenIndex: optionIndex,
          quizPhase: "Quiz 1 · Weapon Power-Up",
          districtAt: chest.districtIndex + 1,
        });
        soundEngine.playQuizWrong();
        this._showBanner("Power-Up Missed · Combo Reset", "red", 2.0);
      }

      this._syncRunnerWeaponVisuals();

      const q2 = this.deck.drawNext(this._getDifficultyTier());
      const totalTime = this.tuning.quizTimerSec;
      this.activeQuiz = {
        chest,
        step: 2,
        question: q2,
        timeRemaining: totalTime,
        totalTime,
      };
      this.phase = "QUIZ_2";
      this._emitHud(true);
      return;
    }

    // Quiz 2: District Gate & Portal Unlock
    if (isCorrect) {
      this.comboMultiplier = Math.min(this.comboMultiplier + 1, 5);
      this.crystals += 25;
      soundEngine.playGateUnlock(true);
      if (district) {
        this._unlockDistrictGate(district, true);
        this._openDistrictPortal(district);
      }
      this._showBanner(
        `Golden Avenue & ${district?.theme?.name || "District"} Portal Open!`,
        "gold",
        2.9,
      );
    } else {
      this.comboMultiplier = 1;
      this.mistakes.push({
        question,
        chosenIndex: optionIndex,
        quizPhase: "Quiz 2 · District Gate Unlock",
        districtAt: chest.districtIndex + 1,
      });
      soundEngine.playGateUnlock(false);
      if (district) {
        this._unlockDistrictGate(district, false);
        this._openDistrictPortal(district);
      }
      this._showBanner("Cursed Catacomb & Portal Open · Fight Past Warden!", "red", 2.9);
    }

    this.activeQuiz = null;
    this.nearbyChest = null;
    this.phase = "EXPLORE";
    this._emitHud(true);
  }

  updateCurriculum(selection, aiQuestions = []) {
    this.selection = { ...selection };
    this.tuning = getTierTuning(this.selection);
    this.deck = new QuestionDeck(this.selection, aiQuestions);
  }

  addAiQuestions(questions) {
    this.deck.addAiQuestions(questions);
  }

  startRun(selection, aiQuestions = []) {
    soundEngine.unlock();
    this.updateCurriculum(selection, aiQuestions);
    this._clearAllDistricts();
    this._resetInputs();

    this.phase = "EXPLORE";
    this.playerX = 0;
    this.playerY = 0;
    this.playerZ = 3.0;
    this.playerVy = 0;
    this.playerYaw = 0;
    this.isGrounded = true;
    this.duckTimer = 0;
    this.castCooldown = 0;
    this.slashCooldown = 0;
    this.slashAnimTimer = 0;
    this.slashComboStep = 0;
    this.slashComboResetTimer = 0;
    this.input.sprintToggle = false;

    this.hp = this.maxHp;
    this.invulnTimer = 0;
    this.shakeTimer = 0;
    this.hasShield = false;
    this.weaponPower = 20;
    this.comboMultiplier = 1;
    this.crystals = 0;
    this.demonsDefeated = 0;
    this.districtsExplored = 1;
    this.currentDistrictIndex = 0;
    this.nearbyChest = null;
    this.activeQuiz = null;
    this.mistakes = [];
    this.activeCheckpoint = {
      x: 0,
      z: 3.0,
      yaw: 0,
      districtIndex: 0,
      routeName: "Heritage Bazaar Courtyard",
    };

    this._applyBiomeAtmosphere(0);
    this._spawnDistrict(0);
    this._spawnDistrict(1);

    this._syncRunnerWeaponVisuals();
    this._showBanner("Heritage Bazaar · Explore Any Branching Street", "cyan", 2.8);
    this._emitHud(true);
  }

  respawnAtCheckpoint() {
    if (!this.activeCheckpoint) return;
    soundEngine.unlock();
    this._resetInputs();

    for (const dp of this.demonProjectiles) this.scene.remove(dp.mesh);
    this.demonProjectiles = [];
    for (const sp of this.playerSpells) this.scene.remove(sp.mesh);
    this.playerSpells = [];

    this.phase = "EXPLORE";
    this.playerX = this.activeCheckpoint.x;
    this.playerY = 0;
    this.playerZ = this.activeCheckpoint.z;
    this.playerVy = 0;
    this.playerYaw = this.activeCheckpoint.yaw;
    this.isGrounded = true;
    this.duckTimer = 0;
    this.hp = Math.min(this.maxHp, 3);
    this.invulnTimer = 2.2;
    this.shakeTimer = 0;
    this.currentDistrictIndex = this.activeCheckpoint.districtIndex;
    this._applyBiomeAtmosphere(this.currentDistrictIndex);
    this.lastTime = performance.now();

    soundEngine.playCheckpoint();
    this._syncRunnerWeaponVisuals();
    this._showBanner(
      `Resumed at Checkpoint · ${this.activeCheckpoint.routeName}`,
      "cyan",
      2.6,
    );
    this._emitHud(true);
  }

  returnToTitle() {
    this._resetInputs();
    this._clearAllDistricts();
    this.phase = "TITLE";
    this.playerX = 0;
    this.playerY = 0;
    this.playerZ = 3.0;
    this.playerYaw = 0;
    this.activeQuiz = null;
    this.nearbyChest = null;
    this.activeCheckpoint = null;
    this.bannerMessage = null;
    this._applyBiomeAtmosphere(0);
    this._buildInitialCourtyardBackdrop();
    this._syncRunnerWeaponVisuals();
    this._emitHud(true);
  }

  pause() {
    if (this.phase === "EXPLORE") {
      this._resetInputs();
      this.phase = "PAUSED";
      this._emitHud(true);
    }
  }

  resume() {
    if (this.phase === "PAUSED") {
      this.phase = "EXPLORE";
      this.lastTime = performance.now();
      this._emitHud(true);
    }
  }

  _applyBiomeAtmosphere(districtIndex) {
    const theme = DISTRICT_THEMES[districtIndex % DISTRICT_THEMES.length];
    if (this.scene?.background) {
      this.scene.background.setHex(theme.skyHex);
    }
    if (this.scene?.fog) {
      this.scene.fog.color.setHex(theme.fogHex);
    }
  }

  // --- Exploratory Grid-Based City District Builder ---

  _buildInitialCourtyardBackdrop() {
    this._clearAllDistricts();
    this._spawnDistrict(0);
  }

  _spawnDistrict(districtIndex) {
    const oz = -districtIndex * DISTRICT_DEPTH;
    const theme = DISTRICT_THEMES[districtIndex % DISTRICT_THEMES.length];
    const grid = theme.grid;

    const group = new THREE.Group();
    this.scene.add(group);

    const cobbleMat = new THREE.MeshStandardMaterial({
      map: this.floorTex,
      color: theme.floorTint,
      roughness: 0.78,
      metalness: 0.12,
    });
    const goldenMat = new THREE.MeshStandardMaterial({
      map: this.floorTex,
      color: 0xfde68a,
      roughness: 0.45,
      metalness: 0.35,
    });
    const cursedMat = new THREE.MeshStandardMaterial({
      map: this.floorTex,
      color: 0x881337,
      roughness: 0.74,
      metalness: 0.18,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      map: this.wallTex,
      color: theme.wallTint,
      roughness: 0.82,
      metalness: 0.1,
    });
    const cursedWallMat = new THREE.MeshStandardMaterial({
      map: this.wallTex,
      color: 0x7f1d1d,
      roughness: 0.78,
      metalness: 0.14,
    });

    const walkZones = [];
    const walls = [];
    const traps = [];
    const collectibles = [];
    const demons = [];
    const chests = [];
    const waystones = [];
    const checkpoints = [];
    const goldenZones = [];
    const cursedZones = [];
    const districtLanterns = [];
    const disposableTextures = [];
    const materialsToDispose = [cobbleMat, goldenMat, cursedMat, wallMat, cursedWallMat];

    const charAt = (r, c) => {
      if (r < 0 || r >= GRID_ROWS || c < 0 || c >= GRID_COLS) return "#";
      return grid[r][c];
    };

    const kindOf = (ch) => {
      switch (ch) {
        case "C":
          return "courtyard";
        case "P":
          return "plaza";
        case "B":
          return "bridge";
        case "A":
        case "W":
          return "alcove";
        case "G":
          return "golden";
        case "D":
          return "cursed";
        case "X":
          return "portal";
        case ".":
          return "street";
        default:
          return null;
      }
    };

    const addWall = (x1, z1, x2, z2, mat, height = 4.9) => {
      const len = Math.hypot(x2 - x1, z2 - z1);
      if (len < 0.2) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, 0.75), mat);
      mesh.position.set((x1 + x2) / 2, height / 2, (z1 + z2) / 2);
      mesh.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      walls.push({ x1, z1, x2, z2 });
    };

    const addLantern = (x, z, rotY, isCursed = false) => {
      const lantern = buildLanternMesh(isCursed);
      lantern.position.set(x, 0, z);
      lantern.rotation.y = rotY;
      group.add(lantern);
      districtLanterns.push(lantern);
    };

    const buildGateBarrier = (width, colorHex, title, subtitle) => {
      const gateGrp = new THREE.Group();
      const field = new THREE.Mesh(
        new THREE.PlaneGeometry(width, 4.1),
        new THREE.MeshBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: 0.38,
          side: THREE.DoubleSide,
        }),
      );
      field.position.y = 2.05;
      gateGrp.add(field);

      const bannerTex = createGateBannerTexture(title, subtitle, colorHex);
      const banner = new THREE.Mesh(
        new THREE.PlaneGeometry(3.8, 1.3),
        new THREE.MeshBasicMaterial({ map: bannerTex, transparent: true }),
      );
      banner.position.set(0, 3.65, 0.16);
      gateGrp.add(banner);
      return { gateGrp, bannerTex };
    };

    let goldenGate = null;
    let cursedGate = null;
    let plazaSumX = 0;
    let plazaSumZ = 0;
    let plazaCount = 0;
    let portalPos = { x: 0, z: cellCenterZ(oz, 12) };

    const streetCells = [];
    const alcoveCells = [];
    const bridgeCells = [];
    const goldenCells = [];
    const cursedCells = [];

    // Generate floor tiles, exact perimeter walls, gates, and landmarks from the grid!
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const ch = charAt(r, c);
        const kind = kindOf(ch);
        const cx = cellCenterX(c);
        const cz = cellCenterZ(oz, r);

        if (!kind) {
          // Place atmospheric multi-story sandstone city buildings on blocked tiles flanking streets
          if ((r + c) % 2 === 0 && (c === 0 || c === 8 || r === 3 || r === 5)) {
            const b = buildCityBuilding(4.8, 4.8, 5.4 + ((r + c) % 3) * 0.9, wallMat);
            b.position.set(cx, 0, cz);
            group.add(b);
          }
          continue;
        }

        const isGolden = ch === "G";
        const isCursed = ch === "D";
        const unlocked = !isGolden && !isCursed;
        const zone = {
          minX: cx - CELL / 2,
          maxX: cx + CELL / 2,
          minZ: cz - CELL / 2,
          maxZ: cz + CELL / 2,
          unlocked,
          kind,
        };
        walkZones.push(zone);
        if (isGolden) {
          goldenZones.push(zone);
          goldenCells.push({ r, c, cx, cz });
        }
        if (isCursed) {
          cursedZones.push(zone);
          cursedCells.push({ r, c, cx, cz });
        }
        if (ch === ".") streetCells.push({ r, c, cx, cz });
        if (ch === "A") alcoveCells.push({ r, c, cx, cz });
        if (ch === "B") bridgeCells.push({ r, c, cx, cz });
        if (ch === "P") {
          plazaSumX += cx;
          plazaSumZ += cz;
          plazaCount += 1;
        }
        if (ch === "X") {
          portalPos = { x: cx, z: cz - 1.2 };
        }

        // Waystone Relic chamber
        if (ch === "W") {
          const wsMesh = buildWaystoneRelicMesh();
          wsMesh.position.set(cx, 0, cz);
          group.add(wsMesh);
          waystones.push({
            mesh: wsMesh,
            x: cx,
            z: cz,
            collected: false,
          });
        }

        // Floor slab
        const fMat = isGolden ? goldenMat : isCursed ? cursedMat : cobbleMat;
        const floorMesh = new THREE.Mesh(
          new THREE.BoxGeometry(CELL + 0.16, 0.4, CELL + 0.16),
          fMat,
        );
        floorMesh.position.set(cx, -0.2, cz);
        floorMesh.receiveShadow = true;
        group.add(floorMesh);

        // Check 4 neighbors to place perimeter walls & lock gates seamlessly
        const edges = [
          { nr: r - 1, nc: c, x1: cx - 3, z1: cz + 3, x2: cx + 3, z2: cz + 3, rotY: 0 }, // North (+Z)
          { nr: r + 1, nc: c, x1: cx - 3, z1: cz - 3, x2: cx + 3, z2: cz - 3, rotY: 0 }, // South (-Z)
          { nr: r, nc: c - 1, x1: cx - 3, z1: cz - 3, x2: cx - 3, z2: cz + 3, rotY: Math.PI / 2 }, // West (-X)
          { nr: r, nc: c + 1, x1: cx + 3, z1: cz - 3, x2: cx + 3, z2: cz + 3, rotY: -Math.PI / 2 }, // East (+X)
        ];

        for (const e of edges) {
          const nCh = charAt(e.nr, e.nc);
          const nKind = kindOf(nCh);

          if (!nKind) {
            addWall(e.x1, e.z1, e.x2, e.z2, isCursed ? cursedWallMat : wallMat);
          } else if (ch === "P" && nCh === "G" && !goldenGate) {
            goldenGate = buildGateBarrier(
              CELL,
              "#f59e0b",
              "GOLDEN MAIN AVENUE",
              "SOLVE CHEST TO UNLOCK",
            );
            goldenGate.gateGrp.position.set((e.x1 + e.x2) / 2, 0, (e.z1 + e.z2) / 2);
            goldenGate.gateGrp.rotation.y = e.rotY;
            group.add(goldenGate.gateGrp);
          } else if (ch === "P" && nCh === "D" && !cursedGate) {
            cursedGate = buildGateBarrier(
              CELL,
              "#f43f5e",
              "CURSED CATACOMBS",
              "SEALED DETOUR",
            );
            cursedGate.gateGrp.position.set((e.x1 + e.x2) / 2, 0, (e.z1 + e.z2) / 2);
            cursedGate.gateGrp.rotation.y = e.rotY;
            group.add(cursedGate.gateGrp);
          }
        }
      }
    }

    // Grand Old-World Entry Archway & Signposts in Courtyard
    const archway = buildOldWorldArchway();
    archway.position.set(0, 0, oz + 5.2);
    group.add(archway);

    addLantern(-7.6, oz + 2.5, 0);
    addLantern(7.6, oz + 2.5, Math.PI);
    addLantern(-7.6, oz - 5.2, 0);
    addLantern(7.6, oz - 5.2, Math.PI);

    const signCoords = [
      [-6.8, oz - 5.4],
      [2.6, oz - 5.8],
      [6.8, oz - 5.4],
    ];
    theme.signs.forEach(([topTxt, subTxt], idx) => {
      const sign = buildSignpostMesh(topTxt, subTxt);
      sign.position.set(signCoords[idx][0], 0, signCoords[idx][1]);
      group.add(sign);
      disposableTextures.push(...(sign.userData.textures || []));
    });

    // Path Checkpoints on each of the 3 branching routes
    for (const rc of theme.routes) {
      const cx = cellCenterX(rc.col);
      const cz = cellCenterZ(oz, rc.row);
      const cpMesh = buildCheckpointPadMesh();
      cpMesh.position.set(cx, 0, cz);
      group.add(cpMesh);
      checkpoints.push({
        mesh: cpMesh,
        x: cx,
        z: cz,
        yaw: 0,
        routeName: rc.routeName,
        districtIndex,
        activated: false,
      });
    }

    // Hidden Alcove Loot (Shield + Coins / Health Orb)
    alcoveCells.forEach((cell, idx) => {
      const kind = idx % 2 === 0 ? "SHIELD" : "HEALTH_ORB";
      const orb = buildCollectibleMesh(kind);
      orb.position.set(cell.cx, 0, cell.cz);
      group.add(orb);
      collectibles.push({ mesh: orb, kind, x: cell.cx, z: cell.cz, collected: false });

      const coin = buildCollectibleMesh("CRYSTAL");
      coin.position.set(cell.cx + (cell.cx < 0 ? 2 : -2), 0, cell.cz);
      group.add(coin);
      collectibles.push({
        mesh: coin,
        kind: "CRYSTAL",
        x: cell.cx + (cell.cx < 0 ? 2 : -2),
        z: cell.cz,
        collected: false,
      });
    });

    // Cross-bridge Loot & Trap
    bridgeCells.forEach((cell) => {
      const trap = buildTrapMesh("FLOOR_TRAP", false);
      trap.position.set(cell.cx, 0, cell.cz);
      group.add(trap);
      traps.push({
        mesh: trap,
        kind: "FLOOR_TRAP",
        x: cell.cx,
        z: cell.cz,
        halfW: 2.3,
        halfD: 0.72,
        cooldown: 0,
      });
    });

    // Traps, Coins & Patrolling Demons along Street Sectors
    const midStreets = streetCells.filter((s) => s.r >= 3 && s.r <= 6);
    if (midStreets.length > 0) {
      const tCell = midStreets[Math.floor(midStreets.length / 3)];
      const trapKind = districtIndex % 2 === 0 ? "HANGING_BLADE" : "FLOOR_TRAP";
      const tMesh = buildTrapMesh(trapKind, false);
      tMesh.position.set(tCell.cx, 0, tCell.cz);
      group.add(tMesh);
      traps.push({
        mesh: tMesh,
        kind: trapKind,
        x: tCell.cx,
        z: tCell.cz,
        halfW: 2.3,
        halfD: 0.72,
        cooldown: 0,
      });
    }

    // Spawn 2 Distinct Close-Combat Demon Archetypes along separate branches (never overlapping start!)
    const westGuardCell = midStreets.find((s) => s.c <= 2) || streetCells.find((s) => s.c <= 2);
    const eastGuardCell = midStreets.find((s) => s.c >= 6) || streetCells.find((s) => s.c >= 6);
    const guardCells = [westGuardCell, eastGuardCell].filter(Boolean);

    const makeDemonEntry = ({
      cell,
      archetype,
      hp,
      isCursed,
      patrolDir,
      label,
      traitTag,
      fireCooldown = 1.6,
    }) => {
      const rig = buildDemonRig(this.shadowTex, archetype);
      rig.root.position.set(cell.cx, 0, cell.cz);
      group.add(rig.root);
      return {
        rig,
        archetype,
        traitTag,
        x: cell.cx,
        z: cell.cz,
        homeX: cell.cx,
        homeZ: cell.cz,
        patrolDir,
        strafeDir: patrolDir,
        hp,
        maxHp: hp,
        isCursed,
        combatState: "PATROL",
        windupTimer: 0,
        windupMax: 0.55,
        attackCooldown: 0.55,
        staggerTimer: 0,
        isGuarding: archetype === "SENTINEL",
        fireCooldown,
        roared: false,
        hitFlash: 0,
        dead: false,
        strideTime: 0,
        label,
      };
    };

    guardCells.forEach((gc, idx) => {
      const archetype =
        idx === 0
          ? districtIndex % 2 === 0
            ? "STALKER"
            : "BERSERKER"
          : districtIndex % 2 === 0
            ? "BERSERKER"
            : "SENTINEL";
      const baseHp = 75 + districtIndex * 26;
      const hp =
        archetype === "SENTINEL"
          ? Math.round(baseHp * 1.25)
          : archetype === "STALKER"
            ? Math.round(baseHp * 0.85)
            : baseHp;
      const traitMap = {
        BERSERKER: "Twin-Axe Heavy Cleaver",
        STALKER: "Agile Venom Flanker",
        SENTINEL: "Shielded War-Mace Tank",
      };
      const nameMap = {
        BERSERKER: `${theme.name} Berserker`,
        STALKER: `${theme.name} Venom Stalker`,
        SENTINEL: `${theme.name} Iron Sentinel`,
      };
      demons.push(
        makeDemonEntry({
          cell: gc,
          archetype,
          hp,
          isCursed: false,
          patrolDir: idx === 0 ? 1 : -1,
          label: nameMap[archetype],
          traitTag: traitMap[archetype],
        }),
      );
      addLantern(gc.cx - 2.1, gc.cz + 1.5, 0);
    });

    // Scatter treasure coins along non-alcove exploration streets
    for (let i = 0; i < Math.min(5, streetCells.length); i += 2) {
      const sc = streetCells[i];
      const coin = buildCollectibleMesh("CRYSTAL");
      coin.position.set(sc.cx, 0, sc.cz);
      group.add(coin);
      collectibles.push({ mesh: coin, kind: "CRYSTAL", x: sc.cx, z: sc.cz, collected: false });
    }

    // Shrine Plaza Treasure Chest
    const chestX = plazaCount > 0 ? Math.round((plazaSumX / plazaCount) * 10) / 10 : 0;
    const chestZ = plazaCount > 0 ? plazaSumZ / plazaCount : cellCenterZ(oz, 7);
    const chestMesh = buildTreasureChest();
    chestMesh.position.set(chestX, 0, chestZ);
    group.add(chestMesh);
    chests.push({
      mesh: chestMesh,
      x: chestX,
      z: chestZ,
      districtIndex,
      opened: false,
    });

    // Golden Avenue Coins & Gatekeeper (Sentinel or Berserker)
    if (goldenCells.length > 0) {
      goldenCells.slice(0, 3).forEach((gc) => {
        const coin = buildCollectibleMesh("CRYSTAL");
        coin.position.set(gc.cx, 0, gc.cz);
        group.add(coin);
        collectibles.push({ mesh: coin, kind: "CRYSTAL", x: gc.cx, z: gc.cz, collected: false });
      });

      const gDemonCell = goldenCells[goldenCells.length - 1];
      const goldArchetype = districtIndex % 2 === 0 ? "SENTINEL" : "BERSERKER";
      const goldHp = Math.round((95 + districtIndex * 32) * (goldArchetype === "SENTINEL" ? 1.2 : 1.0));
      demons.push(
        makeDemonEntry({
          cell: gDemonCell,
          archetype: goldArchetype,
          hp: goldHp,
          isCursed: false,
          patrolDir: -1,
          label:
            goldArchetype === "SENTINEL"
              ? "Golden Avenue Shield-Bearer"
              : "Golden Avenue War-Cleaver",
          traitTag:
            goldArchetype === "SENTINEL"
              ? "Shielded War-Mace Tank"
              : "Twin-Axe Heavy Cleaver",
        }),
      );
    }

    // Cursed Catacomb Traps, Red Lanterns & Abyssal Greatsword Duelist (+30% HP)
    if (cursedCells.length > 0) {
      const cMid = cursedCells[Math.floor(cursedCells.length / 2)];
      const cTrap1 = buildTrapMesh("FLOOR_TRAP", true);
      cTrap1.position.set(cMid.cx, 0, cMid.cz);
      group.add(cTrap1);
      traps.push({
        mesh: cTrap1,
        kind: "FLOOR_TRAP",
        x: cMid.cx,
        z: cMid.cz,
        halfW: 2.3,
        halfD: 0.72,
        cooldown: 0,
      });

      addLantern(cMid.cx - 2.1, cMid.cz, 0, true);

      const cGuardCell = cursedCells[cursedCells.length - 1];
      const cursedHp = Math.round((95 + districtIndex * 32) * 1.3);
      demons.push(
        makeDemonEntry({
          cell: cGuardCell,
          archetype: "DUELIST",
          hp: cursedHp,
          isCursed: true,
          patrolDir: 1,
          label: "Cursed Abyssal Duelist (+30% HP)",
          traitTag: "Abyssal Greatsword Master",
          fireCooldown: 1.5,
        }),
      );
    }

    // Animated Ancient Energy Portal at end of District
    const portalMesh = buildPortalArchwayMesh();
    portalMesh.position.set(portalPos.x, 0, portalPos.z);
    group.add(portalMesh);
    const portal = {
      mesh: portalMesh,
      x: portalPos.x,
      z: portalPos.z,
      open: false,
      districtIndex,
    };

    const waystonesRequired = waystones.length;

    this.districts.push({
      index: districtIndex,
      oz,
      theme,
      group,
      walkZones,
      walls,
      goldenZones,
      cursedZones,
      traps,
      collectibles,
      demons,
      chests,
      waystones,
      waystonesRequired,
      waystonesCollected: 0,
      checkpoints,
      portal,
      goldenGate,
      cursedGate,
      disposableTextures,
      materialsToDispose,
    });
    this.lanterns.push(...districtLanterns);
  }

  _unlockDistrictGate(district, golden) {
    if (golden) {
      for (const gz of district.goldenZones) gz.unlocked = true;
      if (district.goldenGate) district.goldenGate.gateGrp.visible = false;
    } else {
      for (const cz of district.cursedZones) cz.unlocked = true;
      if (district.cursedGate) district.cursedGate.gateGrp.visible = false;
    }
  }

  _openDistrictPortal(district) {
    if (!district || !district.portal || district.portal.open) return;
    district.portal.open = true;

    const vortex = district.portal.mesh.getObjectByName("portalVortex");
    if (vortex) {
      vortex.material.color.setHex(0x38bdf8);
      vortex.material.opacity = 0.58;
    }
    const outerRing = district.portal.mesh.getObjectByName("portalOuterRing");
    if (outerRing) {
      outerRing.material.color.setHex(0x38bdf8);
      outerRing.material.emissive.setHex(0x0ea5e9);
      outerRing.material.emissiveIntensity = 2.6;
    }
    const innerRing = district.portal.mesh.getObjectByName("portalInnerRing");
    if (innerRing) {
      innerRing.material.color.setHex(0xfacc15);
      innerRing.material.opacity = 0.92;
    }
    const core = district.portal.mesh.getObjectByName("portalCore");
    if (core) {
      core.visible = true;
      core.material.emissiveIntensity = 2.5;
    }
  }

  _traversePortal(district) {
    const nextIndex = district.index + 1;
    const nextOz = -nextIndex * DISTRICT_DEPTH;
    const leavingThemeIdx = district.index % DISTRICT_THEMES.length;

    soundEngine.playPortalEnter();
    this._spawnBurst(district.portal.x, 2.0, district.portal.z, 0x38bdf8, 22);

    // Grant unique Portal Blessing depending on the district mastered!
    let blessingMsg = "";
    if (leavingThemeIdx === 0) {
      this.weaponPower += 15;
      blessingMsg = "G.One Gauntlet Surge (+15 PWR)";
    } else if (leavingThemeIdx === 1) {
      this.hp = Math.min(this.maxHp, this.hp + 1);
      blessingMsg = "Aqueduct Vitality (+1 HP)";
    } else if (leavingThemeIdx === 2) {
      this.hasShield = true;
      blessingMsg = "Citadel Aegis (H.A.R.T. Shield)";
    } else {
      this.crystals += 50;
      blessingMsg = "Astral Bounty (+50 Crystals)";
    }
    this._syncRunnerWeaponVisuals();

    const maxExistingIdx = this.districts[this.districts.length - 1]?.index ?? 0;
    if (maxExistingIdx < nextIndex + 1) {
      this._spawnDistrict(nextIndex + 1);
    }

    for (const dp of this.demonProjectiles) this.scene.remove(dp.mesh);
    this.demonProjectiles = [];
    for (const sp of this.playerSpells) this.scene.remove(sp.mesh);
    this.playerSpells = [];

    this.currentDistrictIndex = nextIndex;
    this.districtsExplored = Math.max(this.districtsExplored, nextIndex + 1);
    this.playerX = 0;
    this.playerY = 0;
    this.playerZ = nextOz + 3.0;
    this.playerVy = 0;
    this.playerYaw = 0;
    this.isGrounded = true;
    this.invulnTimer = Math.max(this.invulnTimer, 1.0);
    this.crystals += 20;

    this._applyBiomeAtmosphere(nextIndex);
    const nextTheme = DISTRICT_THEMES[nextIndex % DISTRICT_THEMES.length];

    this.activeCheckpoint = {
      x: 0,
      z: nextOz + 3.0,
      yaw: 0,
      districtIndex: nextIndex,
      routeName: `${nextTheme.name} Courtyard`,
    };

    while (this.districts.length > 0 && this.districts[0].index < this.currentDistrictIndex - 1) {
      const old = this.districts.shift();
      this.scene.remove(old.group);
      old.goldenGate?.bannerTex?.dispose();
      old.cursedGate?.bannerTex?.dispose();
      for (const tex of old.disposableTextures) tex?.dispose();
      for (const mat of old.materialsToDispose) mat?.dispose();
    }

    this._spawnBurst(this.playerX, 1.6, this.playerZ, 0xfbbf24, 18);
    this._showBanner(
      `${nextTheme.name} · ${blessingMsg}`,
      "gold",
      3.1,
    );
    this._emitHud(true);
  }

  _clearAllDistricts() {
    for (const d of this.districts) {
      this.scene.remove(d.group);
      d.goldenGate?.bannerTex?.dispose();
      d.cursedGate?.bannerTex?.dispose();
      for (const tex of d.disposableTextures) tex?.dispose();
      for (const mat of d.materialsToDispose || []) mat?.dispose();
    }
    this.districts = [];
    this.lanterns = [];

    for (const sp of this.playerSpells) this.scene.remove(sp.mesh);
    this.playerSpells = [];

    for (const dp of this.demonProjectiles) this.scene.remove(dp.mesh);
    this.demonProjectiles = [];

    for (const p of this.particles) this.scene.remove(p.mesh);
    this.particles = [];
  }

  // --- Helpers ---

  _isPointStrictlyWalkable(x, z) {
    for (const dist of this.districts) {
      for (const zone of dist.walkZones) {
        if (zone.unlocked && pointInZone(x, z, zone)) {
          return true;
        }
      }
    }
    return false;
  }

  _isPointNearAnyZone(x, z) {
    for (const dist of this.districts) {
      for (const zone of dist.walkZones) {
        if (
          x >= zone.minX - 1 &&
          x <= zone.maxX + 1 &&
          z >= zone.minZ - 1 &&
          z <= zone.maxZ + 1
        ) {
          return true;
        }
      }
    }
    return false;
  }

  _isSegmentBlockedByWall(x1, z1, x2, z2, pad = 0.38) {
    const padSq = pad * pad;
    for (const dist of this.districts) {
      if (Math.abs(dist.index - this.currentDistrictIndex) > 1) continue;
      for (const w of dist.walls) {
        if (segmentToSegmentDistSq(x1, z1, x2, z2, w.x1, w.z1, w.x2, w.z2) <= padSq) {
          return true;
        }
      }
    }
    return false;
  }

  _hasLineOfSight(x1, z1, x2, z2) {
    if (this._isSegmentBlockedByWall(x1, z1, x2, z2, 0.38)) {
      return false;
    }
    const totalDist = Math.hypot(x2 - x1, z2 - z1);
    const steps = Math.max(2, Math.ceil(totalDist / 0.45));
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = x1 + (x2 - x1) * t;
      const sz = z1 + (z2 - z1) * t;
      if (!this._isPointStrictlyWalkable(sx, sz)) {
        return false;
      }
    }
    return true;
  }

  _isWalkable(x, z) {
    const r = 0.32;
    const samples = [
      [x - r, z - r],
      [x + r, z - r],
      [x - r, z + r],
      [x + r, z + r],
    ];
    for (const [sx, sz] of samples) {
      if (!this._isPointStrictlyWalkable(sx, sz)) return false;
    }
    return true;
  }

  _isDucking() {
    return this.input.duckHold || this.duckTimer > 0;
  }

  _getSpellTier() {
    if (this.weaponPower >= 70) return 3;
    if (this.weaponPower >= 45) return 2;
    return 1;
  }

  _getDifficultyTier() {
    if (this.districtsExplored >= 4) return 3;
    if (this.districtsExplored >= 2) return 2;
    return 1;
  }

  _syncRunnerWeaponVisuals() {
    const tier = this._getSpellTier();
    this.runner.tier1Sparks.visible = tier >= 1;
    this.runner.tier2Arcs.visible = tier >= 2;
    this.runner.tier3Matrix.visible = tier >= 3;
    this.runner.shieldShell.visible = this.hasShield;
  }

  _showBanner(text, tone = "cyan", duration = 2.2) {
    this.bannerMessage = text;
    this.bannerTone = tone;
    this.bannerTimer = duration;
  }

  _spawnBurst(x, y, z, hexColor, count = 14) {
    const mat = new THREE.MeshBasicMaterial({ color: hexColor });
    const geo = new THREE.OctahedronGeometry(0.13, 0);
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: (Math.random() - 0.5) * 9,
        vy: 2 + Math.random() * 5,
        vz: (Math.random() - 0.5) * 9,
        life: 0.55 + Math.random() * 0.3,
      });
    }
  }

  _applyPlayerDamage(reason) {
    if (this.invulnTimer > 0 || this.phase !== "EXPLORE") return;

    if (this.hasShield) {
      this.hasShield = false;
      this.invulnTimer = 1.25;
      this.shakeTimer = 0.22;
      soundEngine.playShieldBreak();
      this._syncRunnerWeaponVisuals();
      this._showBanner("H.A.R.T. Shield Absorbed Hit!", "cyan", 1.8);
      return;
    }

    this.hp = Math.max(0, this.hp - 1);
    this.invulnTimer = 1.25;
    this.shakeTimer = 0.32;
    soundEngine.playHurt();

    if (this.hp <= 0) {
      this._resetInputs();
      this.phase = "GAME_OVER";
      soundEngine.playGameOver();
      this._showBanner("Explorer Fallen · Open Revision Chest", "red", 3.0);
    } else {
      this._showBanner(`${reason} (${this.hp}/${this.maxHp} HP)`, "red", 1.8);
    }
    this._emitHud(true);
  }

  // --- Loop ---

  _startLoop() {
    const tick = () => {
      if (this.disposed) return;
      const now = performance.now();
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;

      this._update(dt);
      this.renderer.render(this.scene, this.camera);

      if (this.isSoftwareGl) {
        this._afterDraw(tick);
      } else {
        this.frameId = requestAnimationFrame(tick);
      }
    };

    if (this.isSoftwareGl) {
      this._afterDraw(tick);
    } else {
      this.frameId = requestAnimationFrame(tick);
    }
  }

  _afterDraw(cb) {
    const gl = this.renderer.getContext();
    if (!gl || !gl.fenceSync) {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  _update(dt) {
    const nowSec = performance.now() * 0.007;
    for (let i = 0; i < this.lanterns.length; i++) {
      const flame = this.lanterns[i].getObjectByName("flame");
      if (flame) {
        flame.scale.setScalar(0.9 + Math.sin(nowSec + i * 1.9) * 0.14);
      }
    }

    for (const dist of this.districts) {
      for (const cp of dist.checkpoints) {
        const beacon = cp.mesh.getObjectByName("cpBeacon");
        if (beacon) {
          beacon.rotation.y += dt * (cp.activated ? 3.2 : 1.4);
          beacon.position.y = 1.25 + Math.sin(nowSec * 0.6 + cp.z) * 0.1;
        }
      }
      for (const ws of dist.waystones) {
        if (ws.collected) continue;
        const cry = ws.mesh.getObjectByName("waystoneCrystal");
        const cage = ws.mesh.getObjectByName("waystoneCage");
        if (cry) {
          cry.rotation.y += dt * 2.2;
          cry.position.y = 1.45 + Math.sin(nowSec * 0.7 + ws.x) * 0.12;
        }
        if (cage) {
          cage.rotation.x += dt * 1.4;
          cage.rotation.y -= dt * 1.7;
        }
      }
      if (dist.portal) {
        const outerRing = dist.portal.mesh.getObjectByName("portalOuterRing");
        const innerRing = dist.portal.mesh.getObjectByName("portalInnerRing");
        const core = dist.portal.mesh.getObjectByName("portalCore");
        const vortex = dist.portal.mesh.getObjectByName("portalVortex");
        if (dist.portal.open) {
          if (outerRing) outerRing.rotation.z += dt * 1.4;
          if (innerRing) innerRing.rotation.z -= dt * 2.2;
          if (core) {
            core.rotation.x += dt * 1.8;
            core.rotation.y += dt * 2.4;
          }
          if (vortex) vortex.rotation.z += dt * 0.8;
        } else if (innerRing) {
          innerRing.rotation.z += dt * 0.25;
        }
      }
    }

    this.runner.hartCore.rotation.y += dt * 3;
    this.runner.tier1Sparks.rotation.y += dt * 2.4;
    this.runner.tier2Arcs.rotation.y -= dt * 2.9;
    this.runner.tier3Matrix.rotation.y += dt * 1.7;
    this.runner.shieldShell.rotation.y -= dt * 1.5;

    this._updateParticles(dt);

    if (this.phase === "TITLE") {
      this.runner.root.position.set(0, 0, 3.0);
      this.runner.root.rotation.y = 0;
      const sway = Math.sin(performance.now() * 0.00035) * 0.45;
      this.camera.position.set(Math.sin(sway) * 5.2, 3.4, 8.2);
      this.camera.lookAt(0, 1.8, -10);
      return;
    }

    if (this.phase === "PAUSED" || this.phase === "GAME_OVER") {
      return;
    }

    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) this.bannerMessage = null;
    }
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;
    if (this.castCooldown > 0) this.castCooldown -= dt;
    if (this.slashCooldown > 0) this.slashCooldown -= dt;
    if (this.slashAnimTimer > 0) this.slashAnimTimer = Math.max(0, this.slashAnimTimer - dt);
    if (this.slashComboResetTimer > 0) {
      this.slashComboResetTimer -= dt;
      if (this.slashComboResetTimer <= 0) this.slashComboStep = 0;
    }
    if (this.duckTimer > 0) this.duckTimer = Math.max(0, this.duckTimer - dt);

    if (this.phase === "QUIZ_1" || this.phase === "QUIZ_2") {
      if (this.activeQuiz) {
        this.activeQuiz.timeRemaining -= dt;
        if (this.activeQuiz.timeRemaining <= 0) {
          this.answerQuiz(-1);
        }
      }
      this._updateFollowCamera(dt);
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.08) {
        this.hudEmitAccum = 0;
        this._emitHud(false);
      }
      return;
    }

    // --- EXPLORE PHASE (Manual Controls, Zero Auto-Run) ---
    const keyTurn = (this.input.left ? 1 : 0) - (this.input.right ? 1 : 0);
    if (keyTurn !== 0) {
      this.turnRamp = Math.min(1, this.turnRamp + dt * 4.0);
    } else {
      this.turnRamp = 0;
    }
    const effKeyTurn = keyTurn !== 0 ? keyTurn * (0.52 + 0.48 * this.turnRamp) : 0;
    const turnInput = THREE.MathUtils.clamp(effKeyTurn + this.analogTurn, -1, 1);

    if (Math.abs(turnInput) > 0.01) {
      this.playerYaw += turnInput * 2.05 * dt;
    }

    const keyMove = (this.input.forward ? 1 : 0) - (this.input.backward ? 1 : 0);
    const moveInput = THREE.MathUtils.clamp(keyMove + this.analogMove, -1, 1);

    // Subtle corridor alignment assist when walking forward without turning
    if (moveInput > 0.25 && Math.abs(turnInput) < 0.05 && !this.pointerSteer.moved) {
      const nearestCardinal = Math.round(this.playerYaw / (Math.PI / 2)) * (Math.PI / 2);
      if (Math.abs(nearestCardinal - this.playerYaw) < 0.24) {
        this.playerYaw = THREE.MathUtils.damp(this.playerYaw, nearestCardinal, 4.5, dt);
      }
    }

    const isSprinting = this.input.sprintHold || this.input.sprintToggle;
    const speed =
      Math.abs(moveInput) > 0.05
        ? (isSprinting ? this.tuning.sprintSpeed : this.tuning.walkSpeed) *
          (moveInput < 0 ? 0.78 : 1) *
          Math.abs(moveInput)
        : 0;

    if (speed > 0.01) {
      const moveSign = moveInput >= 0 ? 1 : -1;
      const dirX = -Math.sin(this.playerYaw) * moveSign;
      const dirZ = -Math.cos(this.playerYaw) * moveSign;
      const stepDist = speed * dt;

      const nextX = this.playerX + dirX * stepDist;
      const nextZ = this.playerZ + dirZ * stepDist;

      if (this._isWalkable(nextX, this.playerZ)) {
        this.playerX = nextX;
      } else {
        // Gentle corner-slide nudge into doorways along Z
        const nudge = stepDist * 0.65;
        if (this._isWalkable(nextX, this.playerZ + nudge)) this.playerZ += nudge;
        else if (this._isWalkable(nextX, this.playerZ - nudge)) this.playerZ -= nudge;
      }

      if (this._isWalkable(this.playerX, nextZ)) {
        this.playerZ = nextZ;
      } else {
        // Gentle corner-slide nudge into doorways along X
        const nudge = stepDist * 0.65;
        if (this._isWalkable(this.playerX + nudge, nextZ)) this.playerX += nudge;
        else if (this._isWalkable(this.playerX - nudge, nextZ)) this.playerX -= nudge;
      }
    }

    if (this.input.castHold && this.castCooldown <= 0) {
      this.castSpell();
    }

    if (!this.isGrounded) {
      this.playerVy -= 26 * dt;
      this.playerY += this.playerVy * dt;
      if (this.playerY <= 0) {
        this.playerY = 0;
        this.playerVy = 0;
        this.isGrounded = true;
      }
    }

    const isDuck = this._isDucking() && this.isGrounded;
    this.runner.root.position.set(this.playerX, 0, this.playerZ);
    this.runner.root.rotation.y = this.playerYaw;
    this.runner.bodyGroup.position.y = this.playerY + (isDuck ? -0.54 : 0);
    this.runner.bodyGroup.rotation.x = THREE.MathUtils.damp(
      this.runner.bodyGroup.rotation.x,
      isDuck ? -0.82 : moveInput > 0.15 ? (isSprinting ? 0.16 : 0.08) : 0,
      14,
      dt,
    );
    this.runner.contactShadow.scale.setScalar(
      THREE.MathUtils.clamp(1 - this.playerY * 0.18, 0.45, 1),
    );

    if (this.runner.scarfTail) {
      this.runner.scarfTail.rotation.x =
        0.24 + (Math.abs(speed) > 0.2 ? 0.35 + Math.sin(nowSec * 1.4) * 0.14 : Math.sin(nowSec * 0.4) * 0.04);
    }

    if (this.slashAnimTimer > 0) {
      const p = 1 - this.slashAnimTimer / 0.24;
      const swingSign = this.slashComboStep === 2 ? -1 : 1;
      const sweep = (-1.15 + p * 2.35) * swingSign;
      this.runner.rightArm.rotation.x = this.slashComboStep === 3 ? 1.55 - p * 1.45 : 1.15;
      this.runner.rightArm.rotation.y = sweep;
      this.runner.rightArm.rotation.z = this.slashComboStep === 3 ? -0.35 : 0.48 * swingSign;
      this.runner.leftArm.rotation.x = -0.35;
      this.runner.bodyGroup.rotation.y = sweep * 0.28;
      if (this.runner.swordPivot) {
        this.runner.swordPivot.rotation.x = -Math.PI * 0.48;
      }
      if (this.runner.slashArc) {
        this.runner.slashArc.visible = true;
        this.runner.slashArc.rotation.z = sweep * 0.85;
        this.runner.slashArc.rotation.y = this.slashComboStep === 3 ? 0.52 : swingSign * 0.2;
        this.runner.slashArc.material.opacity = (1 - p) * 0.9;
      }
    } else {
      if (this.runner.slashArc) this.runner.slashArc.visible = false;
      this.runner.bodyGroup.rotation.y = THREE.MathUtils.damp(
        this.runner.bodyGroup.rotation.y,
        0,
        14,
        dt,
      );
      if (this.runner.swordPivot) {
        this.runner.swordPivot.rotation.x = -Math.PI * 0.42;
      }

      if (Math.abs(speed) > 0.2 && this.isGrounded && !isDuck) {
        this.walkAnimTime += dt * Math.abs(speed) * 1.15;
        const swing = Math.sin(this.walkAnimTime) * 0.78;
        this.runner.leftLeg.rotation.x = swing;
        this.runner.rightLeg.rotation.x = -swing;
        this.runner.leftArm.rotation.x = -swing * 0.7;
        this.runner.rightArm.rotation.x = 0.28 + swing * 0.45;
        this.runner.rightArm.rotation.y = THREE.MathUtils.damp(this.runner.rightArm.rotation.y, 0, 12, dt);
        this.runner.rightArm.rotation.z = THREE.MathUtils.damp(this.runner.rightArm.rotation.z, 0, 12, dt);

        this.stepAccum += dt * Math.abs(speed);
        if (this.stepAccum >= 3.1) {
          this.stepAccum = 0;
          soundEngine.playFootstep();
        }
      } else if (!this.isGrounded) {
        this.runner.leftLeg.rotation.x = 0.4;
        this.runner.rightLeg.rotation.x = -0.35;
        this.runner.leftArm.rotation.x = -0.65;
        this.runner.rightArm.rotation.x = 0.65;
        this.runner.rightArm.rotation.y = 0;
        this.runner.rightArm.rotation.z = 0;
      } else {
        this.runner.leftLeg.rotation.x = THREE.MathUtils.damp(this.runner.leftLeg.rotation.x, 0, 12, dt);
        this.runner.rightLeg.rotation.x = THREE.MathUtils.damp(this.runner.rightLeg.rotation.x, 0, 12, dt);
        this.runner.leftArm.rotation.x = THREE.MathUtils.damp(this.runner.leftArm.rotation.x, 0, 12, dt);
        this.runner.rightArm.rotation.x = THREE.MathUtils.damp(this.runner.rightArm.rotation.x, 0.25, 12, dt);
        this.runner.rightArm.rotation.y = THREE.MathUtils.damp(this.runner.rightArm.rotation.y, -0.12, 12, dt);
        this.runner.rightArm.rotation.z = THREE.MathUtils.damp(this.runner.rightArm.rotation.z, 0, 12, dt);
      }
    }

    if (this.invulnTimer > 0) {
      this.runner.bodyGroup.visible = Math.floor(this.invulnTimer * 16) % 2 === 0;
    } else {
      this.runner.bodyGroup.visible = true;
    }

    this.playerGlowLight.position.set(this.playerX, this.playerY + 2.2, this.playerZ);
    this.keyLight.position.set(this.playerX + 12, 22, this.playerZ + 14);
    this.keyLight.target.position.set(this.playerX, 0, this.playerZ - 8);

    const activeDistIdx = Math.max(0, Math.floor((-this.playerZ + 12) / DISTRICT_DEPTH));
    if (activeDistIdx > this.currentDistrictIndex) {
      this.currentDistrictIndex = activeDistIdx;
      this.districtsExplored = Math.max(this.districtsExplored, activeDistIdx + 1);
    }
    const maxExistingIdx = this.districts[this.districts.length - 1]?.index ?? 0;
    if (maxExistingIdx < this.currentDistrictIndex + 1) {
      this._spawnDistrict(maxExistingIdx + 1);
    }

    this._updateWorldInteractions(dt);
    this._updateProjectiles(dt);
    this._updateFollowCamera(dt);

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.06) {
      this.hudEmitAccum = 0;
      this._emitHud(false);
    }
  }

  _updateWorldInteractions(dt) {
    let foundChest = null;

    for (const dist of this.districts) {
      // Check Waystone Relics
      for (const ws of dist.waystones) {
        if (!ws.collected) {
          const d = Math.hypot(this.playerX - ws.x, this.playerZ - ws.z);
          if (d < 1.85) {
            ws.collected = true;
            ws.mesh.visible = false;
            dist.waystonesCollected += 1;
            this.crystals += 25;
            this.weaponPower += 8;
            this._syncRunnerWeaponVisuals();
            soundEngine.playPowerup();
            this._spawnBurst(ws.x, 1.4, ws.z, 0x38bdf8, 16);

            if (dist.waystonesCollected >= dist.waystonesRequired) {
              this._showBanner("All Waystones Found · Shrine Chest Unsealed!", "gold", 2.8);
            } else {
              const rem = dist.waystonesRequired - dist.waystonesCollected;
              this._showBanner(`Waystone Found (+25 Crystals) · ${rem} Remaining`, "cyan", 2.4);
            }
            this._emitHud(true);
          }
        }
      }

      // Check Path Checkpoints
      for (const cp of dist.checkpoints) {
        if (!cp.activated) {
          const d = Math.hypot(this.playerX - cp.x, this.playerZ - cp.z);
          if (d < 2.25) {
            cp.activated = true;
            const ring = cp.mesh.getObjectByName("cpRing");
            if (ring) {
              ring.material.color.setHex(0x38bdf8);
              ring.material.opacity = 0.9;
            }
            const beacon = cp.mesh.getObjectByName("cpBeacon");
            if (beacon) {
              beacon.material.color.setHex(0x38bdf8);
              beacon.material.emissive.setHex(0x0ea5e9);
              beacon.material.emissiveIntensity = 2.6;
            }
            this.activeCheckpoint = {
              x: cp.x,
              z: cp.z,
              yaw: this.playerYaw,
              districtIndex: dist.index,
              routeName: cp.routeName,
            };
            soundEngine.playCheckpoint();
            this._spawnBurst(cp.x, 0.9, cp.z, 0x38bdf8, 12);
            this._showBanner(`Checkpoint Saved · ${cp.routeName}`, "cyan", 2.2);
            this._emitHud(true);
          }
        }
      }

      // Check Open Portal Traversal
      if (dist.portal && dist.portal.open) {
        const portalDist = Math.hypot(
          this.playerX - dist.portal.x,
          this.playerZ - dist.portal.z,
        );
        if (portalDist < 2.35) {
          this._traversePortal(dist);
          return;
        }
      }

      for (const ch of dist.chests) {
        const gem = ch.mesh.getObjectByName("holoGem");
        if (gem) {
          gem.rotation.y += dt * 2.2;
          gem.position.y = 1.95 + Math.sin(performance.now() * 0.004) * 0.14;
        }
        if (!ch.opened) {
          const d = Math.hypot(this.playerX - ch.x, this.playerZ - ch.z);
          if (d < 4.2) foundChest = ch;
        }
      }

      for (const trap of dist.traps) {
        if (trap.cooldown > 0) trap.cooldown -= dt;
        if (
          trap.cooldown <= 0 &&
          Math.abs(this.playerX - trap.x) < trap.halfW &&
          Math.abs(this.playerZ - trap.z) < trap.halfD
        ) {
          if (trap.kind === "FLOOR_TRAP" && this.playerY < 0.65) {
            trap.cooldown = 1.2;
            this._applyPlayerDamage("Cobblestone Spike Pit");
          } else if (trap.kind === "HANGING_BLADE" && !this._isDucking() && this.playerY < 0.4) {
            trap.cooldown = 1.2;
            this._applyPlayerDamage("Low Timber Blade");
          }
        }
      }

      for (const col of dist.collectibles) {
        if (col.collected) continue;
        col.mesh.rotation.y += dt * 2.6;
        const d = Math.hypot(this.playerX - col.x, this.playerZ - col.z);
        if (d < 1.35) {
          col.collected = true;
          col.mesh.visible = false;
          this._spawnBurst(col.x, 1.0, col.z, col.kind === "CRYSTAL" ? 0xfacc15 : 0x38bdf8, 12);
          if (col.kind === "CRYSTAL") {
            this.crystals += 10 * this.comboMultiplier;
            soundEngine.playCrystalPickup();
          } else if (col.kind === "SHIELD") {
            this.hasShield = true;
            this._syncRunnerWeaponVisuals();
            soundEngine.playPowerup();
            this._showBanner("H.A.R.T. Shield Equipped!", "cyan", 1.8);
          } else if (col.kind === "HEALTH_ORB") {
            this.hp = Math.min(this.maxHp, this.hp + 1);
            soundEngine.playPowerup();
            this._showBanner("Health Orb Restored +1 HP!", "cyan", 1.8);
          }
        }
      }

      for (const d of dist.demons) {
        if (d.dead) continue;
        const dxToPlayer = this.playerX - d.x;
        const dzToPlayer = this.playerZ - d.z;
        const distToPlayer = Math.hypot(dxToPlayer, dzToPlayer);

        d.rig.haloRing.rotation.z += dt * (d.windupTimer > 0 ? 4.2 : 1.5);
        d.rig.core.rotation.y += dt * 2.4;

        if (d.hitFlash > 0) {
          d.hitFlash -= dt;
          d.rig.body.scale.setScalar(1.06);
        } else {
          d.rig.body.scale.setScalar(1.0);
        }

        if (d.attackCooldown > 0) d.attackCooldown -= dt;

        // Soft melee body separation so Witcher and demon never overlap inside each other
        if (distToPlayer < 1.05 && distToPlayer > 0.01) {
          const push = (1.05 - distToPlayer) * 0.5;
          const px = this.playerX + (dxToPlayer / distToPlayer) * push;
          const pz = this.playerZ + (dzToPlayer / distToPlayer) * push;
          if (this._isWalkable(px, this.playerZ)) this.playerX = px;
          if (this._isWalkable(this.playerX, pz)) this.playerZ = pz;
        }

        const hasLos =
          distToPlayer < 19 &&
          this._hasLineOfSight(d.x, d.z, this.playerX, this.playerZ);

        // Staggered state (interrupted by heavy slash or Sign!)
        if (d.staggerTimer > 0) {
          d.staggerTimer -= dt;
          d.combatState = "STAGGER";
          d.rig.body.rotation.x = THREE.MathUtils.damp(d.rig.body.rotation.x, -0.24, 12, dt);
          d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, 0.35, 10, dt);
          d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, 0.35, 10, dt);
          if (d.rig.glowMat) d.rig.glowMat.emissiveIntensity = 1.2;
          continue;
        }

        d.rig.body.rotation.x = THREE.MathUtils.damp(d.rig.body.rotation.x, 0, 10, dt);
        d.rig.body.position.y = THREE.MathUtils.damp(d.rig.body.position.y, 0, 10, dt);

        if (hasLos) {
          if (!d.roared) {
            d.roared = true;
            soundEngine.playDemonRoar();
          }
          const angleToPlayer = Math.atan2(dxToPlayer, dzToPlayer);
          d.rig.root.rotation.y = angleToPlayer;
          const dirToPlayerX = dxToPlayer / Math.max(distToPlayer, 0.01);
          const dirToPlayerZ = dzToPlayer / Math.max(distToPlayer, 0.01);

          // Active telegraphed melee windup!
          if (d.windupTimer > 0) {
            d.windupTimer -= dt;
            d.combatState = "WINDUP";
            d.isGuarding = false;
            if (d.rig.glowMat) d.rig.glowMat.emissiveIntensity = 4.2;

            if (d.archetype === "BERSERKER") {
              d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, -2.25, 14, dt);
              d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, -2.25, 14, dt);
            } else if (d.archetype === "STALKER") {
              d.rig.body.position.y = -0.24;
              d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, -0.95, 16, dt);
              d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, -0.95, 16, dt);
              d.rig.leftArm.rotation.y = -0.55;
              d.rig.rightArm.rotation.y = 0.55;
            } else if (d.archetype === "SENTINEL") {
              d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, -2.35, 12, dt);
              d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, -0.4, 12, dt);
            } else {
              // DUELIST greatsword side windup
              d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, -1.45, 14, dt);
              d.rig.rightArm.rotation.y = THREE.MathUtils.damp(d.rig.rightArm.rotation.y, -0.85, 14, dt);
            }

            if (d.windupTimer <= 0) {
              // Execute unique close-combat strike!
              d.combatState = "STRIKE";
              soundEngine.playDemonStrike();

              if (d.archetype === "BERSERKER") {
                d.rig.leftArm.rotation.x = -0.35;
                d.rig.rightArm.rotation.x = -0.35;
                d.attackCooldown = 1.65;
                const step = 0.65;
                if (this._isWalkable(d.x + dirToPlayerX * step, d.z)) d.x += dirToPlayerX * step;
                if (this._isWalkable(d.x, d.z + dirToPlayerZ * step)) d.z += dirToPlayerZ * step;
                this._spawnBurst(d.x + dirToPlayerX * 1.1, 0.9, d.z + dirToPlayerZ * 1.1, 0xf97316, 12);
                if (Math.hypot(this.playerX - d.x, this.playerZ - d.z) < 2.85) {
                  this._applyPlayerDamage("Berserker Twin-Axe Cleave");
                }
              } else if (d.archetype === "STALKER") {
                d.rig.leftArm.rotation.x = -1.65;
                d.rig.rightArm.rotation.x = -1.65;
                d.rig.leftArm.rotation.y = 0.25;
                d.rig.rightArm.rotation.y = -0.25;
                d.attackCooldown = 1.25;
                d.strafeDir *= -1;
                const lunge = 1.35;
                if (this._isWalkable(d.x + dirToPlayerX * lunge, d.z)) d.x += dirToPlayerX * lunge;
                if (this._isWalkable(d.x, d.z + dirToPlayerZ * lunge)) d.z += dirToPlayerZ * lunge;
                this._spawnBurst(d.x + dirToPlayerX * 0.9, 1.1, d.z + dirToPlayerZ * 0.9, 0x34d399, 12);
                if (Math.hypot(this.playerX - d.x, this.playerZ - d.z) < 2.65 && !this._isDucking()) {
                  this._applyPlayerDamage("Stalker Venom Lunge");
                }
              } else if (d.archetype === "SENTINEL") {
                d.rig.rightArm.rotation.x = -0.25;
                d.attackCooldown = 1.85;
                d.isGuarding = true;
                this._spawnBurst(d.x + dirToPlayerX * 0.8, 0.35, d.z + dirToPlayerZ * 0.8, 0xfbbf24, 18);
                // Jumpable ground shockwave!
                if (Math.hypot(this.playerX - d.x, this.playerZ - d.z) < 3.1 && this.playerY < 0.72) {
                  this._applyPlayerDamage("Sentinel Mace Shockwave");
                }
              } else {
                // DUELIST Abyssal Greatsword Sweep
                d.rig.rightArm.rotation.x = -1.1;
                d.rig.rightArm.rotation.y = 0.85;
                d.attackCooldown = 1.35;
                const step = 0.75;
                if (this._isWalkable(d.x + dirToPlayerX * step, d.z)) d.x += dirToPlayerX * step;
                if (this._isWalkable(d.x, d.z + dirToPlayerZ * step)) d.z += dirToPlayerZ * step;
                this._spawnBurst(d.x + dirToPlayerX * 1.2, 1.2, d.z + dirToPlayerZ * 1.2, 0xff1e56, 14);
                if (Math.hypot(this.playerX - d.x, this.playerZ - d.z) < 2.95) {
                  this._applyPlayerDamage("Abyssal Greatsword Sweep");
                }
              }
              d.rig.root.position.set(d.x, 0, d.z);
            }
          } else {
            // Approach / Flank / Guard / Initiate Windup
            if (d.rig.glowMat) d.rig.glowMat.emissiveIntensity = 2.2;
            d.rig.leftArm.rotation.y = THREE.MathUtils.damp(d.rig.leftArm.rotation.y, 0, 10, dt);
            d.rig.rightArm.rotation.y = THREE.MathUtils.damp(d.rig.rightArm.rotation.y, 0, 10, dt);

            const strikeTriggerDist =
              d.archetype === "STALKER"
                ? 3.1
                : d.archetype === "DUELIST"
                  ? 2.95
                  : d.archetype === "SENTINEL"
                    ? 2.85
                    : 2.65;

            if (distToPlayer <= strikeTriggerDist && d.attackCooldown <= 0) {
              d.windupMax =
                d.archetype === "STALKER"
                  ? 0.42
                  : d.archetype === "DUELIST"
                    ? 0.48
                    : d.archetype === "SENTINEL"
                      ? 0.68
                      : 0.58;
              d.windupTimer = d.windupMax;
              d.combatState = "WINDUP";
              d.isGuarding = false;
            } else {
              // Archetype Movement & Guard Stances
              let moveX = 0;
              let moveZ = 0;
              if (d.archetype === "STALKER") {
                d.combatState = "FLANKING";
                if (distToPlayer > 3.4) {
                  moveX = dirToPlayerX * 3.85 * dt;
                  moveZ = dirToPlayerZ * 3.85 * dt;
                } else {
                  // Circle laterally around the Witcher!
                  const perpX = -dirToPlayerZ * d.strafeDir;
                  const perpZ = dirToPlayerX * d.strafeDir;
                  moveX = (perpX * 3.1 + dirToPlayerX * 0.9) * dt;
                  moveZ = (perpZ * 3.1 + dirToPlayerZ * 0.9) * dt;
                }
              } else if (d.archetype === "SENTINEL") {
                d.combatState = "GUARDING";
                d.isGuarding = true;
                if (distToPlayer > 2.25) {
                  moveX = dirToPlayerX * 2.25 * dt;
                  moveZ = dirToPlayerZ * 2.25 * dt;
                }
              } else if (d.archetype === "DUELIST") {
                d.combatState = "DUELING";
                if (distToPlayer > 2.35) {
                  moveX = dirToPlayerX * 3.3 * dt;
                  moveZ = dirToPlayerZ * 3.3 * dt;
                }
                // Duelist throws a warning sword wave if player retreats far away (> 7.8m)
                d.fireCooldown -= dt;
                if (distToPlayer > 7.8 && d.fireCooldown <= 0) {
                  d.fireCooldown = 2.6;
                  const projMesh = buildDemonProjectileMesh(true);
                  const projSpeed = 10.2;
                  projMesh.position.set(d.x, 1.35, d.z);
                  this.scene.add(projMesh);
                  this.demonProjectiles.push({
                    mesh: projMesh,
                    x: d.x,
                    y: 1.35,
                    z: d.z,
                    vx: dirToPlayerX * projSpeed,
                    vz: dirToPlayerZ * projSpeed,
                    life: 2.8,
                  });
                }
              } else {
                // BERSERKER charges head-on
                d.combatState = "CHARGING";
                if (distToPlayer > 2.1) {
                  moveX = dirToPlayerX * 3.15 * dt;
                  moveZ = dirToPlayerZ * 3.15 * dt;
                }
              }

              const moved = Math.abs(moveX) + Math.abs(moveZ) > 0.001;
              if (moved) {
                if (this._isWalkable(d.x + moveX, d.z)) d.x += moveX;
                else if (d.archetype === "STALKER") d.strafeDir *= -1;
                if (this._isWalkable(d.x, d.z + moveZ)) d.z += moveZ;
                else if (d.archetype === "STALKER") d.strafeDir *= -1;
                d.rig.root.position.set(d.x, 0, d.z);

                d.strideTime += dt * (d.archetype === "STALKER" ? 7.8 : 5.4);
                const legSwing = Math.sin(d.strideTime) * 0.48;
                if (d.rig.leftLeg) d.rig.leftLeg.rotation.x = legSwing;
                if (d.rig.rightLeg) d.rig.rightLeg.rotation.x = -legSwing;
                if (d.archetype === "SENTINEL" && d.isGuarding) {
                  d.rig.leftArm.rotation.x = -1.05;
                  d.rig.leftArm.rotation.y = 0.65;
                  d.rig.rightArm.rotation.x = -0.35 + legSwing * 0.35;
                } else {
                  d.rig.leftArm.rotation.x = -0.45 - legSwing * 0.55;
                  d.rig.rightArm.rotation.x = -0.45 + legSwing * 0.55;
                }
              } else if (d.archetype === "SENTINEL" && d.isGuarding) {
                d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, -1.05, 10, dt);
                d.rig.leftArm.rotation.y = THREE.MathUtils.damp(d.rig.leftArm.rotation.y, 0.65, 10, dt);
                d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, -0.4, 10, dt);
              }
            }
          }
        } else {
          d.combatState = "PATROL";
          d.windupTimer = 0;
          if (d.rig.glowMat) d.rig.glowMat.emissiveIntensity = 2.0;
          if (d.rig.leftLeg) d.rig.leftLeg.rotation.x = THREE.MathUtils.damp(d.rig.leftLeg.rotation.x, 0, 8, dt);
          if (d.rig.rightLeg) d.rig.rightLeg.rotation.x = THREE.MathUtils.damp(d.rig.rightLeg.rotation.x, 0, 8, dt);
          if (d.archetype === "SENTINEL") {
            d.isGuarding = true;
            d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, -0.95, 8, dt);
            d.rig.leftArm.rotation.y = THREE.MathUtils.damp(d.rig.leftArm.rotation.y, 0.55, 8, dt);
          } else {
            d.rig.leftArm.rotation.x = THREE.MathUtils.damp(d.rig.leftArm.rotation.x, 0, 8, dt);
          }
          d.rig.rightArm.rotation.x = THREE.MathUtils.damp(d.rig.rightArm.rotation.x, 0, 8, dt);
        }
      }
    }

    if (this.nearbyChest !== foundChest) {
      this.nearbyChest = foundChest;
      this._emitHud(true);
    }
  }

  _updateProjectiles(dt) {
    for (let i = this.playerSpells.length - 1; i >= 0; i--) {
      const sp = this.playerSpells[i];
      const prevX = sp.x;
      const prevZ = sp.z;
      sp.life -= dt;
      sp.x += sp.vx * dt;
      sp.z += sp.vz * dt;
      sp.mesh.position.set(sp.x, sp.y, sp.z);
      sp.mesh.rotation.z += dt * 8;

      if (
        this._isSegmentBlockedByWall(prevX, prevZ, sp.x, sp.z, 0.25) ||
        !this._isPointStrictlyWalkable(sp.x, sp.z)
      ) {
        this._spawnBurst(prevX, sp.y, prevZ, 0x38bdf8, 7);
        this.scene.remove(sp.mesh);
        this.playerSpells.splice(i, 1);
        continue;
      }

      let hit = false;
      for (const dist of this.districts) {
        for (const d of dist.demons) {
          if (d.dead) continue;
          if (Math.hypot(sp.x - d.x, sp.z - d.z) < 1.35) {
            hit = true;
            d.hp = Math.max(0, d.hp - sp.damage);
            d.hitFlash = 0.14;
            if (d.archetype === "SENTINEL" && d.isGuarding) {
              d.isGuarding = false;
              d.staggerTimer = 0.85;
              soundEngine.playSwordParry();
              this._showBanner("Sign Spell Broke Sentinel Guard!", "cyan", 1.4);
            }
            this._spawnBurst(sp.x, sp.y, sp.z, 0x38bdf8, 12);

            if (d.hp <= 0) {
              this._defeatDemon(d);
            }
            this._emitHud(true);
            break;
          }
        }
        if (hit) break;
      }

      if (hit || sp.life <= 0) {
        this.scene.remove(sp.mesh);
        this.playerSpells.splice(i, 1);
      }
    }

    for (let i = this.demonProjectiles.length - 1; i >= 0; i--) {
      const dp = this.demonProjectiles[i];
      const prevX = dp.x;
      const prevZ = dp.z;
      dp.life -= dt;
      dp.x += dp.vx * dt;
      dp.z += dp.vz * dt;
      dp.mesh.position.set(dp.x, dp.y, dp.z);
      dp.mesh.rotation.y += dt * 5;

      if (
        dp.life <= 0 ||
        this._isSegmentBlockedByWall(prevX, prevZ, dp.x, dp.z, 0.28) ||
        !this._isPointStrictlyWalkable(dp.x, dp.z)
      ) {
        if (dp.life > 0) {
          this._spawnBurst(prevX, dp.y, prevZ, 0xf97316, 6);
        }
        this.scene.remove(dp.mesh);
        this.demonProjectiles.splice(i, 1);
        continue;
      }

      const hitPlayer =
        Math.hypot(dp.x - this.playerX, dp.z - this.playerZ) < 0.85 &&
        this.playerY < 1.5 &&
        !this._isDucking();

      if (hitPlayer) {
        this._spawnBurst(dp.x, dp.y, dp.z, 0xf43f5e, 10);
        this._applyPlayerDamage("Demon Firebolt");
        this.scene.remove(dp.mesh);
        this.demonProjectiles.splice(i, 1);
      }
    }
  }

  _updateParticles(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vy -= 14 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.scale.setScalar(Math.max(0.01, p.life * 1.4));
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }
  }

  _updateFollowCamera(dt) {
    const backDist = 4.6;
    const camHeight = 2.95 + this.playerY * 0.45;
    let targetX = this.playerX + Math.sin(this.playerYaw) * backDist;
    let targetZ = this.playerZ + Math.cos(this.playerYaw) * backDist;

    if (!this._isPointNearAnyZone(targetX, targetZ)) {
      targetX = this.playerX + Math.sin(this.playerYaw) * 2.1;
      targetZ = this.playerZ + Math.cos(this.playerYaw) * 2.1;
    }

    if (this.shakeTimer > 0) {
      targetX += (Math.random() - 0.5) * 0.35;
      targetZ += (Math.random() - 0.5) * 0.35;
    }

    _desiredCamPos.set(targetX, camHeight, targetZ);
    this.camera.position.x = THREE.MathUtils.damp(this.camera.position.x, _desiredCamPos.x, 9, dt);
    this.camera.position.y = THREE.MathUtils.damp(this.camera.position.y, _desiredCamPos.y, 9, dt);
    this.camera.position.z = THREE.MathUtils.damp(this.camera.position.z, _desiredCamPos.z, 9, dt);

    const lookAhead = 7.5;
    _camTarget.set(
      this.playerX - Math.sin(this.playerYaw) * lookAhead,
      this.playerY + 1.45,
      this.playerZ - Math.cos(this.playerYaw) * lookAhead,
    );
    this.camera.lookAt(_camTarget);
  }

  _getNearestActiveDemon() {
    let best = null;
    let bestDist = 20;
    for (const dist of this.districts) {
      for (const d of dist.demons) {
        if (d.dead) continue;
        const distance = Math.hypot(this.playerX - d.x, this.playerZ - d.z);
        if (distance < bestDist && this._hasLineOfSight(d.x, d.z, this.playerX, this.playerZ)) {
          bestDist = distance;
          best = d;
        }
      }
    }
    return best;
  }

  _buildMiniMapSnapshot() {
    const zones = [];
    const chests = [];
    const demons = [];
    const waystones = [];
    const portals = [];

    let nearestWaystone = null;
    let nearestWaystoneDist = Infinity;
    let nearestChest = null;
    let nearestChestDist = Infinity;
    let openPortal = null;
    let openPortalDist = Infinity;

    const currentDist = this.districts.find((d) => d.index === this.currentDistrictIndex);

    for (const dist of this.districts) {
      for (const z of dist.walkZones) {
        if (!z.unlocked) continue;
        zones.push({
          minX: z.minX,
          maxX: z.maxX,
          minZ: z.minZ,
          maxZ: z.maxZ,
          kind: z.kind,
        });
      }
      for (const ws of dist.waystones) {
        if (!ws.collected) {
          waystones.push({ x: ws.x, z: ws.z });
          if (dist.index === this.currentDistrictIndex) {
            const d = Math.hypot(ws.x - this.playerX, ws.z - this.playerZ);
            if (d < nearestWaystoneDist) {
              nearestWaystoneDist = d;
              nearestWaystone = ws;
            }
          }
        }
      }
      for (const ch of dist.chests) {
        chests.push({ x: ch.x, z: ch.z, opened: ch.opened });
        if (!ch.opened && dist.index === this.currentDistrictIndex) {
          const d = Math.hypot(ch.x - this.playerX, ch.z - this.playerZ);
          if (d < nearestChestDist) {
            nearestChestDist = d;
            nearestChest = ch;
          }
        }
      }
      for (const dm of dist.demons) {
        if (!dm.dead) {
          demons.push({ x: dm.x, z: dm.z, isCursed: dm.isCursed });
        }
      }
      if (dist.portal) {
        portals.push({ x: dist.portal.x, z: dist.portal.z, open: dist.portal.open });
        if (dist.portal.open && dist.index === this.currentDistrictIndex) {
          const d = Math.hypot(dist.portal.x - this.playerX, dist.portal.z - this.playerZ);
          if (d < openPortalDist) {
            openPortalDist = d;
            openPortal = dist.portal;
          }
        }
      }
    }

    let compassAngle = this.playerYaw;
    let targetLabel = "Explore City";
    let targetDistance = 0;

    if (currentDist && currentDist.waystonesCollected < currentDist.waystonesRequired && nearestWaystone) {
      const worldAngle = Math.atan2(
        nearestWaystone.x - this.playerX,
        -(nearestWaystone.z - this.playerZ),
      );
      compassAngle = worldAngle + this.playerYaw;
      targetLabel = "Waystone";
      targetDistance = Math.round(nearestWaystoneDist);
    } else if (nearestChest) {
      const worldAngle = Math.atan2(
        nearestChest.x - this.playerX,
        -(nearestChest.z - this.playerZ),
      );
      compassAngle = worldAngle + this.playerYaw;
      targetLabel = "Shrine Chest";
      targetDistance = Math.round(nearestChestDist);
    } else if (openPortal) {
      const worldAngle = Math.atan2(
        openPortal.x - this.playerX,
        -(openPortal.z - this.playerZ),
      );
      compassAngle = worldAngle + this.playerYaw;
      targetLabel = "Open Portal";
      targetDistance = Math.round(openPortalDist);
    }

    return {
      playerX: this.playerX,
      playerZ: this.playerZ,
      playerYaw: this.playerYaw,
      zones,
      chests,
      demons,
      waystones,
      portals,
      compassAngle,
      targetLabel,
      targetDistance,
    };
  }

  _emitHud(force) {
    if (!this.onHudUpdate) return;
    if (!force && this.phase === "TITLE") return;

    const spellTier = this._getSpellTier();
    const nearestDemon = this._getNearestActiveDemon();
    const currentDist = this.districts.find((d) => d.index === this.currentDistrictIndex);
    const theme = currentDist?.theme || DISTRICT_THEMES[this.currentDistrictIndex % DISTRICT_THEMES.length];

    const waystonesCollected = currentDist?.waystonesCollected ?? 0;
    const waystonesRequired = currentDist?.waystonesRequired ?? 0;
    const chestSealed = waystonesCollected < waystonesRequired;
    const chestOpened = currentDist?.chests?.every((c) => c.opened) ?? false;

    let objectiveText = "Open the Shrine Chest";
    if (chestOpened) {
      objectiveText = "Step into the Open Portal Ahead";
    } else if (chestSealed) {
      objectiveText = `Find Waystone Relic (${waystonesCollected}/${waystonesRequired}) to Unseal Chest`;
    }

    this.onHudUpdate({
      phase: this.phase,
      hp: this.hp,
      maxHp: this.maxHp,
      hasShield: this.hasShield,
      weaponPower: this.weaponPower,
      spellTier,
      spellTierName: getSpellTierName(spellTier),
      comboMultiplier: this.comboMultiplier,
      crystals: this.crystals,
      demonsDefeated: this.demonsDefeated,
      districtsExplored: this.districtsExplored,
      districtName: theme.name,
      districtSubtitle: theme.subtitle,
      objectiveText,
      waystonesCollected,
      waystonesRequired,
      chestSealed,
      sprinting: this.input.sprintHold || this.input.sprintToggle,
      sprintToggled: this.input.sprintToggle,
      nearbyChest: Boolean(this.nearbyChest && !this.nearbyChest.opened),
      slashComboStep: this.slashComboStep,
      canRespawnCheckpoint: Boolean(this.activeCheckpoint),
      checkpointLabel: this.activeCheckpoint?.routeName || null,
      nearestDemon: nearestDemon
        ? {
            label: nearestDemon.label,
            archetype: nearestDemon.archetype,
            traitTag: nearestDemon.traitTag,
            combatState: nearestDemon.combatState,
            isGuarding: Boolean(nearestDemon.isGuarding),
            hp: nearestDemon.hp,
            maxHp: nearestDemon.maxHp,
            isCursed: nearestDemon.isCursed,
          }
        : null,
      activeQuiz: this.activeQuiz
        ? {
            step: this.activeQuiz.step,
            question: this.activeQuiz.question,
            timeRemaining: this.activeQuiz.timeRemaining,
            totalTime: this.activeQuiz.totalTime,
          }
        : null,
      miniMap: this._buildMiniMapSnapshot(),
      bannerMessage: this.bannerMessage,
      bannerTone: this.bannerTone,
      mistakes: [...this.mistakes],
    });
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);

    window.removeEventListener("resize", this._onResize);
    window.removeEventListener("keydown", this._onKeyDown);
    window.removeEventListener("keyup", this._onKeyUp);
    window.removeEventListener("pointermove", this._onWindowPointerMove);
    window.removeEventListener("pointerup", this._onWindowPointerUp);
    window.removeEventListener("pointercancel", this._onWindowPointerUp);
    window.removeEventListener("blur", this._onWindowBlur);

    const dom = this.renderer?.domElement;
    if (dom) {
      dom.removeEventListener("pointerdown", this._onCanvasPointerDown);
      dom.removeEventListener("contextmenu", this._onContextMenu);
      dom.removeEventListener("webglcontextlost", this._onContextLost);
    }

    this._clearAllDistricts();
    this.floorTex?.dispose();
    this.wallTex?.dispose();
    this.shadowTex?.dispose();
    this.envRenderTarget?.dispose();
    this.renderer?.dispose();
  }
}
