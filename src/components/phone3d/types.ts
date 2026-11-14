export type StoryStage = 'hurtful' | 'escalated' | 'transforming' | 'supportive';

export type ScenarioId = 'group-chat' | 'gaming-lobby' | 'leak-doxx';

export type FinishId = 'obsidian' | 'cyber-cyan' | 'violet-dusk';

export type CameraPresetId = 'showcase' | 'front' | 'rear-optics' | 'profile' | 'exploded';

export type HotspotId = 'display' | 'shield-core' | 'camera-array';

export interface MessageContent {
  sender: string;
  handle: string;
  sub: string;
  lines: string[];
  replyLine?: string;
  actionTag: string;
  impactScore: number;
  statusLabel: string;
}

export interface ScenarioData {
  id: ScenarioId;
  label: string;
  icon: 'chat' | 'gaming' | 'leak';
  contextTag: string;
  hurtful: MessageContent;
  escalated: MessageContent;
  supportive: MessageContent;
}

export interface ChassisFinish {
  id: FinishId;
  label: string;
  swatchHex: string;
  rimColor: number;
  bodyColor: number;
  backGlassColor: number;
  accentColor: number;
  metalness: number;
  roughness: number;
}

export interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
  defaultExplode?: number;
}

export interface HardwareHotspot {
  id: HotspotId;
  label: string;
  badge: string;
  title: string;
  takeaway: string;
  checklist: string[];
  cameraPreset: CameraPresetId;
  requiresExplode?: number;
}
