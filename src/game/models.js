import * as THREE from "three";
import { createSignpostTexture } from "./textures.js";

export function buildRunnerRig(shadowTexture) {
  const root = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(1.55, 1.55);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTexture,
    transparent: true,
    depthWrite: false,
    opacity: 0.68,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.y = 0.02;
  root.add(contactShadow);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xd9b59c,
    roughness: 0.62,
    metalness: 0.04,
  });
  const whiteHairMat = new THREE.MeshStandardMaterial({
    color: 0xe7edf6,
    roughness: 0.72,
    metalness: 0.08,
  });
  const gambesonMat = new THREE.MeshStandardMaterial({
    color: 0x222631,
    roughness: 0.78,
    metalness: 0.14,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x3b2618,
    roughness: 0.72,
    metalness: 0.12,
  });
  const darkArmorMat = new THREE.MeshStandardMaterial({
    color: 0x16181f,
    roughness: 0.56,
    metalness: 0.34,
  });
  const trouserMat = new THREE.MeshStandardMaterial({
    color: 0x1d232e,
    roughness: 0.84,
    metalness: 0.06,
  });
  const cloakMat = new THREE.MeshStandardMaterial({
    color: 0x2d181b,
    roughness: 0.85,
    metalness: 0.04,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4ef,
    roughness: 0.18,
    metalness: 0.92,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd49b35,
    roughness: 0.28,
    metalness: 0.84,
  });
  const blueGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 2.3,
    metalness: 0.2,
    roughness: 0.2,
  });

  const makeLeg = (xOffset) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xOffset, 0.88, 0);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.118, 0.32, 6, 10),
      trouserMat,
    );
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    legPivot.add(thigh);

    const kneeGuard = new THREE.Mesh(
      new THREE.BoxGeometry(0.19, 0.14, 0.19),
      darkArmorMat,
    );
    kneeGuard.position.set(0, -0.41, -0.03);
    legPivot.add(kneeGuard);

    const shin = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.095, 0.26, 6, 10),
      trouserMat,
    );
    shin.position.set(0, -0.56, 0.01);
    shin.castShadow = true;
    legPivot.add(shin);

    const bootShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.108, 0.112, 0.26, 10),
      leatherMat,
    );
    bootShaft.position.set(0, -0.71, 0.01);
    bootShaft.castShadow = true;
    legPivot.add(bootShaft);

    const bootFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.19, 0.11, 0.33),
      darkArmorMat,
    );
    bootFoot.position.set(0, -0.82, -0.05);
    bootFoot.castShadow = true;
    legPivot.add(bootFoot);

    return legPivot;
  };

  const leftLeg = makeLeg(-0.17);
  const rightLeg = makeLeg(0.17);
  bodyGroup.add(leftLeg, rightLeg);

  // Witcher Studded Leather Doublet & Shoulder Armor
  const torso = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.68, 0.31),
    gambesonMat,
  );
  torso.position.y = 1.26;
  torso.castShadow = true;
  bodyGroup.add(torso);

  const chestPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.38, 0.34),
    darkArmorMat,
  );
  chestPlate.position.set(0, 1.37, -0.01);
  chestPlate.castShadow = true;
  bodyGroup.add(chestPlate);

  // Silver studs down Witcher vest
  for (const sy of [1.14, 1.28, 1.42]) {
    for (const sx of [-0.14, 0.14]) {
      const stud = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 6, 6),
        silverMat,
      );
      stud.position.set(sx, sy, -0.185);
      bodyGroup.add(stud);
    }
  }

  // Layered shoulder pauldrons
  for (const side of [-1, 1]) {
    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 8),
      darkArmorMat,
    );
    pauldron.scale.set(1.1, 0.72, 1.05);
    pauldron.position.set(side * 0.34, 1.54, 0);
    pauldron.castShadow = true;
    bodyGroup.add(pauldron);

    const rim = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.04, 0.24),
      silverMat,
    );
    rim.position.set(side * 0.35, 1.51, 0);
    bodyGroup.add(rim);
  }

  // Twin Utility Belts + Silver Buckle + Potion Pouch
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.11, 0.35),
    leatherMat,
  );
  belt.position.y = 0.94;
  bodyGroup.add(belt);

  const buckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.11, 0.05),
    silverMat,
  );
  buckle.position.set(0, 0.94, -0.185);
  bodyGroup.add(buckle);

  const potionPouch = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.17, 0.14),
    leatherMat,
  );
  potionPouch.position.set(-0.3, 0.9, 0);
  bodyGroup.add(potionPouch);

  // Diagonal Witcher Baldric Strap & Glowing Wolf-Sign Medallion
  const strap = new THREE.Mesh(
    new THREE.BoxGeometry(0.085, 0.76, 0.36),
    leatherMat,
  );
  strap.position.set(0, 1.26, 0);
  strap.rotation.z = 0.54;
  bodyGroup.add(strap);

  const hartCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.095, 0),
    blueGlowMat,
  );
  hartCore.position.set(0, 1.36, -0.19);
  bodyGroup.add(hartCore);

  // Back-sheathed Steel Sword in Diagonal Scabbard (classic dual-sword Witcher look)
  const backScabbard = new THREE.Group();
  backScabbard.position.set(0.02, 1.28, 0.21);
  backScabbard.rotation.z = -0.58;

  const scabbardTube = new THREE.Mesh(
    new THREE.BoxGeometry(0.075, 1.18, 0.045),
    darkArmorMat,
  );
  scabbardTube.castShadow = true;
  backScabbard.add(scabbardTube);

  const scabbardHilt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.026, 0.24, 8),
    leatherMat,
  );
  scabbardHilt.position.y = 0.7;
  backScabbard.add(scabbardHilt);

  const scabbardGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.04, 0.05),
    silverMat,
  );
  scabbardGuard.position.y = 0.58;
  backScabbard.add(scabbardGuard);

  const scabbardPommel = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.042, 0),
    brassMat,
  );
  scabbardPommel.position.y = 0.83;
  backScabbard.add(scabbardPommel);
  bodyGroup.add(backScabbard);

  // Witcher Mantle Collar & Flowing Hunter Coat Tail
  const scarfCollar = new THREE.Mesh(
    new THREE.TorusGeometry(0.18, 0.065, 8, 18),
    cloakMat,
  );
  scarfCollar.rotation.x = Math.PI / 2;
  scarfCollar.position.set(0, 1.59, 0);
  bodyGroup.add(scarfCollar);

  const scarfTail = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.62, 0.045),
    cloakMat,
  );
  scarfTail.position.set(0, 1.18, 0.19);
  scarfTail.rotation.x = 0.22;
  bodyGroup.add(scarfTail);

  // Neck + Sculpted Witcher Head + Silver-White Mane + Amber Eyes
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.095, 0.16, 10),
    skinMat,
  );
  neck.position.y = 1.65;
  bodyGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.84, 0);
  bodyGroup.add(headGroup);

  const cranium = new THREE.Mesh(
    new THREE.SphereGeometry(0.185, 16, 14),
    skinMat,
  );
  cranium.scale.set(0.92, 1.08, 0.96);
  cranium.castShadow = true;
  headGroup.add(cranium);

  // White Witcher Hair Crown, Swept Back Mane & Front Locks
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.198, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.64),
    whiteHairMat,
  );
  hairCrown.scale.set(0.98, 1.04, 1.06);
  hairCrown.position.set(0, 0.025, 0.025);
  hairCrown.rotation.x = 0.22;
  headGroup.add(hairCrown);

  const hairBackMane = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.28, 0.12),
    whiteHairMat,
  );
  hairBackMane.position.set(0, -0.07, 0.15);
  hairBackMane.rotation.x = 0.16;
  headGroup.add(hairBackMane);

  const hairFringe = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.075, 0.1),
    whiteHairMat,
  );
  hairFringe.position.set(0, 0.135, -0.135);
  hairFringe.rotation.x = -0.22;
  hairFringe.rotation.z = -0.08;
  headGroup.add(hairFringe);

  const witcherEyeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 8, 8),
      skinMat,
    );
    ear.scale.set(0.55, 1.1, 0.85);
    ear.position.set(side * 0.17, -0.01, 0.01);
    headGroup.add(ear);

    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.024, 8, 8),
      witcherEyeMat,
    );
    eye.position.set(side * 0.064, 0.018, -0.166);
    headGroup.add(eye);
  }

  const nose = new THREE.Mesh(
    new THREE.ConeGeometry(0.028, 0.065, 5),
    skinMat,
  );
  nose.rotation.x = -Math.PI / 2;
  nose.position.set(0, -0.012, -0.188);
  headGroup.add(nose);

  // Articulated Witcher Arms: Left holds Sign Gauntlet, Right wields the Silver Sword!
  const makeArm = (xOffset, isLeftSignArm) => {
    const armPivot = new THREE.Group();
    armPivot.position.set(xOffset, 1.5, 0);

    const sleeve = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.084, 0.22, 6, 8),
      gambesonMat,
    );
    sleeve.position.y = -0.16;
    sleeve.castShadow = true;
    armPivot.add(sleeve);

    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.068, 0.21, 6, 8),
      leatherMat,
    );
    forearm.position.y = -0.39;
    forearm.castShadow = true;
    armPivot.add(forearm);

    const bracerStud = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.072, 0.14, 8),
      darkArmorMat,
    );
    bracerStud.position.y = -0.44;
    armPivot.add(bracerStud);

    const hand = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 10, 8),
      skinMat,
    );
    hand.position.y = -0.56;
    armPivot.add(hand);

    if (isLeftSignArm) {
      const wristRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.022, 8, 16),
        blueGlowMat,
      );
      wristRing.rotation.x = Math.PI / 2;
      wristRing.position.y = -0.49;
      armPivot.add(wristRing);
    }

    return armPivot;
  };

  const leftArm = makeArm(-0.37, true);
  const rightArm = makeArm(0.37, false);
  bodyGroup.add(leftArm, rightArm);

  // Drawn Witcher Silver Sword in Right Hand
  const swordPivot = new THREE.Group();
  swordPivot.position.set(0, -0.56, -0.03);
  swordPivot.rotation.x = -Math.PI * 0.42;

  const hiltGrip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.026, 0.22, 8),
    leatherMat,
  );
  hiltGrip.position.y = -0.02;
  swordPivot.add(hiltGrip);

  const swordPommel = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.044, 0),
    silverMat,
  );
  swordPommel.position.y = -0.15;
  swordPivot.add(swordPommel);

  const crossguard = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.042, 0.055),
    silverMat,
  );
  crossguard.position.y = 0.095;
  swordPivot.add(crossguard);

  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.065, 1.06, 0.022),
    silverMat,
  );
  blade.position.y = 0.64;
  blade.castShadow = true;
  swordPivot.add(blade);

  const bladeTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.034, 0.16, 4),
    silverMat,
  );
  bladeTip.position.y = 1.24;
  bladeTip.rotation.y = Math.PI / 4;
  swordPivot.add(bladeTip);

  const swordRuneStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.02, 0.78, 0.028),
    blueGlowMat,
  );
  swordRuneStrip.position.y = 0.56;
  swordPivot.add(swordRuneStrip);

  rightArm.add(swordPivot);

  // Sweeping Crescent Sword Slash Arc VFX
  const slashArcMat = new THREE.MeshBasicMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
  });
  const slashArc = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.85, 24, 1, -Math.PI * 0.48, Math.PI * 0.96),
    slashArcMat,
  );
  slashArc.position.set(0, 1.25, -0.35);
  slashArc.rotation.x = -Math.PI / 2;
  slashArc.visible = false;
  bodyGroup.add(slashArc);

  // Tier 1: Subtle G.One Blue Energy Gauntlet Orbiters
  const tier1Sparks = new THREE.Group();
  tier1Sparks.position.y = 1.25;
  for (let i = 0; i < 4; i++) {
    const shard = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.055, 0),
      blueGlowMat,
    );
    const angle = (i / 4) * Math.PI * 2;
    shard.position.set(Math.cos(angle) * 0.72, 0, Math.sin(angle) * 0.72);
    tier1Sparks.add(shard);
  }
  bodyGroup.add(tier1Sparks);

  // Tier 2: Twin Geometric Beams aura
  const tier2Arcs = new THREE.Group();
  tier2Arcs.position.y = 1.28;
  const arcMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
  });
  const arc1 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.028, 8, 28), arcMat);
  arc1.rotation.x = Math.PI / 3;
  const arc2 = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.028, 8, 28), arcMat);
  arc2.rotation.x = -Math.PI / 3;
  arc2.rotation.y = Math.PI / 4;
  tier2Arcs.add(arc1, arc2);
  tier2Arcs.visible = false;
  bodyGroup.add(tier2Arcs);

  // Tier 3: Hyper-Cube Plasma Blast matrix
  const tier3Matrix = new THREE.Group();
  tier3Matrix.position.y = 1.28;
  const matrixWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.1, 0),
    new THREE.MeshBasicMaterial({
      color: 0x7dd3fc,
      wireframe: true,
      transparent: true,
      opacity: 0.58,
    }),
  );
  tier3Matrix.add(matrixWire);
  tier3Matrix.visible = false;
  bodyGroup.add(tier3Matrix);

  const shieldShell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.22, 1),
    new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.52,
    }),
  );
  shieldShell.position.y = 1.2;
  shieldShell.visible = false;
  bodyGroup.add(shieldShell);

  return {
    root,
    bodyGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    swordPivot,
    slashArc,
    scarfTail,
    hartCore,
    tier1Sparks,
    tier2Arcs,
    tier3Matrix,
    shieldShell,
    contactShadow,
  };
}

