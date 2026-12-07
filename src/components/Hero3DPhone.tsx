import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import {
  ChevronDown,
  ChevronUp,
  Flame,
  Gamepad2,
  Lock,
  MessageSquare,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { playSound } from '../utils/audio';
import {
  CHASSIS_FINISHES,
  DEFAULT_SHOWCASE_CAMERA,
  PHONE_SCENARIOS,
  getFinishById,
  getStageVisualProfile,
} from './phone3d/scenarios';
import { drawPhoneScreen } from './phone3d/screenRenderer';
import { buildPhoneModel, BuiltPhoneRig } from './phone3d/phoneGeometry';
import { FinishId, StoryStage } from './phone3d/types';

interface Hero3DPhoneProps {
  onTransformCallback?: () => void;
}

// Module-scoped scratch helpers to guarantee zero GC allocations in the render loop
const _camTargetPos = new THREE.Vector3();
const _camTargetLook = new THREE.Vector3();
const _camOffset = new THREE.Vector3();
const _curSpherical = new THREE.Spherical();
const _tgtSpherical = new THREE.Spherical();
const _moodColorTarget = new THREE.Color();
const _ringColorTarget = new THREE.Color();

export const Hero3DPhone: React.FC<Hero3DPhoneProps> = ({ onTransformCallback }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [storyStage, setStoryStage] = useState<StoryStage>('hurtful');
  const [finishId, setFinishId] = useState<FinishId>('obsidian');
  const [autoRotate, setAutoRotate] = useState(true);
  const [drawerExpanded, setDrawerExpanded] = useState(true);
  const [hudVisible, setHudVisible] = useState(true);

  // Mutable refs synchronized for the zero-teardown Three.js render loop
  const activeScenarioRef = useRef(activeScenarioIdx);
  activeScenarioRef.current = activeScenarioIdx;

  const storyStageRef = useRef<StoryStage>(storyStage);
  storyStageRef.current = storyStage;

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const finishIdRef = useRef<FinishId>(finishId);
  finishIdRef.current = finishId;

  const cameraGoalRef = useRef<{
    active: boolean;
    pos: [number, number, number];
    look: [number, number, number];
  }>({
    active: false,
    pos: DEFAULT_SHOWCASE_CAMERA.position,
    look: DEFAULT_SHOWCASE_CAMERA.target,
  });

  const pulseBurstRef = useRef(0);
  const screenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenTextureRef = useRef<THREE.CanvasTexture | null>(null);
  const phoneRigRef = useRef<BuiltPhoneRig | null>(null);

  const refreshScreen = (scenarioIdx: number, stage: StoryStage, phase = 0) => {
    const canvas = screenCanvasRef.current;
    if (!canvas) return;
    drawPhoneScreen(canvas, scenarioIdx, stage, phase);
    if (screenTextureRef.current) {
      screenTextureRef.current.needsUpdate = true;
    }
  };

  const handleTransform = () => {
    playSound('transform');
    setStoryStage('transforming');
    pulseBurstRef.current = 1.0;
    refreshScreen(activeScenarioRef.current, 'transforming', 0.2);

    window.setTimeout(() => {
      setStoryStage('supportive');
      pulseBurstRef.current = 1.0;
      refreshScreen(activeScenarioRef.current, 'supportive', 1.0);
      playSound('actionReport');
      if (onTransformCallback) {
        onTransformCallback();
      }
    }, 480);
  };

  const handleEscalate = () => {
    playSound('notification');
    setStoryStage('escalated');
    pulseBurstRef.current = 0.85;
    refreshScreen(activeScenarioRef.current, 'escalated', 0);
  };

  const handleResetStory = () => {
    playSound('uiSecondary');
    setStoryStage('hurtful');
    refreshScreen(activeScenarioRef.current, 'hurtful', 0);
  };

  const handleSwitchScenario = (idx: number) => {
    playSound('simScenario');
    setActiveScenarioIdx(idx);
    setStoryStage('hurtful');
    refreshScreen(idx, 'hurtful', 0);
  };

  const handleFinishChange = (id: FinishId) => {
    playSound('uiToggle');
    setFinishId(id);
    const finish = getFinishById(id);
    phoneRigRef.current?.applyFinish(finish);
  };

  const handleResetView = () => {
    playSound('uiSecondary');
    setAutoRotate(true);
    cameraGoalRef.current = {
      active: true,
      pos: DEFAULT_SHOWCASE_CAMERA.position,
      look: DEFAULT_SHOWCASE_CAMERA.target,
    };
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Software WebGL probe (per threejs/SKILL.md)
    let isSoftwareGl = false;
    try {
      const probeCanvas = document.createElement('canvas');
      const gl2 = probeCanvas.getContext('webgl2');
      if (!gl2) {
        const gl1 = probeCanvas.getContext('webgl') || probeCanvas.getContext('experimental-webgl');
        if (!gl1) {
          setWebglSupported(false);
          return;
        }
        isSoftwareGl = true;
      } else {
        const ext = gl2.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? gl2.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl2.getParameter(gl2.RENDERER);
        const gpuStr = String(param);
        isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuStr);
        gl2.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(...DEFAULT_SHOWCASE_CAMERA.position);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // WebGL context loss safety listeners
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Procedural Studio RoomEnvironment PMREM (mandatory on all devices for true metallic reflections)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // High-resolution 2D CanvasTexture for OLED Screen
    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 768;
    screenCanvas.height = 1536;
    screenCanvasRef.current = screenCanvas;

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    screenTextureRef.current = screenTexture;
    drawPhoneScreen(screenCanvas, activeScenarioRef.current, storyStageRef.current, 0);

    // Warm/Cool 3-Point Studio Lighting Rig
    const hemiLight = new THREE.HemisphereLight(0xa5d8ff, 0x0b1120, 0.95);
    scene.add(hemiLight);

    const warmKeyLight = new THREE.DirectionalLight(0xfff1dc, 2.3);
    warmKeyLight.position.set(4.5, 6.2, 5.5);
    if (!isSoftwareGl) {
      warmKeyLight.castShadow = true;
      warmKeyLight.shadow.mapSize.set(1024, 1024);
      warmKeyLight.shadow.camera.left = -4;
      warmKeyLight.shadow.camera.right = 4;
      warmKeyLight.shadow.camera.top = 4;
      warmKeyLight.shadow.camera.bottom = -4;
      warmKeyLight.shadow.bias = -0.0005;
      warmKeyLight.shadow.normalBias = 0.02;
    }
    scene.add(warmKeyLight);

    const cyanRimLight = new THREE.DirectionalLight(0x53d8ff, 1.9);
    cyanRimLight.position.set(-5.2, 2.4, -4.5);
    scene.add(cyanRimLight);

    const violetRimLight = new THREE.DirectionalLight(0x8b7cff, 1.6);
    violetRimLight.position.set(4.2, -3.2, -5.0);
    scene.add(violetRimLight);

    const stageMoodLight = new THREE.PointLight(0xff7777, 1.5, 12);
    stageMoodLight.position.set(0, 1.6, 3.8);
    scene.add(stageMoodLight);

    let rectSoftbox: THREE.RectAreaLight | null = null;
    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      rectSoftbox = new THREE.RectAreaLight(0xdbeafe, 2.4, 5, 2.6);
      rectSoftbox.position.set(-2.5, 3.8, 4.2);
      rectSoftbox.lookAt(0, 0, 0);
      scene.add(rectSoftbox);
    }

    // Build Composite Multi-Layer Smartphone Model
    const phoneRig = buildPhoneModel(
      screenTexture,
      isSoftwareGl,
      getFinishById(finishIdRef.current)
    );
    phoneRigRef.current = phoneRig;
    scene.add(phoneRig.root);

    // OrbitControls for full 360 inspection
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.052;
    controls.rotateSpeed = 0.78;
    controls.zoomSpeed = 0.85;
    controls.enablePan = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 13.0;
    controls.target.set(...DEFAULT_SHOWCASE_CAMERA.target);
    controls.update();

    const onControlsStart = () => {
      cameraGoalRef.current.active = false;
      setAutoRotate(false);
    };
    controls.addEventListener('start', onControlsStart);

    // Pre-warm shaders once on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    renderer.domElement.style.cursor = 'grab';

    // Resize Observer
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Loop State
    let frameId = 0;
    let isDisposed = false;
    let pulseScale = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (isDisposed) return;

      const now = performance.now();
      const delta = Math.min(0.14, Math.max(0.001, (now - lastTime) / 1000));
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      // 1. Floating idle levitation + subtle auto showcase sway
      phoneRig.root.position.y = Math.sin(elapsed * 1.45) * 0.08;
      if (autoRotateRef.current && !cameraGoalRef.current.active) {
        phoneRig.root.rotation.y = THREE.MathUtils.damp(
          phoneRig.root.rotation.y,
          Math.sin(elapsed * 0.55) * 0.28,
          3.5,
          delta
        );
      } else {
        phoneRig.root.rotation.y = THREE.MathUtils.damp(phoneRig.root.rotation.y, 0, 7, delta);
      }

      // 2. Smooth Spherical Camera Preset Glide (orbits cleanly around phone without clipping)
      if (cameraGoalRef.current.active) {
        _camTargetPos.set(...cameraGoalRef.current.pos);
        _camTargetLook.set(...cameraGoalRef.current.look);

        const camDamp = 6.2;
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _camTargetLook.x, camDamp, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _camTargetLook.y, camDamp, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _camTargetLook.z, camDamp, delta);

        _camOffset.copy(camera.position).sub(controls.target);
        _curSpherical.setFromVector3(_camOffset);

        _camOffset.copy(_camTargetPos).sub(_camTargetLook);
        _tgtSpherical.setFromVector3(_camOffset);

        let dTheta = _tgtSpherical.theta - _curSpherical.theta;
        while (dTheta > Math.PI) dTheta -= Math.PI * 2;
        while (dTheta < -Math.PI) dTheta += Math.PI * 2;

        _curSpherical.radius = THREE.MathUtils.damp(_curSpherical.radius, _tgtSpherical.radius, camDamp, delta);
        _curSpherical.phi = THREE.MathUtils.damp(_curSpherical.phi, _tgtSpherical.phi, camDamp, delta);
        _curSpherical.theta += dTheta * (1 - Math.exp(-camDamp * delta));

        _camOffset.setFromSpherical(_curSpherical);
        camera.position.copy(controls.target).add(_camOffset);

        if (camera.position.distanceTo(_camTargetPos) < 0.015 && Math.abs(dTheta) < 0.008) {
          camera.position.copy(_camTargetPos);
          controls.target.copy(_camTargetLook);
          cameraGoalRef.current.active = false;
        }
      }
      controls.update();

      // 4. Story Stage Lighting, Shield Rings & Energy Wave Shockwave
      const stage = storyStageRef.current;
      const profile = getStageVisualProfile(stage);
      _moodColorTarget.setHex(profile.lightHex);
      stageMoodLight.color.lerp(_moodColorTarget, 1 - Math.exp(-5 * delta));
      stageMoodLight.intensity = THREE.MathUtils.damp(
        stageMoodLight.intensity,
        profile.ringIntensity,
        5,
        delta
      );

      _ringColorTarget.setHex(profile.lightHex);
      phoneRig.materials.ringMat1.color.lerp(_ringColorTarget, 1 - Math.exp(-5 * delta));
      phoneRig.materials.ringMat2.color.lerp(_ringColorTarget, 1 - Math.exp(-5 * delta));
      phoneRig.materials.shieldGlowMat.emissive.lerp(_ringColorTarget, 1 - Math.exp(-5 * delta));
      phoneRig.materials.shieldGlowMat.color.lerp(_ringColorTarget, 1 - Math.exp(-5 * delta));

      const ringSpeed = stage === 'supportive' ? 0.55 : stage === 'escalated' ? 1.35 : 0.35;
      phoneRig.shieldAura.ringOuter.rotation.z += delta * ringSpeed;
      phoneRig.shieldAura.ringInner.rotation.z -= delta * ringSpeed * 1.25;
      phoneRig.shieldAura.coreCoil.rotation.z += delta * (stage === 'supportive' ? 1.1 : 0.3);

      // Update transforming scan beam on screen canvas if transforming
      if (stage === 'transforming') {
        drawPhoneScreen(screenCanvas, activeScenarioRef.current, 'transforming', elapsed);
        screenTexture.needsUpdate = true;
      }

      // Holographic shockwave pulse burst
      if (pulseBurstRef.current > 0.01) {
        pulseScale = THREE.MathUtils.damp(pulseScale, 2.7, 4.5, delta);
        pulseBurstRef.current = THREE.MathUtils.damp(pulseBurstRef.current, 0, 3.2, delta);
        phoneRig.shieldAura.pulseWave.scale.setScalar(1 + pulseScale);
        phoneRig.materials.pulseWaveMat.opacity = pulseBurstRef.current * 0.72;
        phoneRig.materials.pulseWaveMat.color.copy(_ringColorTarget);
      } else {
        pulseScale = 0;
        phoneRig.materials.pulseWaveMat.opacity = 0;
      }

      // 5. Dynamic Orbital Particles (zero allocations)
      const posAttr = phoneRig.shieldAura.particles.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const colAttr = phoneRig.shieldAura.particles.geometry.getAttribute(
        'color'
      ) as THREE.BufferAttribute;
      const angles = phoneRig.shieldAura.particleBaseAngles;
      const radii = phoneRig.shieldAura.particleBaseRadii;
      const ys = phoneRig.shieldAura.particleBaseY;
      const orbitRate = stage === 'escalated' ? 0.72 : stage === 'supportive' ? 0.28 : 0.16;
      const pCount = angles.length;

      const colorStep = 1 - Math.exp(-6 * delta);
      for (let i = 0; i < pCount; i++) {
        const a = angles[i] + elapsed * orbitRate * (i % 2 === 0 ? 1 : -0.75);
        const r = radii[i] + Math.sin(elapsed * 1.4 + i) * (stage === 'escalated' ? 0.25 : 0.08);
        posAttr.setXYZ(
          i,
          Math.cos(a) * r,
          ys[i] + Math.sin(elapsed * 1.1 + i * 0.5) * 0.14,
          Math.sin(a) * r
        );
        colAttr.setXYZ(
          i,
          THREE.MathUtils.lerp(colAttr.getX(i), _ringColorTarget.r, colorStep),
          THREE.MathUtils.lerp(colAttr.getY(i), _ringColorTarget.g, colorStep),
          THREE.MathUtils.lerp(colAttr.getZ(i), _ringColorTarget.b, colorStep)
        );
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);

      window.removeEventListener('resize', onResize);
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      controls.dispose();
      phoneRig.dispose();
      screenTexture.dispose();
      envRT.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  const activeScenario = PHONE_SCENARIOS[activeScenarioIdx] ?? PHONE_SCENARIOS[0];
  const stageProfile = getStageVisualProfile(storyStage);
  const activeFinish = getFinishById(finishId);

  return (
    <div
      className="relative w-full flex flex-col items-center select-none"
      data-testid="hero-3d-showcase"
      data-scenario={activeScenario.id}
      data-stage={storyStage}
      data-finish={finishId}
    >
      {/* 3D WebGL Viewport Container */}
      <div className="relative w-full h-[500px] sm:h-[560px] rounded-3xl border border-[#1E2C4A]/75 bg-gradient-to-b from-[#090F20]/85 via-[#070B17]/90 to-[#0B1224]/85 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.8)] overflow-hidden">
        {/* Dedicated Empty WebGL Canvas Mount */}
        <div
          ref={mountRef}
          data-testid="hero-3d-canvas-mount"
          className="w-full h-full"
          aria-label="Interactive 3D smartphone digital respect simulator. Drag to orbit 360 degrees or scroll to zoom."
        />

        {/* WebGL Fallback or Context Lost Guard */}
        {(!webglSupported || contextLost) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090F1E] p-8 text-center z-20">
            <div className="w-16 h-16 rounded-2xl bg-[#53D8FF]/15 flex items-center justify-center mb-4 text-[#53D8FF]">
              <Shield className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              {contextLost ? 'Restoring 3D Graphics Context' : 'Think Before You Type'}
            </h3>
            <p className="text-sm text-[#A7B3C9] max-w-sm">
              Explore the interactive scenarios and digital safety checklist using the controls below.
            </p>
          </div>
        )}

        {/* Top Minimal HUD Row (No backdrop-filter over WebGL, no pulsating dots) */}
        {hudVisible && (
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none z-10">
            <div className="max-w-[235px] sm:max-w-[260px] bg-[#090F1E]/95 border border-[#1E2C4A]/85 rounded-xl px-3 py-2 shadow-xl">
              <div className="flex items-center gap-2 text-[11px] font-semibold mb-0.5">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: stageProfile.accentHex }}
                />
                <span style={{ color: stageProfile.accentHex }}>{stageProfile.statusText}</span>
                <span aria-hidden="true" className="text-[#A7B3C9]">·</span>
                <span className="text-[#A7B3C9] font-mono">3D CAD</span>
              </div>
              <p className="text-[11px] text-[#E2E8F0] leading-snug">{stageProfile.summaryText}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('uiToggle');
                setHudVisible(false);
              }}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#090F1E]/95 hover:bg-[#111B33] border border-[#1E2C4A]/85 text-[11px] font-medium text-[#A7B3C9] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Hide 3D viewport overlays"
            >
              <span>Zen View</span>
            </button>
          </div>
        )}

        {!hudVisible && (
          <button
            type="button"
            onClick={() => {
              playSound('uiToggle');
              setHudVisible(true);
            }}
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090F1E]/95 hover:bg-[#111B33] border border-[#1E2C4A]/85 text-[11px] font-semibold text-[#53D8FF] cursor-pointer z-10 whitespace-nowrap"
            aria-label="Show 3D viewport overlays"
          >
            <span>Show HUD</span>
          </button>
        )}

        {/* Bottom Primary Action Strip (No backdrop-blur over WebGL) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#090F1E]/96 border border-[#1E2C4A]/90 rounded-full p-1.5 shadow-2xl z-10 max-w-[96%] overflow-x-auto">
          {storyStage !== 'supportive' ? (
            <button
              type="button"
              onClick={handleTransform}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-[#53D8FF] to-[#69E6B1] hover:opacity-95 text-[#060B18] font-bold text-xs rounded-full transition-opacity cursor-pointer whitespace-nowrap"
              aria-label="Activate Ally Shield and transform into kindness"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Ally Shield</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleResetStory}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#69E6B1]/20 hover:bg-[#69E6B1]/30 text-[#69E6B1] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Replay scenario from incoming message"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          )}

          {storyStage === 'hurtful' && (
            <button
              type="button"
              onClick={handleEscalate}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF7757]/15 hover:bg-[#FF7757]/25 border border-[#FF7757]/40 text-[#FFB057] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Simulate what happens if you retaliate"
            >
              <Flame className="w-3.5 h-3.5" />
              <span>Retaliate?</span>
            </button>
          )}

          {storyStage === 'escalated' && (
            <button
              type="button"
              onClick={handleResetStory}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#111B33] hover:bg-[#1A2642] text-[#CBD5E1] font-semibold text-xs rounded-full transition-colors cursor-pointer whitespace-nowrap"
              aria-label="Reset escalated thread"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          <div className="h-4 w-px bg-[#1E2C4A] shrink-0" />

          <button
            type="button"
            onClick={handleResetView}
            className="p-1.5 rounded-full text-[#A7B3C9] hover:text-white hover:bg-[#111B33] transition-colors cursor-pointer shrink-0"
            title="Reset 3D camera"
            aria-label="Reset 3D camera"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('uiToggle');
              setDrawerExpanded((prev) => !prev);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium text-[#A7B3C9] hover:text-white hover:bg-[#111B33] transition-colors cursor-pointer shrink-0"
            aria-expanded={drawerExpanded}
            aria-label={drawerExpanded ? 'Collapse 3D studio dock' : 'Expand 3D studio dock'}
          >
            {drawerExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Unified Studio Dock Below Viewport (Zero Viewport Occlusion) */}
      {drawerExpanded && (
        <div
          className="w-full mt-3 rounded-2xl bg-[#0B1224]/95 border border-[#1E2C4A]/85 p-3.5 space-y-3 shadow-xl shadow-black/50"
          data-testid="hero-3d-studio-dock"
        >
          {/* Row 1: Scenarios */}
          <div className="grid grid-cols-3 gap-2">
            {PHONE_SCENARIOS.map((sc, idx) => {
              const isActive = activeScenarioIdx === idx;
              return (
                <button
                  type="button"
                  key={sc.id}
                  onClick={() => handleSwitchScenario(idx)}
                  aria-pressed={isActive}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#141F35] border-[#53D8FF] text-white shadow-sm'
                      : 'bg-[#090F1E] border-[#1E2C4A] text-[#A7B3C9] hover:text-white hover:border-[#53D8FF]/40'
                  }`}
                >
                  {sc.icon === 'chat' && <MessageSquare className="w-3.5 h-3.5 text-[#53D8FF]" />}
                  {sc.icon === 'gaming' && <Gamepad2 className="w-3.5 h-3.5 text-[#8B7CFF]" />}
                  {sc.icon === 'leak' && <Lock className="w-3.5 h-3.5 text-[#FF7777]" />}
                  <span className="truncate">{sc.label}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: Chassis Material Finishes */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1E2C4A]/70">
            <div className="flex items-center gap-2 text-[11px]">
              <span className="font-semibold text-[#A7B3C9]">Chassis Finish:</span>
              <span className="font-mono text-white">{activeFinish.label}</span>
            </div>

            <div className="flex items-center gap-2">
              {CHASSIS_FINISHES.map((fin) => {
                const isFin = finishId === fin.id;
                return (
                  <button
                    type="button"
                    key={fin.id}
                    onClick={() => handleFinishChange(fin.id)}
                    aria-label={`Select ${fin.label} titanium finish`}
                    aria-pressed={isFin}
                    title={fin.label}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-transform cursor-pointer ${
                      isFin ? 'border-white scale-110' : 'border-[#1E2C4A] hover:scale-105'
                    }`}
                    style={{ backgroundColor: fin.swatchHex }}
                  >
                    {isFin && <Sparkles className="w-2.5 h-2.5 text-white" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
