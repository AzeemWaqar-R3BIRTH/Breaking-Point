import * as THREE from 'three';

export interface LidShardPiece {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
}

export interface BreakableCrateRig {
  root: THREE.Group;
  crateGroup: THREE.Group;
  hammerPivot: THREE.Group;
  vortexDisc: THREE.Mesh;
  rings: THREE.Mesh[];
  interiorLight: THREE.PointLight;
  particles: THREE.Points;
  colliderMesh: THREE.Mesh;
  updateParticles: (riseIntensity: number, elapsedSec: number) => void;
  setSmashState: (
    shatterProgress: number,
    shardBurstProgress: number,
    hammerSwingRad: number,
    hammerExit: number,
    impactFlash: number
  ) => void;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const shade = 110 + ((y * 37) % 36);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createVortexCanvasTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const cx = 256;
  const cy = 256;
  const bg = ctx.createRadialGradient(cx, cy, 18, cx, cy, 256);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(0.24, '#ef4444');
  bg.addColorStop(0.58, '#991b1b');
  bg.addColorStop(1, '#09090b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Geometric fracture rays
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.lineWidth = i % 2 === 0 ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
    ctx.lineTo(cx + Math.cos(a + 0.14) * 238, cy + Math.sin(a + 0.14) * 238);
    ctx.stroke();
  }

  // Concentric calibration rings
  for (let r = 64; r <= 220; r += 38) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createFractureGlassTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#09090b';
  ctx.fillRect(0, 0, 512, 512);