export function buildTreasureChest() {
  const group = new THREE.Group();

  const oakMat = new THREE.MeshStandardMaterial({
    color: 0x5b371b,
    roughness: 0.78,
    metalness: 0.12,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.82,
    roughness: 0.35,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.9,
    roughness: 0.22,
    emissive: 0x78350f,
    emissiveIntensity: 0.45,
  });

  // Stone shrine plinth
  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.2, 1.45, 0.32, 8),
    new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.85, metalness: 0.1 }),
  );
  plinth.position.y = 0.16;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Oak chest body
  const chestBox = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.76, 1.0), oakMat);
  chestBox.position.y = 0.7;
  chestBox.castShadow = true;
  group.add(chestBox);

  // Iron bands wrapping the oak chest
  for (const bx of [-0.52, 0.52]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.82, 1.06), ironMat);
    band.position.set(bx, 0.7, 0);
    group.add(band);
  }

  // Brass-trimmed arched lid
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.28, 1.06), oakMat);
  lid.position.y = 1.22;
  lid.castShadow = true;
  lid.name = "chestLid";
  group.add(lid);

  const trim = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.08, 1.08), goldMat);
  trim.position.y = 1.08;
  group.add(trim);

  // Golden lock clasp
  const lock = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), goldMat);
  lock.position.set(0, 0.98, 0.54);
  group.add(lock);

  // Floating treasure beacon gem above unopened chest
  const holoGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 1.8,
      roughness: 0.18,
      metalness: 0.4,
    }),
  );
  holoGem.position.y = 1.95;
  holoGem.name = "holoGem";
  group.add(holoGem);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.55, 1.82, 28),
    new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.04;
  group.add(ring);

  return group;
}

