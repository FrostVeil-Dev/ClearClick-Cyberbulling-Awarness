import { PHONE_SCENARIOS } from './scenarios';
import { StoryStage } from './types';

export function drawPhoneScreen(
  canvas: HTMLCanvasElement,
  scenarioIdx: number,
  stage: StoryStage,
  pulsePhase = 0
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const rawW = canvas.width;
  const rawH = canvas.height;
  const w = 768;
  const h = 1536;
  const scenario = PHONE_SCENARIOS[scenarioIdx] ?? PHONE_SCENARIOS[0];

  const activeData =
    stage === 'supportive'
      ? scenario.supportive
      : stage === 'escalated'
      ? scenario.escalated
      : scenario.hurtful;

  ctx.save();
  ctx.clearRect(0, 0, rawW, rawH);
  ctx.scale(rawW / w, rawH / h);

  // 1. Deep Atmospheric OLED Background Gradient
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (stage === 'supportive') {
    bgGrad.addColorStop(0, '#071526');
    bgGrad.addColorStop(0.5, '#0A2233');
    bgGrad.addColorStop(1, '#082928');
  } else if (stage === 'escalated') {
    bgGrad.addColorStop(0, '#1D0D18');
    bgGrad.addColorStop(0.5, '#2A121C');
    bgGrad.addColorStop(1, '#120B18');
  } else if (stage === 'transforming') {
    bgGrad.addColorStop(0, '#0A1630');
    bgGrad.addColorStop(0.5, '#132B47');
    bgGrad.addColorStop(1, '#0B2435');
  } else {
    bgGrad.addColorStop(0, '#0B1222');
    bgGrad.addColorStop(0.55, '#14192E');
    bgGrad.addColorStop(1, '#1E1122');
  }
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient top aura
  const auraColor =
    stage === 'supportive'
      ? 'rgba(105, 230, 177, 0.22)'
      : stage === 'escalated'
      ? 'rgba(255, 119, 87, 0.25)'
      : stage === 'transforming'
      ? 'rgba(83, 216, 255, 0.28)'
      : 'rgba(255, 119, 119, 0.18)';

  const radial = ctx.createRadialGradient(w * 0.5, h * 0.24, 20, w * 0.5, h * 0.24, w * 0.72);
  radial.addColorStop(0, auraColor);
  radial.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = radial;
  ctx.fillRect(0, 0, w, h);

  // Subtle circuit dot pattern (widened pitch to cut per-frame fillRect overhead)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
  for (let gx = 48; gx < w - 32; gx += 64) {
    for (let gy = 140; gy < h - 100; gy += 64) {
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  // 2. OS Status Bar + Dynamic Island
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 30px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('9:41', 56, 72);

  // Dynamic Island pill
  ctx.fillStyle = '#03060E';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 115, 36, 230, 52, 26);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Camera lens dot inside Dynamic Island
  ctx.fillStyle = '#112240';
  ctx.beginPath();
  ctx.arc(w / 2 + 72, 62, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#53D8FF';
  ctx.beginPath();
  ctx.arc(w / 2 + 74, 60, 4, 0, Math.PI * 2);
  ctx.fill();

  // Signal bars & battery icon
  ctx.fillStyle = '#CBD5E1';
  for (let b = 0; b < 4; b++) {
    const bh = 8 + b * 5;
    ctx.beginPath();
    ctx.roundRect(w - 168 + b * 10, 68 - bh, 6, bh, 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(w - 116, 48, 52, 24, 6);
  ctx.stroke();
  ctx.fillStyle = stage === 'supportive' ? '#69E6B1' : '#53D8FF';
  ctx.beginPath();
  ctx.roundRect(w - 111, 53, 38, 14, 3);
  ctx.fill();

  // 3. App Header & Context
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 36px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('CLEARCLICK', 52, 168);

  const badgeAccent =
    stage === 'supportive'
      ? '#69E6B1'
      : stage === 'escalated'
      ? '#FFB057'
      : stage === 'transforming'
      ? '#53D8FF'
      : '#FF7777';

  ctx.fillStyle = badgeAccent;
  ctx.font = '700 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(scenario.contextTag.toUpperCase(), 52, 204);

  // 4. Live Safety Index Bar
  const meterY = 236;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.beginPath();
  ctx.roundRect(52, meterY, w - 104, 72, 18);
  ctx.fill();

  ctx.fillStyle = '#A7B3C9';
  ctx.font = '600 18px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('COMMUNITY SAFETY SCORE', 74, meterY + 30);

  ctx.fillStyle = badgeAccent;
  ctx.font = '800 22px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${activeData.impactScore}% · ${activeData.statusLabel}`, w - 74, meterY + 30);
  ctx.textAlign = 'left';

  // Progress track
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.beginPath();
  ctx.roundRect(74, meterY + 45, w - 148, 10, 5);
  ctx.fill();

  ctx.fillStyle = badgeAccent;
  ctx.beginPath();
  ctx.roundRect(74, meterY + 45, Math.max(24, ((w - 148) * activeData.impactScore) / 100), 10, 5);
  ctx.fill();

  // 5. Primary Scenario Thread Card
  const cardX = 48;
  const cardY = 338;
  const cardW = w - 96;
  const cardH = activeData.replyLine ? 560 : 475;

  ctx.fillStyle =
    stage === 'supportive'
      ? 'rgba(15, 42, 54, 0.85)'
      : stage === 'escalated'
      ? 'rgba(48, 18, 28, 0.88)'
      : 'rgba(22, 28, 48, 0.88)';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 32);
  ctx.fill();

  ctx.strokeStyle = badgeAccent;
  ctx.lineWidth = 3;
  ctx.stroke();

  // Avatar monogram circle
  ctx.fillStyle = badgeAccent;
  ctx.beginPath();
  ctx.arc(cardX + 58, cardY + 66, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#080D1B';
  ctx.font = '800 26px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  const personMatch = activeData.sender.match(/^Person\s+(\d+)/i);
  const avatarText = personMatch ? `P${personMatch[1]}` : activeData.sender.charAt(0).toUpperCase();
  ctx.fillText(avatarText, cardX + 58, cardY + 75);
  ctx.textAlign = 'left';

  // Sender & Handle
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(activeData.sender, cardX + 106, cardY + 58);

  ctx.fillStyle = '#A7B3C9';
  ctx.font = '500 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText(`${activeData.handle}  ·  ${activeData.sub}`, cardX + 106, cardY + 90);

  // Divider
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(cardX + 32, cardY + 118, cardW - 64, 2);

  // Message Text
  ctx.fillStyle = stage === 'supportive' ? '#E6FFFA' : '#F8FAFC';
  ctx.font = '700 33px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  let textY = cardY + 180;
  activeData.lines.forEach((line) => {
    ctx.fillText(line, cardX + 36, textY);
    textY += 50;
  });

  // Optional Escalated Retaliation Bubble
  if (activeData.replyLine) {
    const replyY = cardY + 332;
    ctx.fillStyle = 'rgba(255, 119, 87, 0.2)';
    ctx.strokeStyle = '#FF7757';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cardX + 52, replyY, cardW - 88, 72, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFD4C9';
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.fillText(activeData.replyLine, cardX + 74, replyY + 44);
  }

  // Action Status Bar inside Card
  const tagY = cardY + cardH - 86;
  ctx.fillStyle = badgeAccent;
  ctx.beginPath();
  ctx.roundRect(cardX + 32, tagY, cardW - 64, 56, 18);
  ctx.fill();

  ctx.fillStyle = '#07101F';
  ctx.font = '800 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(activeData.actionTag, w / 2, tagY + 35);
  ctx.textAlign = 'left';

  // 6. Transforming Scan Overlay Beam
  if (stage === 'transforming') {
    const scanY = 300 + ((Math.sin(pulsePhase * 6) + 1) * 0.5) * 650;
    const beamGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    beamGrad.addColorStop(0, 'rgba(83, 216, 255, 0)');
    beamGrad.addColorStop(0.5, 'rgba(105, 230, 177, 0.55)');
    beamGrad.addColorStop(1, 'rgba(83, 216, 255, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(30, scanY - 40, w - 60, 80);
  }

  // 7. Bottom Citizenship Coaching Card
  const habitY = cardY + cardH + 34;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
  ctx.beginPath();
  ctx.roundRect(48, habitY, w - 96, 200, 26);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.09)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#53D8FF';
  ctx.font = '700 21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  ctx.fillText('SAFENET DEFENCE INSIGHT', 78, habitY + 48);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 25px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const insightLines =
    stage === 'supportive'
      ? ['57% of online harassment stops quickly', 'when a peer ally steps in with calm facts.']
      : stage === 'escalated'
      ? ['Public clapbacks boost engagement signals,', 'turning one rude reply into viral piling.']
      : ['Step back 10s, capture screenshots safely,', 'and activate Ally Shield or Mute & Report.'];

  ctx.fillText(insightLines[0], 78, habitY + 102);
  ctx.fillText(insightLines[1], 78, habitY + 140);

  // Home indicator bar at bottom
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.beginPath();
  ctx.roundRect(w / 2 - 120, h - 42, 240, 8, 4);
  ctx.fill();
  ctx.restore();
}
