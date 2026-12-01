import {
  ChassisFinish,
  FinishId,
  ScenarioData,
  StoryStage,
} from './types';

export const PHONE_SCENARIOS: ScenarioData[] = [
  {
    id: 'group-chat',
    label: 'Group Chat',
    icon: 'chat',
    contextTag: 'Classroom Group Thread',
    hurtful: {
      sender: 'Person 1',
      handle: '@person_1',
      sub: 'Group DM · 14 peers watching',
      lines: [
        '"Nobody wants you in',
        'this project group anyway.',
        'Just leave already."',
      ],
      actionTag: 'PAUSE · DO NOT REACT IN ANGER',
      impactScore: 34,
      statusLabel: 'Harassment Detected',
    },
    escalated: {
      sender: 'Person 1 + Escalation',
      handle: '@person_1 + 3 others',
      sub: 'Heat Rising · Public Screenshots',
      lines: [
        '"Haha look how mad they got!',
        'Sharing this entire thread to',
        'the main feed right now."',
      ],
      replyLine: 'You: "Shut up, you are pathetic!"',
      actionTag: 'RETALIATION FUELS PUBLIC PILING',
      impactScore: 12,
      statusLabel: 'Escalation Risk High',
    },
    supportive: {
      sender: 'Person 2 & SafeNet Shield',
      handle: '@person_2 · Verified Peer',
      sub: 'Upstander Active · Thread Protected',
      lines: [
        '"That message crossed the line.',
        'We value everyone here. I muted',
        'the account and saved proof."',
      ],
      actionTag: 'ALLY DEFENCE · HARM STOPPED',
      impactScore: 96,
      statusLabel: 'Community Protected',
    },
  },
  {
    id: 'gaming-lobby',
    label: 'Gaming Voice',
    icon: 'gaming',
    contextTag: 'Ranked Squad Channel',
    hurtful: {
      sender: 'Person 3',
      handle: '@person_3',
      sub: 'Squad Voice · 5 players online',
      lines: [
        '"Uninstall the game right now.',
        'You ruined the match for',
        'everyone on this server."',
      ],
      actionTag: 'PAUSE · MUTE & PRESERVE LOG',
      impactScore: 38,
      statusLabel: 'Verbal Abuse Flagged',
    },
    escalated: {
      sender: 'Person 3 + Lobby Meltdown',
      handle: '@person_3 + 2 mics',
      sub: 'Match Abandoned · Mass Reports',
      lines: [
        '"Keep shouting back, clip it!',
        'Spamming your profile across',
        'our squad channel right now."',
      ],
      replyLine: 'You: "At least I am not cheating!"',
      actionTag: 'ARGUING EXTENDS TOXICITY',
      impactScore: 15,
      statusLabel: 'Channel Compromised',
    },
    supportive: {
      sender: 'Person 4 [Team Captain]',
      handle: '@person_4 · Fairplay Ally',
      sub: 'Player Muted · Report Logged',
      lines: [
        '"Good hustle on that objective.',
        'Trash talk has zero place here.',
        'Muted them—ready to queue?"',
      ],
      actionTag: 'FAIRPLAY · SQUAD RESTORED',
      impactScore: 95,
      statusLabel: 'Safe Lobby Active',
    },
  },
  {
    id: 'leak-doxx',
    label: 'Photo Leak',
    icon: 'leak',
    contextTag: 'Private Story Repost',
    hurtful: {
      sender: 'Person 5',
      handle: '@person_5',
      sub: 'Public Story · Repost Alert',
      lines: [
        '"Look at this screenshot',
        'from their private album—',
        'tagging everyone now haha"',
      ],
      actionTag: 'PAUSE · DO NOT FORWARD OR SHARE',
      impactScore: 22,
      statusLabel: 'Consent Violation',
    },
    escalated: {
      sender: 'Person 5 · Viral Repost',
      handle: '18 forwards in 4 mins',
      sub: 'Alert · Amplified Exposure',
      lines: [
        '"Everyone is commenting on it!',
        'Commenting back just pushed',
        'it higher in the feed."',
      ],
      replyLine: 'You: "Delete that right now or else!"',
      actionTag: 'PUBLIC REPLIES BOOST ALGORITHM',
      impactScore: 8,
      statusLabel: 'Algorithmic Spread',
    },
    supportive: {
      sender: 'Person 6 & 4 Upstanders',
      handle: '@person_6 · Rapid Response',
      sub: 'Takedown Requested · Reported',
      lines: [
        '"Sharing private photos without',
        'consent is harm. We reported it,',
        'archived URLs, and checked in."',
      ],
      actionTag: 'CONSENT ENFORCED · REMOVED',
      impactScore: 98,
      statusLabel: 'Privacy Restored',
    },
  },
];

export const CHASSIS_FINISHES: ChassisFinish[] = [
  {
    id: 'obsidian',
    label: 'Obsidian Ti',
    swatchHex: '#3A4A6B',
    rimColor: 0x3b4d70,
    bodyColor: 0x10182a,
    backGlassColor: 0x0b1222,
    accentColor: 0x53d8ff,
    metalness: 0.92,
    roughness: 0.22,
  },
  {
    id: 'cyber-cyan',
    label: 'Cyber Alloy',
    swatchHex: '#53D8FF',
    rimColor: 0x4dc3e8,
    bodyColor: 0x12243a,
    backGlassColor: 0x0d1f33,
    accentColor: 0x69e6b1,
    metalness: 0.94,
    roughness: 0.18,
  },
  {
    id: 'violet-dusk',
    label: 'Violet Dusk',
    swatchHex: '#8B7CFF',
    rimColor: 0x7f72e5,
    bodyColor: 0x191836,
    backGlassColor: 0x13132b,
    accentColor: 0xc4b5fd,
    metalness: 0.9,
    roughness: 0.24,
  },
];

export const DEFAULT_SHOWCASE_CAMERA: {
  position: [number, number, number];
  target: [number, number, number];
} = {
  position: [3.2, 0.85, 8.9],
  target: [0, -0.05, 0],
};

export function getFinishById(id: FinishId): ChassisFinish {
  return CHASSIS_FINISHES.find((f) => f.id === id) ?? CHASSIS_FINISHES[0];
}

export function getStageVisualProfile(stage: StoryStage): {
  statusText: string;
  summaryText: string;
  accentHex: string;
  ringIntensity: number;
  lightHex: number;
} {
  switch (stage) {
    case 'escalated':
      return {
        statusText: 'Escalation Ripple',
        summaryText:
          'Fighting back publicly signals engagement algorithms and draws pile-ons instead of ending harm.',
        accentHex: '#FFB057',
        ringIntensity: 1.9,
        lightHex: 0xff6b57,
      };
    case 'transforming':
      return {
        statusText: 'Activating SafeNet',
        summaryText:
          'Replacing reactive hostility with mute, evidence capture, and calm ally support...',
        accentHex: '#53D8FF',
        ringIntensity: 2.6,
        lightHex: 0x53d8ff,
      };
    case 'supportive':
      return {
        statusText: 'Ally Shield Active',
        summaryText:
          'Respectful intervention broke the cycle. Evidence is logged and the target knows they are not alone.',
        accentHex: '#69E6B1',
        ringIntensity: 2.2,
        lightHex: 0x69e6b1,
      };
    case 'hurtful':
    default:
      return {
        statusText: 'Incoming Harm',
        summaryText:
          'A hostile message just landed. Compare what happens if you retaliate versus activating an ally defence.',
        accentHex: '#FF7777',
        ringIntensity: 1.35,
        lightHex: 0xff7777,
      };
  }
}