export function buildOldWorldArchway() {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x7c6a54,
    roughness: 0.82,
    metalness: 0.1,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x4b3b2b,
    roughness: 0.78,
    metalness: 0.15,
  });
  const mossMat = new THREE.MeshStandardMaterial({
    color: 0x3f6239,
    roughness: 0.9,
  });

  for (const px of [-3.6, 3.6]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.9, 1.7), trimMat);
    base.position.set(px, 0.45, 0);
    base.castShadow = true;
    group.add(base);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5.2, 1.4), stoneMat);
    pillar.position.set(px, 3.0, 0);
    pillar.castShadow = true;
    group.add(pillar);

    const moss = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55, 0), mossMat);
    moss.position.set(px * 0.88, 1.3, 0.6);
    group.add(moss);
  }

  // Carved stone lintel & crest
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(9.2, 1.25, 1.65), stoneMat);
  lintel.position.set(0, 5.9, 0);
  lintel.castShadow = true;
  group.add(lintel);

  const keystone = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.55, 1.8), trimMat);
  keystone.position.set(0, 6.1, 0);
  group.add(keystone);

  return group;
}

export function buildSignpostMesh(topLabel, sideLabel) {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x4b321b,
    roughness: 0.85,
  });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 2.5, 7), woodMat);
  post.position.y = 1.25;
  post.castShadow = true;
  group.add(post);

  const makeBoard = (text, yPos, rotY) => {
    const tex = createSignpostTexture(text);
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 0.34, 0.08),
      [
        woodMat,
        woodMat,
        woodMat,
        woodMat,
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }),
      ],
    );
    board.position.y = yPos;
    board.rotation.y = rotY;
    group.add(board);
    return tex;
  };

  const tex1 = makeBoard(topLabel, 2.15, 0.18);
  const tex2 = makeBoard(sideLabel, 1.72, -0.35);

  group.userData.textures = [tex1, tex2];
  return group;
}