  // Crisp crimson caution border
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.68)';
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, 476, 476);

  // Radial stress fracture lines radiating from center target
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.92)';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.lineWidth = i % 3 === 0 ? 3.5 : 1.8;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    const midX = 256 + Math.cos(a + 0.08) * 115;
    const midY = 256 + Math.sin(a + 0.08) * 115;
    ctx.lineTo(midX, midY);
    ctx.lineTo(256 + Math.cos(a - 0.04) * 246, 256 + Math.sin(a - 0.04) * 246);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(256, 256, 62, 0, Math.PI * 2);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.32)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEmberTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.45, 'rgba(239, 68, 68, 0.82)');
  grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildBreakableRageCrate(renderer: THREE.WebGLRenderer): BreakableCrateRig {
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const root = new THREE.Group();

  const bumpTex = createBrushedMetalTexture();
  bumpTex.repeat.set(2, 2);
  const fractureTex = createFractureGlassTexture(maxAniso);

  const forestSteelMat = new THREE.MeshStandardMaterial({
    color: 0x111115,
    roughness: 0.62,
    metalness: 0.42,
    bumpMap: bumpTex,
    bumpScale: 0.015,
  });

  const charcoalArmorMat = new THREE.MeshStandardMaterial({
    color: 0x1b1b20,
    roughness: 0.5,
    metalness: 0.55,
    bumpMap: bumpTex,
    bumpScale: 0.01,
  });

  const brushedBrassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc2626,
    roughness: 0.24,
    metalness: 0.78,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
  });

  const copperEmberMat = new THREE.MeshStandardMaterial({
    color: 0xf4f4f6,
    roughness: 0.32,
    metalness: 0.55,
  });

  const obsidianInteriorMat = new THREE.MeshStandardMaterial({
    color: 0x050507,
    roughness: 0.9,
    metalness: 0.12,
    side: THREE.DoubleSide,
  });

  const lidGlassPanelMat = new THREE.MeshPhysicalMaterial({
    map: fractureTex,
    color: 0xffffff,
    emissive: 0xdc2626,
    emissiveIntensity: 0.36,
    roughness: 0.16,
    metalness: 0.35,
    clearcoat: 0.8,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.96,
  });

  // 1. Studio Plinth + Feathered Contact Shadow
  const shadowMat = new THREE.MeshBasicMaterial({
    map: createContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.62,
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -0.34;
  root.add(shadowDisc);

  const plinth = new THREE.Mesh(
    new THREE.CylinderGeometry(2.3, 2.55, 0.28, 8),
    charcoalArmorMat
  );
  plinth.position.y = -0.18;
  plinth.receiveShadow = true;
  root.add(plinth);

  const plinthRing = new THREE.Mesh(
    new THREE.TorusGeometry(2.32, 0.045, 12, 8),
    brushedBrassMat
  );
  plinthRing.rotation.x = Math.PI / 2;
  plinthRing.rotation.z = Math.PI / 8;
  plinthRing.position.y = -0.04;
  root.add(plinthRing);

  // 2. Instanced Shatter Shards (36 shards: idle resting around crate + flying blast on impact)
  const shardCount = 36;
  const shardGeo = new THREE.OctahedronGeometry(0.115, 0);
  const shardMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.24,
    metalness: 0.64,
  });
  const shards = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
  const dummy = new THREE.Object3D();
  const shardColor = new THREE.Color();
  const palette = [0xef4444, 0xdc2626, 0xffffff, 0x27272a];

  interface ShardMotion {
    restPos: THREE.Vector3;
    restRot: THREE.Euler;
    restScale: THREE.Vector3;
    burstDir: THREE.Vector3;
    burstLift: number;
    spinSpeed: THREE.Vector3;
  }
  const shardMotions: ShardMotion[] = [];

  for (let i = 0; i < shardCount; i++) {
    const angle = (i / shardCount) * Math.PI * 2 + (i % 3) * 0.14;
    const rad = 1.65 + (i % 4) * 0.18;
    const restPos = new THREE.Vector3(Math.cos(angle) * rad, -0.02 + (i % 2) * 0.02, Math.sin(angle) * rad);
    const restRot = new THREE.Euler((i * 0.7) % Math.PI, (i * 1.1) % Math.PI, (i * 0.4) % Math.PI);
    const s = 0.72 + (i % 5) * 0.14;
    const restScale = new THREE.Vector3(s * 1.25, s * 0.55, s);

    shardMotions.push({
      restPos,
      restRot,
      restScale,
      burstDir: new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)),
      burstLift: 1.8 + (i % 5) * 0.45,
      spinSpeed: new THREE.Vector3(4 + (i % 3) * 2, 5 + (i % 4) * 2, 3 + (i % 2) * 3),
    });

    dummy.position.copy(restPos);
    dummy.rotation.copy(restRot);
    dummy.scale.copy(restScale);
    dummy.updateMatrix();
    shards.setMatrixAt(i, dummy.matrix);
    shardColor.setHex(palette[i % palette.length]);
    shards.setColorAt(i, shardColor);
  }
  shards.instanceMatrix.needsUpdate = true;
  if (shards.instanceColor) shards.instanceColor.needsUpdate = true;
  shards.computeBoundingSphere();
  root.add(shards);

  // 3. Main Crate Group (hollow 4-walled crate so camera plunges straight inside when top shatters!)
  const crateGroup = new THREE.Group();
  crateGroup.position.y = -0.04;
  root.add(crateGroup);

  const wallThickness = 0.14;
  const crateW = 2.04;
  const crateD = 1.66;
  const crateH = 1.05;

  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(crateW, 0.12, crateD),
    charcoalArmorMat
  );
  floorMesh.position.y = 0.06;
  floorMesh.castShadow = true;
  floorMesh.receiveShadow = true;
  crateGroup.add(floorMesh);

  const fbWallGeo = new THREE.BoxGeometry(crateW, crateH, wallThickness);
  const frontWall = new THREE.Mesh(fbWallGeo, forestSteelMat);
  frontWall.position.set(0, crateH / 2 + 0.06, crateD / 2 - wallThickness / 2);
  frontWall.castShadow = true;
  crateGroup.add(frontWall);

  const backWall = new THREE.Mesh(fbWallGeo, forestSteelMat);
  backWall.position.set(0, crateH / 2 + 0.06, -crateD / 2 + wallThickness / 2);
  backWall.castShadow = true;
  crateGroup.add(backWall);

  const lrWallGeo = new THREE.BoxGeometry(wallThickness, crateH, crateD - wallThickness * 2);
  const leftWall = new THREE.Mesh(lrWallGeo, forestSteelMat);
  leftWall.position.set(-crateW / 2 + wallThickness / 2, crateH / 2 + 0.06, 0);
  leftWall.castShadow = true;
  crateGroup.add(leftWall);

  const rightWall = new THREE.Mesh(lrWallGeo, forestSteelMat);
  rightWall.position.set(crateW / 2 - wallThickness / 2, crateH / 2 + 0.06, 0);
  rightWall.castShadow = true;
  crateGroup.add(rightWall);

  // Breakable interior glass side inlay strips on front wall
  const frontGlassStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.38, 0.03),
    brushedBrassMat
  );
  frontGlassStrip.position.set(0, 0.56, crateD / 2 + 0.01);
  crateGroup.add(frontGlassStrip);

  const frontPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 0.3, 0.05),
    charcoalArmorMat
  );
  frontPlate.position.set(0, 0.56, crateD / 2 + 0.02);
  crateGroup.add(frontPlate);

  // Obsidian Interior Liner
  const wellMesh = new THREE.Mesh(
    new THREE.BoxGeometry(crateW - 0.3, crateH - 0.08, crateD - 0.3),
    obsidianInteriorMat
  );
  wellMesh.position.set(0, crateH / 2 + 0.08, 0);
  crateGroup.add(wellMesh);

  // Brass Corner Armor Brackets
  const cornerGeo = new THREE.BoxGeometry(0.18, crateH + 0.06, 0.18);
  const cornerOffsets: Array<[number, number]> = [
    [-crateW / 2 + 0.05, -crateD / 2 + 0.05],
    [crateW / 2 - 0.05, -crateD / 2 + 0.05],
    [-crateW / 2 + 0.05, crateD / 2 - 0.05],
    [crateW / 2 - 0.05, crateD / 2 - 0.05],
  ];
  for (const [cx, cz] of cornerOffsets) {
    const bracket = new THREE.Mesh(cornerGeo, brushedBrassMat);
    bracket.position.set(cx, crateH / 2 + 0.06, cz);
    crateGroup.add(bracket);
  }

  // 4. Interior Luminous Target Core + Vortex Rings + PointLight + Particles
  const vortexMat = new THREE.MeshStandardMaterial({
    map: createVortexCanvasTexture(maxAniso),
    emissive: 0xdc2626,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.4,
  });
  const vortexDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.04, 36), vortexMat);
  vortexDisc.position.set(0, 0.24, 0);
  crateGroup.add(vortexDisc);

  const rings: THREE.Mesh[] = [];
  const ringRadii = [0.62, 0.5, 0.38, 0.26];
  const ringColors = [0xef4444, 0xdc2626, 0xffffff, 0x991b1b];
  ringRadii.forEach((rad, i) => {
    const ringMat = new THREE.MeshStandardMaterial({
      color: ringColors[i],
      emissive: ringColors[i],
      emissiveIntensity: 0.95,
      roughness: 0.2,
      metalness: 0.7,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.018, 12, 36), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.34 + i * 0.14, 0);
    crateGroup.add(ring);
    rings.push(ring);
  });

  const interiorLight = new THREE.PointLight(0xef4444, 0.5, 7.5, 1.5);
  interiorLight.position.set(0, 0.86, 0);
  crateGroup.add(interiorLight);

  const particleCount = 44;
  const pPositions = new Float32Array(particleCount * 3);
  const pSeeds = new Float32Array(particleCount);
  for (let i = 0; i < particleCount; i++) {
    const a = (i / particleCount) * Math.PI * 2;
    const r = 0.15 + ((i * 19) % 10) * 0.05;
    pPositions[i * 3] = Math.cos(a) * r;
    pPositions[i * 3 + 1] = 0.35 + (i % 7) * 0.18;
    pPositions[i * 3 + 2] = Math.sin(a) * r;
    pSeeds[i] = (i * 0.37) % 1;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  const pMat = new THREE.PointsMaterial({
    map: createEmberTexture(),
    size: 0.17,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(pGeo, pMat);
  crateGroup.add(particles);

  // 5. Shattering Top Seal Assembly (8 radial fracture wedges + center impact seal + side armor bars)
  const lidY = crateH + 0.09;
  const lidPieces: LidShardPiece[] = [];
  const halfW = crateW / 2 + 0.03;
  const halfD = crateD / 2 + 0.03;

  // Build 8 interlocking triangular/trapezoidal fracture plates covering the top crate opening
  const perimeterPoints: Array<[number, number]> = [
    [0, -halfD],
    [halfW, -halfD],
    [halfW, 0],
    [halfW, halfD],
    [0, halfD],
    [-halfW, halfD],
    [-halfW, 0],
    [-halfW, -halfD],
  ];

  for (let i = 0; i < 8; i++) {
    const [x1, z1] = perimeterPoints[i];
    const [x2, z2] = perimeterPoints[(i + 1) % 8];

    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(x1 * 0.98, -z1 * 0.98);
    shape.lineTo(x2 * 0.98, -z2 * 0.98);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.09,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 2,
    });
    const mat = i % 2 === 0 ? lidGlassPanelMat.clone() : charcoalArmorMat.clone();
    const wedge = new THREE.Mesh(geo, mat);
    wedge.rotation.x = -Math.PI / 2;
    const basePos = new THREE.Vector3(0, lidY, 0);
    wedge.position.copy(basePos);
    wedge.castShadow = true;
    crateGroup.add(wedge);

    const midX = (x1 + x2) * 0.5;
    const midZ = (z1 + z2) * 0.5;
    const outDir = new THREE.Vector3(midX, 0, midZ).normalize();
    const velocity = new THREE.Vector3(
      outDir.x * (3.1 + (i % 3) * 0.65),
      2.3 + (i % 4) * 0.55,
      outDir.z * (3.1 + (i % 2) * 0.65)
    );
    const spin = new THREE.Vector3(
      (i % 2 === 0 ? 1 : -1) * (3.2 + i * 0.35),
      (i % 3 === 0 ? -1 : 1) * 2.4,
      (i % 2 === 0 ? -1 : 1) * (2.8 + i * 0.3)
    );

    lidPieces.push({
      mesh: wedge,
      basePos,
      baseRot: wedge.rotation.clone(),
      velocity,
      spin,
    });
  }

  // Center Target Impact Seal Medallion (gets blasted upward & aside on sledgehammer hit)
  const targetDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.36, 0.12, 16),
    brushedBrassMat.clone()
  );
  const discBasePos = new THREE.Vector3(0, lidY + 0.08, 0);
  targetDisc.position.copy(discBasePos);
  targetDisc.castShadow = true;
  crateGroup.add(targetDisc);
  lidPieces.push({
    mesh: targetDisc,
    basePos: discBasePos,
    baseRot: targetDisc.rotation.clone(),
    velocity: new THREE.Vector3(1.6, 4.2, -2.4),
    spin: new THREE.Vector3(5.2, 3.8, -4.1),
  });

  // Top Target Inner Glowing Ring
  const targetSealCore = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.032, 10, 24),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xef4444,
      emissiveIntensity: 1.0,
      roughness: 0.2,
    })
  );
  targetSealCore.rotation.x = Math.PI / 2;
  const sealBasePos = new THREE.Vector3(0, lidY + 0.15, 0);
  targetSealCore.position.copy(sealBasePos);
  crateGroup.add(targetSealCore);
  lidPieces.push({
    mesh: targetSealCore,
    basePos: sealBasePos,
    baseRot: targetSealCore.rotation.clone(),
    velocity: new THREE.Vector3(-1.9, 4.6, -1.8),
    spin: new THREE.Vector3(-4.5, 2.2, 5.1),
  });

  // 6. Poised Forged Sledgehammer Rig (winds up and smashes onto center medallion!)
  const hammerPivot = new THREE.Group();
  // Pivot positioned at right-hand swing fulcrum so at swingRad = 0, hammer head rests squarely at center (0, lidY + 0.2, 0)
  const hammerPivotBase = new THREE.Vector3(1.38, lidY + 0.26, 0.15);
  hammerPivot.position.copy(hammerPivotBase);
  hammerPivot.rotation.z = -0.38;
  crateGroup.add(hammerPivot);

  const haft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.048, 1.38, 12),
    copperEmberMat
  );
  haft.rotation.z = Math.PI / 2;
  haft.position.set(-0.69, 0, 0);
  haft.castShadow = true;
  hammerPivot.add(haft);

  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.064, 0.064, 0.16, 12),
    charcoalArmorMat
  );
  collar.rotation.z = Math.PI / 2;
  collar.position.set(-1.18, 0, 0);
  hammerPivot.add(collar);

  const hammerHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.44, 0.34),
    brushedBrassMat
  );
  hammerHead.position.set(-1.38, -0.02, 0);
  hammerHead.castShadow = true;
  hammerPivot.add(hammerHead);

  // Invisible raycast proxy box for fast reliable pointer picking
  const colliderMesh = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 1.85, 2.2),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  colliderMesh.position.set(0, 0.78, 0);
  crateGroup.add(colliderMesh);

  const updateParticles = (riseIntensity: number, elapsedSec: number) => {
    pMat.opacity = riseIntensity * 0.92;
    const posAttr = pGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      const seed = pSeeds[i];
      const cycle = (elapsedSec * (0.48 + seed * 0.36) + seed) % 1;
      const a = (i / particleCount) * Math.PI * 2 + elapsedSec * 0.7;
      const r = 0.16 + Math.sin(cycle * Math.PI) * 0.42;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = 0.28 + cycle * (0.7 + riseIntensity * 1.65);
      arr[i * 3 + 2] = Math.sin(a) * r;
    }
    posAttr.needsUpdate = true;
  };

  const setSmashState = (
    shatterProgress: number,
    shardBurstProgress: number,
    hammerSwingRad: number,
    hammerExit: number,
    impactFlash: number
  ) => {
    // 1. Hammer swing & clear-away exit
    hammerPivot.rotation.z = -hammerSwingRad;
    hammerPivot.position.set(
      hammerPivotBase.x + hammerExit * 2.4,
      hammerPivotBase.y + hammerExit * 1.4,
      hammerPivotBase.z + hammerExit * 0.8
    );
    hammerPivot.visible = hammerExit < 0.96;

    // 2. Lid wedges & target medallion fly apart radially on shatter
    const t = Math.max(0, Math.min(1, shatterProgress));
    lidPieces.forEach((piece) => {
      if (t <= 0.001) {
        piece.mesh.position.copy(piece.basePos);
        piece.mesh.rotation.copy(piece.baseRot);
        piece.mesh.scale.setScalar(1);
        piece.mesh.visible = true;
        return;
      }
      const gravityDrop = 2.6 * t * t;
      piece.mesh.position.set(
        piece.basePos.x + piece.velocity.x * t,
        piece.basePos.y + piece.velocity.y * t - gravityDrop * 0.45,
        piece.basePos.z + piece.velocity.z * t
      );
      piece.mesh.rotation.set(
        piece.baseRot.x + piece.spin.x * t,
        piece.baseRot.y + piece.spin.y * t,
        piece.baseRot.z + piece.spin.z * t
      );
      const shrink = Math.max(0.05, 1 - Math.max(0, t - 0.55) * 1.9);
      piece.mesh.scale.setScalar(shrink);
      piece.mesh.visible = t < 0.96;
    });

    // 3. Instanced shards erupt upward & outward from top of crate upon hit
    const b = Math.max(0, Math.min(1, shardBurstProgress));
    for (let i = 0; i < shardCount; i++) {
      const m = shardMotions[i];
      if (b <= 0.001) {
        dummy.position.copy(m.restPos);
        dummy.rotation.copy(m.restRot);
        dummy.scale.copy(m.restScale);
      } else {
        const arcY = m.burstLift * Math.sin(b * Math.PI * 0.85) + 0.65;
        const radial = 0.6 + b * 2.8;
        dummy.position.set(
          m.burstDir.x * radial,
          Math.max(-0.02, lidY + arcY - b * b * 1.1),
          m.burstDir.z * radial
        );
        dummy.rotation.set(
          m.restRot.x + m.spinSpeed.x * b,
          m.restRot.y + m.spinSpeed.y * b,
          m.restRot.z + m.spinSpeed.z * b
        );
        const fadeScale = 1.15 * Math.max(0.15, 1 - Math.max(0, b - 0.6) * 1.8);
        dummy.scale.set(m.restScale.x * fadeScale, m.restScale.y * fadeScale, m.restScale.z * fadeScale);
      }
      dummy.updateMatrix();
      shards.setMatrixAt(i, dummy.matrix);
    }
    shards.instanceMatrix.needsUpdate = true;

    // 4. Boost core light with sudden impact flash spike
    interiorLight.intensity = 0.4 + shatterProgress * 4.8 + impactFlash * 7.5;
  };

  return {
    root,
    crateGroup,
    hammerPivot,
    vortexDisc,
    rings,
    interiorLight,
    particles,
    colliderMesh,
    updateParticles,
    setSmashState,
  };
}
