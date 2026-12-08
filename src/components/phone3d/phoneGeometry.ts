import * as THREE from 'three';
import { ChassisFinish } from './types';

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createRoundedFrameShape(
  outerW: number,
  outerH: number,
  outerR: number,
  wall: number
): THREE.Shape {
  const shape = createRoundedRectShape(outerW, outerH, outerR);
  const innerW = outerW - wall * 2;
  const innerH = outerH - wall * 2;
  const innerR = Math.max(0.06, outerR - wall);

  const hole = new THREE.Path();
  const x = -innerW / 2;
  const y = -innerH / 2;

  hole.moveTo(x + innerR, y);
  hole.lineTo(x + innerW - innerR, y);
  hole.quadraticCurveTo(x + innerW, y, x + innerW, y + innerR);
  hole.lineTo(x + innerW, y + innerH - innerR);
  hole.quadraticCurveTo(x + innerW, y + innerH, x + innerW - innerR, y + innerH);
  hole.lineTo(x + innerR, y + innerH);
  hole.quadraticCurveTo(x, y + innerH, x, y + innerH - innerR);
  hole.lineTo(x, y + innerR);
  hole.quadraticCurveTo(x, y, x + innerR, y);
  shape.holes.push(hole);
  return shape;
}

function createShieldShape(scale = 1): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0.56 * scale);
  s.lineTo(0.42 * scale, 0.38 * scale);
  s.quadraticCurveTo(0.45 * scale, -0.14 * scale, 0, -0.58 * scale);
  s.quadraticCurveTo(-0.45 * scale, -0.14 * scale, -0.42 * scale, 0.38 * scale);
  s.closePath();
  return s;
}

function createBrushedMetalTexture(size = 128): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 2) {
      const shade = 115 + Math.floor(Math.sin(y * 0.45) * 18 + (y % 5) * 4);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 4);
  return tex;
}