export function buildLanternMesh(isCursed) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.8,
    roughness: 0.4,
  });
  const glassMat = new THREE.MeshBasicMaterial({
    color: isCursed ? 0xff2a55 : 0xffbe42,
  });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 2.9, 6), ironMat);
  post.position.y = 1.45;
  group.add(post);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.09, 0.09), ironMat);
  arm.position.set(0.25, 2.82, 0);
  group.add(arm);

  const housing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.32), glassMat);
  housing.position.set(0.46, 2.56, 0);
  housing.name = "flame";
  group.add(housing);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 4), ironMat);
  cap.position.set(0.46, 2.84, 0);
  cap.rotation.y = Math.PI / 4;
  group.add(cap);

  return group;
}

export function buildCityBuilding(width, depth, height, wallMat) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), wallMat);
  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const roofMat = new THREE.MeshStandardMaterial({
    color: 0x5c2b1e,
    roughness: 0.85,
  });
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(width, depth) * 0.72, 1.8, 4),
    roofMat,
  );
  roof.position.y = height + 0.9;
  roof.rotation.y = Math.PI / 4;
  group.add(roof);

  return group;
}

export function buildDemonRig(shadowTexture, variantArg = "BERSERKER") {
  const variant =
    typeof variantArg === "boolean"
      ? variantArg
        ? "DUELIST"
        : "BERSERKER"
      : variantArg || "BERSERKER";

  const root = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(variant === "SENTINEL" ? 3.1 : 2.7, variant === "SENTINEL" ? 3.1 : 2.7);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadow = new THREE.Mesh(
    shadowGeo,
    new THREE.MeshBasicMaterial({
      map: shadowTexture,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    }),
  );
  shadow.position.y = 0.02;
  root.add(shadow);

  const body = new THREE.Group();
  root.add(body);

  const palette = {
    BERSERKER: {
      skin: 0x2b1116,
      armor: 0x6b2816,
      glow: 0xf97316,
      emissive: 0xea580c,
      scale: 1.04,
    },
    STALKER: {
      skin: 0x111f21,
      armor: 0x1c3a3a,
      glow: 0x34d399,
      emissive: 0x059669,
      scale: 0.92,
    },
    SENTINEL: {
      skin: 0x1e212b,
      armor: 0x7c5b24,
      glow: 0xfbbf24,
      emissive: 0xd97706,
      scale: 1.12,
    },
    DUELIST: {
      skin: 0x240917,
      armor: 0x4b1328,
      glow: 0xff1e56,
      emissive: 0xe11d48,
      scale: 1.08,
    },
  }[variant] || {
    skin: 0x2b1116,
    armor: 0x6b2816,
    glow: 0xf97316,
    emissive: 0xea580c,
    scale: 1.0,
  };

  body.scale.setScalar(palette.scale);

  const skinMat = new THREE.MeshStandardMaterial({
    color: palette.skin,
    metalness: 0.58,
    roughness: 0.38,
  });
  const armorMat = new THREE.MeshStandardMaterial({
    color: palette.armor,
    metalness: 0.78,
    roughness: 0.28,
  });
  const glowMat = new THREE.MeshStandardMaterial({
    color: palette.glow,
    emissive: palette.emissive,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.25,
  });
  const bladeMetalMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.88,
    roughness: 0.24,
  });
  const hornMat = new THREE.MeshStandardMaterial({
    color: 0x29201b,
    roughness: 0.45,
    metalness: 0.25,
  });

  // Grounded armored Demon legs
  const makeDemonLeg = (dir) => {
    const legPivot = new THREE.Group();
    legPivot.position.set(dir * 0.34, 1.05, 0);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(variant === "STALKER" ? 0.14 : 0.18, 0.36, 5, 8),
      skinMat,
    );
    thigh.position.y = -0.25;
    thigh.castShadow = true;
    legPivot.add(thigh);

    const greave = new THREE.Mesh(
      new THREE.BoxGeometry(variant === "STALKER" ? 0.22 : 0.28, 0.46, 0.3),
      armorMat,
    );
    greave.position.set(0, -0.68, 0.03);
    greave.castShadow = true;
    legPivot.add(greave);

    const clawFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.14, 0.44),
      skinMat,
    );
    clawFoot.position.set(0, -0.96, 0.08);
    legPivot.add(clawFoot);

    return legPivot;
  };
  const leftLeg = makeDemonLeg(-1);
  const rightLeg = makeDemonLeg(1);
  body.add(leftLeg, rightLeg);

  // Waist armor & sculpted torso customized per archetype
  const waist = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.38, 0.42, 8),
    armorMat,
  );
  waist.position.y = 1.18;
  body.add(waist);

  const chestWidth = variant === "STALKER" ? 0.58 : variant === "SENTINEL" ? 0.84 : 0.74;
  const chest = new THREE.Mesh(
    new THREE.CylinderGeometry(chestWidth, 0.44, 0.92, 8),
    skinMat,
  );
  chest.position.y = 1.82;
  chest.castShadow = true;
  body.add(chest);

  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.25, 0), glowMat);
  core.position.set(0, 1.88, 0.54);
  body.add(core);

  for (const dir of [-1, 1]) {
    const ribGlow = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.065, 0.12),
      glowMat,
    );
    ribGlow.position.set(dir * 0.26, 1.66, 0.46);
    ribGlow.rotation.z = dir * 0.25;
    body.add(ribGlow);

    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(variant === "STALKER" ? 0.25 : 0.34, 8, 8),
      armorMat,
    );
    pauldron.scale.set(1.15, 0.85, 1.0);
    pauldron.position.set(dir * (chestWidth + 0.08), 2.26, 0);
    pauldron.castShadow = true;
    body.add(pauldron);

    if (variant === "BERSERKER" || variant === "DUELIST") {
      const shoulderSpike = new THREE.Mesh(
        new THREE.ConeGeometry(0.14, 0.65, 5),
        glowMat,
      );
      shoulderSpike.position.set(dir * (chestWidth + 0.24), 2.55, -0.05);
      shoulderSpike.rotation.z = -dir * 0.62;
      body.add(shoulderSpike);
    }

    if (variant === "DUELIST") {
      const capePlate = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 1.5, 0.1),
        armorMat,
      );
      capePlate.position.set(dir * 0.36, 1.65, -0.42);
      capePlate.rotation.z = dir * 0.12;
      capePlate.rotation.x = 0.16;
      body.add(capePlate);
    } else if (variant === "STALKER") {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.95, 0.38),
        glowMat,
      );
      fin.position.set(dir * 0.26, 2.2, -0.44);
      fin.rotation.z = -dir * 0.32;
      fin.rotation.x = -0.3;
      body.add(fin);
    } else {
      const wingBlade = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 1.35, 0.45),
        skinMat,
      );
      wingBlade.position.set(dir * 0.64, 2.24, -0.44);
      wingBlade.rotation.z = -dir * 0.48;
      wingBlade.rotation.x = -0.22;
      body.add(wingBlade);
    }
  }

  // Fierce Head & Archetype-Specific Horns / War-Helm
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.54, 0.52), skinMat);
  head.position.y = 2.62;
  head.castShadow = true;
  body.add(head);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.46), armorMat);
  jaw.position.set(0, 2.34, 0.08);
  body.add(jaw);

  if (variant === "SENTINEL") {
    const helmCrest = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.24, 0.58), armorMat);
    helmCrest.position.set(0, 2.8, 0.02);
    body.add(helmCrest);
  }

  for (const dir of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.075, 0.1), glowMat);
    eye.position.set(dir * 0.13, 2.66, 0.26);
    eye.rotation.z = -dir * 0.22;
    body.add(eye);

    const fang = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 4), hornMat);
    fang.position.set(dir * 0.13, 2.44, 0.28);
    body.add(fang);

    if (variant === "STALKER") {
      const sweepHorn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.72, 5), glowMat);
      sweepHorn.position.set(dir * 0.22, 2.95, -0.26);
      sweepHorn.rotation.x = -1.05;
      sweepHorn.rotation.z = -dir * 0.28;
      body.add(sweepHorn);
    } else if (variant === "DUELIST") {
      const crownSpike = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.62, 5), glowMat);
      crownSpike.position.set(dir * 0.18, 3.06, 0.05);
      crownSpike.rotation.z = -dir * 0.22;
      body.add(crownSpike);
    } else {
      const hornBase = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.5, 6), hornMat);
      hornBase.position.set(dir * 0.24, 2.98, 0.02);
      hornBase.rotation.z = -dir * 0.52;
      hornBase.rotation.x = -0.2;
      body.add(hornBase);

      const hornTip = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.45, 6), glowMat);
      hornTip.position.set(dir * 0.44, 3.24, -0.1);
      hornTip.rotation.z = -dir * 0.18;
      hornTip.rotation.x = -0.45;
      body.add(hornTip);
    }
  }

  let shieldMesh = null;

  const makeDemonArm = (dir) => {
    const piv = new THREE.Group();
    piv.position.set(dir * (chestWidth + 0.18), 2.16, 0);

    const upper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.14, 0.42, 5, 8),
      skinMat,
    );
    upper.position.y = -0.26;
    upper.castShadow = true;
    piv.add(upper);

    const forearm = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.54, 0.26),
      armorMat,
    );
    forearm.position.set(0, -0.7, 0.08);
    forearm.castShadow = true;
    piv.add(forearm);

    // Attach archetype-specific close-combat weapons!
    if (variant === "BERSERKER") {
      // Twin Glowing Molten Battle-Axes
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 1.35, 8), hornMat);
      shaft.position.set(0, -0.95, 0.42);
      shaft.rotation.x = Math.PI * 0.45;
      piv.add(shaft);

      const axeHead = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.54, 0.42), bladeMetalMat);
      axeHead.position.set(0, -1.04, 0.92);
      piv.add(axeHead);

      const axeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.58, 0.12), glowMat);
      axeEdge.position.set(0, -1.04, 1.14);
      piv.add(axeEdge);
    } else if (variant === "STALKER") {
      // Twin Curved Venom Scythe Blades
      const scythe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 1.2), glowMat);
      scythe.position.set(0, -0.94, 0.58);
      scythe.rotation.x = 0.22;
      piv.add(scythe);

      const barb = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.42, 4), bladeMetalMat);
      barb.position.set(0, -1.05, 1.15);
      barb.rotation.x = Math.PI * 0.55;
      piv.add(barb);
    } else if (variant === "SENTINEL") {
      if (dir < 0) {
        // Massive Obsidian Tower Rune Shield on Left Arm
        const shieldGrp = new THREE.Group();
        shieldGrp.position.set(-0.2, -0.78, 0.36);

        const board = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.48, 0.96), skinMat);
        board.castShadow = true;
        shieldGrp.add(board);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.54, 1.02), armorMat);
        trim.scale.set(0.7, 1.0, 1.0);
        shieldGrp.add(trim);

        const runeBoss = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), glowMat);
        runeBoss.position.set(-0.08, 0, 0.1);
        shieldGrp.add(runeBoss);

        shieldGrp.rotation.y = Math.PI * 0.35;
        piv.add(shieldGrp);
        shieldMesh = shieldGrp;
      } else {
        // Heavy Molten Morningstar War-Mace on Right Arm
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.35, 8), hornMat);
        shaft.position.set(0, -0.94, 0.45);
        shaft.rotation.x = Math.PI * 0.46;
        piv.add(shaft);

        const maceHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), armorMat);
        maceHead.position.set(0, -1.0, 1.02);
        piv.add(maceHead);

        const spikeCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glowMat);
        spikeCore.position.set(0, -1.0, 1.02);
        piv.add(spikeCore);
      }
    } else {
      // DUELIST: Right hand wields Cursed Abyssal Greatsword; Left hand has armored claw
      if (dir > 0) {
        const hilt = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.38, 8), hornMat);
        hilt.position.set(0, -0.96, 0.2);
        hilt.rotation.x = Math.PI * 0.42;
        piv.add(hilt);

        const guard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.08, 0.1), armorMat);
        guard.position.set(0, -0.95, 0.38);
        piv.add(guard);

        const greatBlade = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 1.75), bladeMetalMat);
        greatBlade.position.set(0, -0.94, 1.25);
        piv.add(greatBlade);

        const runeEdge = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.09, 1.6), glowMat);
        runeEdge.position.set(0, -0.94, 1.22);
        piv.add(runeEdge);
      } else {
        const claw = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.5, 4), glowMat);
        claw.position.set(0, -1.06, 0.2);
        claw.rotation.x = Math.PI * 0.88;
        piv.add(claw);
      }
    }

    return piv;
  };

  const leftArm = makeDemonArm(-1);
  const rightArm = makeDemonArm(1);
  body.add(leftArm, rightArm);

  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(variant === "STALKER" ? 1.02 : 1.32, 0.045, 8, 32),
    glowMat,
  );
  haloRing.position.set(0, 2.08, -0.52);
  body.add(haloRing);

  return {
    root,
    body,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    haloRing,
    core,
    shieldMesh,
    glowMat,
    variant,
  };
}

export function buildPlayerSpellMesh(tier) {
  const group = new THREE.Group();
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x7dd3fc,
    emissive: 0x0ea5e9,
    emissiveIntensity: 3.2,
    roughness: 0.1,
    metalness: 0.2,
  });

  if (tier === 1) {
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.42), glowMat);
    group.add(cube);
  } else if (tier === 2) {
    for (const dx of [-0.26, 0.26]) {
      const prism = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.18, 0.72),
        glowMat,
      );
      prism.position.x = dx;
      group.add(prism);
    }
  } else {
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), glowMat);
    const outer = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.58, 0.58),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
      }),
    );
    group.add(inner, outer);
  }

  return group;
}

export function buildDemonProjectileMesh(isCursed) {
  return new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: isCursed ? 0xff1e56 : 0xf97316,
      emissive: isCursed ? 0xe11d48 : 0xea580c,
      emissiveIntensity: 2.6,
      roughness: 0.2,
    }),
  );
}

export function buildTrapMesh(kind, isCursed) {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x452d18,
    roughness: 0.8,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x3b3834,
    metalness: 0.2,
    roughness: 0.8,
  });
  const hazardMat = new THREE.MeshStandardMaterial({
    color: isCursed ? 0xf43f5e : 0xd97706,
    emissive: isCursed ? 0xe11d48 : 0xb45309,
    emissiveIntensity: 1.5,
    roughness: 0.3,
  });

  if (kind === "FLOOR_TRAP") {
    // Broken cobblestones + spike pit / low barricade to JUMP over
    const frame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.22, 1.25), stoneMat);
    frame.position.y = 0.11;
    group.add(frame);

    const glowPool = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.1, 0.85), hazardMat);
    glowPool.position.y = 0.22;
    group.add(glowPool);

    for (let sx = -1.7; sx <= 1.7; sx += 0.85) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.58, 4), stoneMat);
      spike.position.set(sx, 0.48, 0);
      group.add(spike);
    }
  } else {
    // HANGING_BLADE: low wooden timber beam & swinging iron blade to DUCK under
    for (const px of [-2.45, 2.45]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.36, 3.4, 0.42), woodMat);
      post.position.set(px, 1.7, 0);
      group.add(post);
    }
    const timberBeam = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.85, 0.55), woodMat);
    timberBeam.position.y = 2.25;
    group.add(timberBeam);

    const blade = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.3, 0.18), hazardMat);
    blade.position.y = 1.65;
    group.add(blade);
  }

  return group;
}