function createCircuitBoardTexture(scale = 1): THREE.CanvasTexture {
  const w = Math.max(256, Math.round(512 * scale));
  const h = Math.max(512, Math.round(1024 * scale));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.scale(w / 512, h / 1024);
    ctx.fillStyle = '#07131D';
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle silicon trace grid
    ctx.strokeStyle = 'rgba(83, 216, 255, 0.25)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 14; i++) {
      const x = 44 + i * 32;
      ctx.beginPath();
      ctx.moveTo(x, 70);
      ctx.lineTo(x, 340);
      ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), 420);
      ctx.lineTo(x + (i % 2 === 0 ? 18 : -18), 940);
      ctx.stroke();
    }

    // Battery & logic chip pads
    ctx.fillStyle = '#0E2438';
    ctx.strokeStyle = '#53D8FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(68, 120, 376, 240, 22);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#53D8FF';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('SAFENET A18 CORE', 120, 210);
    ctx.fillStyle = '#69E6B1';
    ctx.font = '600 18px monospace';
    ctx.fillText('SHIELD · 2FA · CONSENT', 124, 250);

    // Lower battery cell block
    ctx.fillStyle = '#0D1B2A';
    ctx.strokeStyle = '#8B7CFF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(68, 410, 376, 480, 28);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#8B7CFF';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('EMPATHY ENGINE', 148, 640);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftShadowTexture(size = 128): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (ctx) {
    const half = size / 2;
    const grad = ctx.createRadialGradient(half, half, 4, half, half, half - 2);
    grad.addColorStop(0, 'rgba(83, 216, 255, 0.26)');
    grad.addColorStop(0.4, 'rgba(8, 13, 27, 0.58)');
    grad.addColorStop(1, 'rgba(8, 13, 27, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export interface BuiltPhoneRig {
  root: THREE.Group;
  layers: {
    backLayer: THREE.Group;
    chassisLayer: THREE.Group;
    coreLayer: THREE.Group;
    screenLayer: THREE.Group;
    glassLayer: THREE.Group;
  };
  shieldAura: {
    ringOuter: THREE.Mesh;
    ringInner: THREE.Mesh;
    pulseWave: THREE.Mesh;
    coreCoil: THREE.Mesh;
    coreEmblem: THREE.Mesh;
    particles: THREE.Points;
    particleBaseAngles: Float32Array;
    particleBaseRadii: Float32Array;
    particleBaseY: Float32Array;
  };
  materials: {
    rimMat: THREE.MeshPhysicalMaterial;
    bodyMat: THREE.MeshStandardMaterial;
    backMat: THREE.MeshPhysicalMaterial;
    camIslandMat: THREE.MeshPhysicalMaterial;
    accentRingMat: THREE.MeshStandardMaterial;
    shieldGlowMat: THREE.MeshStandardMaterial;
    pulseWaveMat: THREE.MeshBasicMaterial;
    ringMat1: THREE.MeshBasicMaterial;
    ringMat2: THREE.MeshBasicMaterial;
    particleMat: THREE.PointsMaterial;
  };
  applyFinish: (finish: ChassisFinish) => void;
  dispose: () => void;
}

export interface PhoneBuildOptions {
  geoQuality?: 'high' | 'medium' | 'low';
  particleCount?: number;
  pcbTexScale?: number;
  enableShadows?: boolean;
}

export function buildPhoneModel(
  screenTexture: THREE.CanvasTexture,
  isSoftwareGl: boolean,
  initialFinish: ChassisFinish,
  options: PhoneBuildOptions = {}
): BuiltPhoneRig {
  const geoQuality = options.geoQuality ?? 'high';
  const isHighGeo = geoQuality === 'high';
  const curveSegs = isHighGeo ? 14 : 9;
  const bevelSegs = isHighGeo ? 2 : 1;
  const ringSegs = isHighGeo ? 56 : 34;
  const lensSegs = isHighGeo ? 18 : 12;
  const castShadows = (options.enableShadows ?? !isSoftwareGl) && !isSoftwareGl;
  const particleCount = Math.max(0, options.particleCount ?? (isHighGeo ? 44 : 20));
  const pcbTexScale = options.pcbTexScale ?? (isHighGeo ? 1 : 0.5);

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const root = new THREE.Group();
  const phoneW = 2.38;
  const phoneH = 4.86;
  const phoneR = 0.36;

  // Shared procedural textures (sized per performance tier)
  const brushedMap = track(createBrushedMetalTexture(isHighGeo ? 128 : 64));
  const pcbTex = track(createCircuitBoardTexture(pcbTexScale));
  const shadowTex = track(createSoftShadowTexture(isHighGeo ? 128 : 64));

  // Materials calibrated for PBR Studio Lighting
  const rimMat = track(
    new THREE.MeshPhysicalMaterial({
      color: initialFinish.rimColor,
      metalness: initialFinish.metalness,
      roughness: initialFinish.roughness,
      anisotropy: isHighGeo ? 0.65 : 0,
      anisotropyRotation: Math.PI / 2,
      bumpMap: brushedMap,
      bumpScale: 0.004,
      clearcoat: isHighGeo ? 0.3 : 0,
      clearcoatRoughness: 0.25,
    })
  );

  const bodyMat = track(
    new THREE.MeshStandardMaterial({
      color: initialFinish.bodyColor,
      metalness: 0.65,
      roughness: 0.42,
    })
  );

  const backMat = track(
    new THREE.MeshPhysicalMaterial({
      color: initialFinish.backGlassColor,
      metalness: 0.12,
      roughness: 0.62,
      clearcoat: isHighGeo ? 0.55 : 0,
      clearcoatRoughness: 0.28,
    })
  );

  const camIslandMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x16223c,
      metalness: 0.45,
      roughness: 0.28,
      clearcoat: isHighGeo ? 0.85 : 0,
      clearcoatRoughness: 0.12,
    })
  );

  const darkBarrelMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x050811,
      metalness: 0.82,
      roughness: 0.24,
    })
  );

  const sapphireLensMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0x0b1f3a,
      metalness: 0.15,
      roughness: 0.04,
      clearcoat: isHighGeo ? 1.0 : 0.4,
      clearcoatRoughness: 0.03,
      ior: 1.77,
    })
  );

  const accentRingMat = track(
    new THREE.MeshStandardMaterial({
      color: initialFinish.accentColor,
      emissive: initialFinish.accentColor,
      emissiveIntensity: 0.35,
      metalness: 0.85,
      roughness: 0.2,
    })
  );

  const antennaMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x0e1424,
      metalness: 0.05,
      roughness: 0.82,
    })
  );

  // ---------------------------------------------------------------------------
  // LAYER 1: Back Frosted Glass + Triple Camera Module + Rear Emblem
  // ---------------------------------------------------------------------------
  const backLayer = new THREE.Group();
  root.add(backLayer);

  const backShape = createRoundedRectShape(phoneW - 0.08, phoneH - 0.08, phoneR - 0.03);
  const backGeo = track(
    new THREE.ExtrudeGeometry(backShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: bevelSegs,
      curveSegments: curveSegs,
    })
  );
  const backPlate = new THREE.Mesh(backGeo, backMat);
  backPlate.position.z = -0.13;
  backPlate.castShadow = castShadows;
  backPlate.receiveShadow = castShadows;
  backLayer.add(backPlate);

  // Contoured Camera Plateau
  const islandShape = createRoundedRectShape(0.96, 1.02, 0.22);
  const islandGeo = track(
    new THREE.ExtrudeGeometry(islandShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: bevelSegs,
      curveSegments: Math.max(8, curveSegs - 2),
    })
  );
  const camIsland = new THREE.Mesh(islandGeo, camIslandMat);
  camIsland.position.set(-0.5, 1.65, -0.2);
  backLayer.add(camIsland);

  // Triple Optical Lens Assemblies
  const bezelGeo = track(new THREE.CylinderGeometry(0.18, 0.18, 0.06, lensSegs));
  const innerBarrelGeo = track(new THREE.CylinderGeometry(0.145, 0.145, 0.07, lensSegs));
  const lensGlassGeo = track(new THREE.SphereGeometry(0.125, lensSegs, 10, 0, Math.PI * 2, 0, Math.PI * 0.45));
  const innerRingGeo = track(new THREE.TorusGeometry(0.165, 0.014, 8, lensSegs));

  const lensCoords: [number, number][] = [
    [-0.72, 1.9],
    [-0.72, 1.4],
    [-0.28, 1.65],
  ];

  lensCoords.forEach(([lx, ly]) => {
    const lensGroup = new THREE.Group();
    lensGroup.position.set(lx, ly, -0.22);

    const bezel = new THREE.Mesh(bezelGeo, rimMat);
    bezel.rotation.x = Math.PI / 2;
    lensGroup.add(bezel);

    const barrel = new THREE.Mesh(innerBarrelGeo, darkBarrelMat);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.005;
    lensGroup.add(barrel);

    const sapphire = new THREE.Mesh(lensGlassGeo, sapphireLensMat);
    sapphire.rotation.x = -Math.PI / 2;
    sapphire.position.z = -0.015;
    lensGroup.add(sapphire);

    const microRing = new THREE.Mesh(innerRingGeo, accentRingMat);
    microRing.position.z = -0.036;
    lensGroup.add(microRing);

    backLayer.add(lensGroup);
  });

  // LED Flash & LiDAR Scanner Sensor
  const flashMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xfff3d6,
      emissive: 0xffd584,
      emissiveIntensity: 0.4,
      roughness: 0.2,
      metalness: 0.1,
    })
  );
  const flashGeo = track(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 12));
  const flashMesh = new THREE.Mesh(flashGeo, flashMat);
  flashMesh.rotation.x = Math.PI / 2;
  flashMesh.position.set(-0.28, 1.96, -0.21);
  backLayer.add(flashMesh);

  const lidarGeo = track(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 12));
  const lidarMesh = new THREE.Mesh(lidarGeo, darkBarrelMat);
  lidarMesh.rotation.x = Math.PI / 2;
  lidarMesh.position.set(-0.28, 1.34, -0.21);
  backLayer.add(lidarMesh);

  // Rear ClearClick metallic badge
  const rearBadgeGeo = track(new THREE.TorusGeometry(0.22, 0.022, 8, Math.max(16, lensSegs)));
  const rearBadge = new THREE.Mesh(rearBadgeGeo, accentRingMat);
  rearBadge.position.set(0, -0.1, -0.152);
  backLayer.add(rearBadge);

  // ---------------------------------------------------------------------------
  // LAYER 2: Hollow Machined Titanium Midframe + Buttons + USB-C & Speaker Slots
  // ---------------------------------------------------------------------------
  const chassisLayer = new THREE.Group();
  root.add(chassisLayer);

  const frameShape = createRoundedFrameShape(phoneW, phoneH, phoneR, 0.11);
  const frameGeo = track(
    new THREE.ExtrudeGeometry(frameShape, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.022,
      bevelSegments: bevelSegs,
      curveSegments: curveSegs,
    })
  );
  const titaniumFrame = new THREE.Mesh(frameGeo, rimMat);
  titaniumFrame.position.z = -0.1;
  titaniumFrame.castShadow = castShadows;
  titaniumFrame.receiveShadow = castShadows;
  chassisLayer.add(titaniumFrame);

  // Internal midframe spine plate
  const spineShape = createRoundedRectShape(phoneW - 0.16, phoneH - 0.16, phoneR - 0.06);
  const spineGeo = track(
    new THREE.ExtrudeGeometry(spineShape, {
      depth: 0.035,
      bevelEnabled: false,
      curveSegments: Math.max(8, curveSegs - 2),
    })
  );
  const spineMesh = new THREE.Mesh(spineGeo, bodyMat);
  spineMesh.position.z = -0.04;
  chassisLayer.add(spineMesh);

  // Antenna Seam Bands
  const bandGeo = track(new THREE.BoxGeometry(0.06, 0.025, 0.252));
  const bandPositions: [number, number][] = [
    [-phoneW / 2 - 0.002, 1.85],
    [phoneW / 2 + 0.002, 1.85],
    [-phoneW / 2 - 0.002, -1.85],
    [phoneW / 2 + 0.002, -1.85],
  ];
  bandPositions.forEach(([bx, by]) => {
    const band = new THREE.Mesh(bandGeo, antennaMat);
    band.position.set(bx, by, 0);
    chassisLayer.add(band);
  });

  // Side Hardware Buttons (Power, Vol Up, Vol Down, Action Toggle)
  const pwrGeo = track(new THREE.BoxGeometry(0.045, 0.56, 0.075));
  const pwrBtn = new THREE.Mesh(pwrGeo, rimMat);
  pwrBtn.position.set(phoneW / 2 + 0.025, 0.65, 0);
  chassisLayer.add(pwrBtn);

  const volGeo = track(new THREE.BoxGeometry(0.045, 0.38, 0.075));
  const volUp = new THREE.Mesh(volGeo, rimMat);
  volUp.position.set(-phoneW / 2 - 0.025, 0.95, 0);
  chassisLayer.add(volUp);

  const volDn = new THREE.Mesh(volGeo, rimMat);
  volDn.position.set(-phoneW / 2 - 0.025, 0.42, 0);
  chassisLayer.add(volDn);

  const actionGeo = track(new THREE.BoxGeometry(0.048, 0.2, 0.07));
  const actionBtn = new THREE.Mesh(actionGeo, accentRingMat);
  actionBtn.position.set(-phoneW / 2 - 0.026, 1.48, 0);
  chassisLayer.add(actionBtn);

  // Bottom USB-C Collar + Dual Speaker Grille Slots
  const usbcCollarGeo = track(new THREE.BoxGeometry(0.42, 0.03, 0.09));
  const usbcCollar = new THREE.Mesh(usbcCollarGeo, darkBarrelMat);
  usbcCollar.position.set(0, -phoneH / 2 - 0.015, 0);
  chassisLayer.add(usbcCollar);

  const speakerHoleGeo = track(new THREE.BoxGeometry(0.045, 0.025, 0.045));
  [-0.68, -0.58, -0.48, 0.48, 0.58, 0.68].forEach((sx) => {
    const hole = new THREE.Mesh(speakerHoleGeo, darkBarrelMat);
    hole.position.set(sx, -phoneH / 2 - 0.012, 0);
    chassisLayer.add(hole);
  });

  // ---------------------------------------------------------------------------
  // LAYER 3: Internal ClearClick Shield Core (PCB + Inductive Coil + Sculpted Shield)
  // ---------------------------------------------------------------------------
  const coreLayer = new THREE.Group();
  root.add(coreLayer);

  const pcbShape = createRoundedRectShape(phoneW - 0.28, phoneH - 0.28, phoneR - 0.1);
  const pcbGeo = track(
    new THREE.ExtrudeGeometry(pcbShape, {
      depth: 0.025,
      bevelEnabled: false,
      curveSegments: Math.max(8, curveSegs - 2),
    })
  );
  const pcbMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pcbTex,
      emissiveMap: pcbTex,
      emissive: new THREE.Color(0x53d8ff),
      emissiveIntensity: 0.45,
      metalness: 0.35,
      roughness: 0.5,
    })
  );
  const pcbPlate = new THREE.Mesh(pcbGeo, pcbMat);
  pcbPlate.position.z = 0.015;
  coreLayer.add(pcbPlate);

  // Inductive SafeNet Defence Coil
  const coreCoilGeo = track(new THREE.TorusGeometry(0.56, 0.035, 10, Math.max(24, ringSegs - 12)));
  const shieldGlowMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x53d8ff,
      emissive: 0x53d8ff,
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.18,
    })
  );
  const coreCoil = new THREE.Mesh(coreCoilGeo, shieldGlowMat);
  coreCoil.position.set(0, -0.22, 0.06);
  coreLayer.add(coreCoil);

  // Sculpted 3D ClearClick Shield Crest inside the Core
  const shieldGeo = track(
    new THREE.ExtrudeGeometry(createShieldShape(0.68), {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: bevelSegs,
      curveSegments: Math.max(8, curveSegs - 2),
    })
  );
  const coreEmblem = new THREE.Mesh(shieldGeo, shieldGlowMat);
  coreEmblem.position.set(0, -0.22, 0.045);
  coreLayer.add(coreEmblem);

  // ---------------------------------------------------------------------------
  // LAYER 4: Active OLED Display Matrix
  // ---------------------------------------------------------------------------
  const screenLayer = new THREE.Group();
  root.add(screenLayer);

  const bezelPlateShape = createRoundedRectShape(phoneW - 0.14, phoneH - 0.14, phoneR - 0.05);
  const bezelPlateGeo = track(
    new THREE.ExtrudeGeometry(bezelPlateShape, {
      depth: 0.018,
      bevelEnabled: false,
      curveSegments: curveSegs,
    })
  );
  const bezelPlate = new THREE.Mesh(bezelPlateGeo, darkBarrelMat);
  bezelPlate.position.z = 0.085;
  screenLayer.add(bezelPlate);

  // OLED active area rounded-rect mapped UV plane
  const scrW = phoneW - 0.24;
  const scrH = phoneH - 0.26;
  const screenGeo = track(new THREE.PlaneGeometry(scrW, scrH));
  const screenMat = track(
    new THREE.MeshBasicMaterial({
      map: screenTexture,
      toneMapped: false,
    })
  );
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.112;
  screenLayer.add(screenMesh);

  // Preserved lightweight layer group (removed hidden transmission mesh to eliminate wasted shader/geometry cost)
  const glassLayer = new THREE.Group();
  glassLayer.visible = false;
  root.add(glassLayer);

  // ---------------------------------------------------------------------------
  // SafeNet Holographic Rings + Energy Pulse + Ambient Orbital Particles
  // ---------------------------------------------------------------------------
  const ringMat1 = track(
    new THREE.MeshBasicMaterial({
      color: 0x53d8ff,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })
  );
  const ringGeo1 = track(new THREE.TorusGeometry(2.65, 0.012, 8, ringSegs));
  const ringOuter = new THREE.Mesh(ringGeo1, ringMat1);
  ringOuter.rotation.x = Math.PI * 0.38;
  ringOuter.rotation.y = Math.PI * 0.14;
  root.add(ringOuter);

  const ringMat2 = track(
    new THREE.MeshBasicMaterial({
      color: 0x8b7cff,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
  );
  const ringGeo2 = track(new THREE.TorusGeometry(2.2, 0.01, 8, Math.max(28, ringSegs - 8)));
  const ringInner = new THREE.Mesh(ringGeo2, ringMat2);
  ringInner.rotation.x = -Math.PI * 0.32;
  ringInner.rotation.y = -Math.PI * 0.22;
  root.add(ringInner);

  const pulseWaveMat = track(
    new THREE.MeshBasicMaterial({
      color: 0x69e6b1,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const pulseWaveGeo = track(new THREE.RingGeometry(1.4, 1.56, Math.max(24, ringSegs - 12)));
  const pulseWave = new THREE.Mesh(pulseWaveGeo, pulseWaveMat);
  pulseWave.rotation.x = Math.PI / 2;
  root.add(pulseWave);

  // Orbiting cyber particles (count scaled by performance tier)
  const particleGeo = track(new THREE.BufferGeometry());
  const pPos = new Float32Array(particleCount * 3);
  const pCol = new Float32Array(particleCount * 3);
  const baseAngles = new Float32Array(particleCount);
  const baseRadii = new Float32Array(particleCount);
  const baseY = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const angle = (i / Math.max(1, particleCount)) * Math.PI * 2 + (i % 3) * 0.25;
    const radius = 2.1 + (i % 7) * 0.28;
    const y = ((i % 9) - 4) * 0.56;
    baseAngles[i] = angle;
    baseRadii[i] = radius;
    baseY[i] = y;

    pPos[i * 3] = Math.cos(angle) * radius;
    pPos[i * 3 + 1] = y;
    pPos[i * 3 + 2] = Math.sin(angle) * radius;

    pCol[i * 3] = 0.33;
    pCol[i * 3 + 1] = 0.85;
    pCol[i * 3 + 2] = 1.0;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

  const particleMat = track(
    new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    })
  );
  const particles = new THREE.Points(particleGeo, particleMat);
  particles.visible = particleCount > 0;
  root.add(particles);

  // Grounded Studio Contact Shadow Disc
  const shadowGeo = track(new THREE.CircleGeometry(2.3, isHighGeo ? 32 : 20));
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
  );
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.position.set(0, -2.85, 0);
  shadowDisc.rotation.x = -Math.PI / 2;
  root.add(shadowDisc);

  const applyFinish = (finish: ChassisFinish) => {
    rimMat.color.setHex(finish.rimColor);
    rimMat.metalness = finish.metalness;
    rimMat.roughness = finish.roughness;
    bodyMat.color.setHex(finish.bodyColor);
    backMat.color.setHex(finish.backGlassColor);
    accentRingMat.color.setHex(finish.accentColor);
    accentRingMat.emissive.setHex(finish.accentColor);
  };

  return {
    root,
    layers: {
      backLayer,
      chassisLayer,
      coreLayer,
      screenLayer,
      glassLayer,
    },
    shieldAura: {
      ringOuter,
      ringInner,
      pulseWave,
      coreCoil,
      coreEmblem,
      particles,
      particleBaseAngles: baseAngles,
      particleBaseRadii: baseRadii,
      particleBaseY: baseY,
    },
    materials: {
      rimMat,
      bodyMat,
      backMat,
      camIslandMat,
      accentRingMat,
      shieldGlowMat,
      pulseWaveMat,
      ringMat1,
      ringMat2,
      particleMat,
    },
    applyFinish,
    dispose: () => {
      disposables.forEach((d) => d.dispose());
    },
  };
}