export function buildCollectibleMesh(kind) {
  const group = new THREE.Group();

  if (kind === "CRYSTAL") {
    // Gold Treasure Coin
    const coin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.1, 16),
      new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xca8a04,
        emissiveIntensity: 1.2,
        metalness: 0.85,
        roughness: 0.2,
      }),
    );
    coin.rotation.x = Math.PI / 2;
    coin.position.y = 0.95;
    group.add(coin);
  } else if (kind === "SHIELD") {
    const heart = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.28, 0),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 2.0,
        roughness: 0.15,
        metalness: 0.25,
      }),
    );
    heart.position.y = 1.05;
    const cage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.5, 0),
      new THREE.MeshBasicMaterial({
        color: 0x7dd3fc,
        wireframe: true,
      }),
    );
    cage.position.y = 1.05;
    group.add(heart, cage);
  } else {
    // HEALTH_ORB
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 12, 12),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 2.2,
        roughness: 0.15,
      }),
    );
    orb.position.y = 1.0;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.46, 0.045, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0x6ee7b7 }),
    );
    ring.position.y = 1.0;
    group.add(orb, ring);
  }

  return group;
}

export function buildCheckpointPadMesh() {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.62, 0.14, 16),
    new THREE.MeshStandardMaterial({
      color: 0x574c3e,
      roughness: 0.85,
      metalness: 0.15,
    }),
  );
  plinth.position.y = 0.07;
  plinth.receiveShadow = true;
  group.add(plinth);

  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xd97706,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.65,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.12, 1.38, 28), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.15;
  ring.name = "cpRing";
  group.add(ring);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xb45309,
    emissiveIntensity: 1.4,
    roughness: 0.25,
    metalness: 0.35,
  });
  const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), crystalMat);
  beacon.position.set(1.35, 1.25, 0);
  beacon.name = "cpBeacon";
  group.add(beacon);

  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.11, 0.95, 8),
    new THREE.MeshStandardMaterial({ color: 0x3b3228, roughness: 0.8 }),
  );
  post.position.set(1.35, 0.48, 0);
  group.add(post);

  return group;
}

export function buildPortalArchwayMesh() {
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x6b5c49,
    roughness: 0.8,
    metalness: 0.16,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xb4832c,
    roughness: 0.35,
    metalness: 0.72,
  });

  for (const px of [-2.35, 2.35]) {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.6, 1.2), trimMat);
    base.position.set(px, 0.3, 0);
    group.add(base);

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.8, 4.4, 0.95), stoneMat);
    pillar.position.set(px, 2.5, 0);
    pillar.castShadow = true;
    group.add(pillar);
  }

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.9, 1.1), stoneMat);
  lintel.position.set(0, 4.95, 0);
  lintel.castShadow = true;
  group.add(lintel);

  const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), trimMat);
  crest.position.set(0, 5.5, 0);
  group.add(crest);

  // Dormant vs Active Vortex Plane inside the arch
  const vortexMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
  });
  const vortex = new THREE.Mesh(new THREE.CircleGeometry(1.95, 32), vortexMat);
  vortex.position.set(0, 2.3, 0);
  vortex.name = "portalVortex";
  group.add(vortex);

  const outerRingMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    emissive: 0x1e293b,
    emissiveIntensity: 0.8,
    roughness: 0.25,
    metalness: 0.5,
  });
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.92, 0.11, 10, 36),
    outerRingMat,
  );
  outerRing.position.set(0, 2.3, 0);
  outerRing.name = "portalOuterRing";
  group.add(outerRing);

  const innerRingMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.35,
  });
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.06, 8, 28),
    innerRingMat,
  );
  innerRing.position.set(0, 2.3, 0.06);
  innerRing.name = "portalInnerRing";
  group.add(innerRing);

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.6,
    wireframe: true,
  });
  const portalCore = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), coreMat);
  portalCore.position.set(0, 2.3, 0);
  portalCore.name = "portalCore";
  portalCore.visible = false;
  group.add(portalCore);

  return group;
}

export function buildWaystoneRelicMesh() {
  const group = new THREE.Group();

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.85, 0.75, 6),
    new THREE.MeshStandardMaterial({
      color: 0x4b4238,
      roughness: 0.82,
      metalness: 0.18,
    }),
  );
  plinth.position.y = 0.38;
  plinth.castShadow = true;
  group.add(plinth);

  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x06b6d4,
      emissiveIntensity: 2.3,
      roughness: 0.15,
      metalness: 0.3,
    }),
  );
  crystal.position.y = 1.45;
  crystal.name = "waystoneCrystal";
  group.add(crystal);

  const cage = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.62, 0),
    new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    }),
  );
  cage.position.y = 1.45;
  cage.name = "waystoneCage";
  group.add(cage);

  return group;
}


