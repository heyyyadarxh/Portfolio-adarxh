import * as THREE from 'three';
import type { TechItem } from '../data/portfolio';

let cachedSoftwareGl: boolean | null = null;

export function detectSoftwareGl(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface FrameHandle {
  rafId: number;
  timerId: number;
  disposed: boolean;
}

export function cancelFrameHandle(handle: FrameHandle): void {
  if (handle.rafId) {
    window.cancelAnimationFrame(handle.rafId);
    handle.rafId = 0;
  }
  if (handle.timerId) {
    window.clearTimeout(handle.timerId);
    handle.timerId = 0;
  }
}

export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  handle: FrameHandle,
  pauseMs = 80,
): void {
  if (handle.disposed) return;
  const gl = renderer.getContext();
  if ('fenceSync' in gl && typeof gl.fenceSync === 'function') {
    const gl2 = gl as WebGL2RenderingContext;
    const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl2.flush();
    const poll = () => {
      if (handle.disposed) {
        if (sync) gl2.deleteSync(sync);
        return;
      }
      const state = sync ? gl2.getSyncParameter(sync, gl2.SYNC_STATUS) : gl2.SIGNALED;
      if (state === gl2.UNSIGNALED) {
        handle.timerId = window.setTimeout(poll, 6);
      } else {
        if (sync) gl2.deleteSync(sync);
        handle.timerId = window.setTimeout(cb, pauseMs);
      }
    };
    handle.timerId = window.setTimeout(poll, 6);
  } else {
    handle.timerId = window.setTimeout(cb, pauseMs);
  }
}

export function createFabricBumpTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 4) {
      for (let x = 0; x < size; x += 4) {
        const alt = ((x + y) / 4) % 2 === 0;
        ctx.fillStyle = alt ? '#969696' : '#6c6c6c';
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function drawTechEmblem(
  ctx: CanvasRenderingContext2D,
  tech: TechItem,
  cx: number,
  cy: number,
): void {
  ctx.save();
  ctx.translate(cx, cy - 34);

  switch (tech.id) {
    case 'python': {
      // Interlocking geometric twin arcs
      ctx.fillStyle = '#3776AB';
      ctx.beginPath();
      ctx.roundRect(-42, -46, 56, 38, 16);
      ctx.fill();
      ctx.fillStyle = '#FFD43B';
      ctx.beginPath();
      ctx.roundRect(-14, -14, 56, 38, 16);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(-22, -31, 5, 0, Math.PI * 2);
      ctx.arc(22, 9, 5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'java': {
      // Stylized steaming cup
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-12, -48);
      ctx.quadraticCurveTo(-24, -34, -10, -22);
      ctx.moveTo(8, -52);
      ctx.quadraticCurveTo(22, -36, 6, -22);
      ctx.stroke();

      ctx.strokeStyle = '#2563EB';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-34, -14, 56, 34, 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(24, 3, 12, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
      break;
    }
    case 'javascript': {
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.roundRect(-42, -46, 84, 78, 14);
      ctx.fill();
      ctx.fillStyle = '#111114';
      ctx.font = '800 42px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('JS', 8, 2);
      break;
    }
    case 'react': {
      ctx.strokeStyle = '#0EA5E9';
      ctx.lineWidth = 5.5;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -6, 46, 17, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = '#0EA5E9';
      ctx.beginPath();
      ctx.arc(0, -6, 9, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'html': {
      // Shield polygon with 5
      ctx.fillStyle = '#E34F26';
      ctx.beginPath();
      ctx.moveTo(-38, -46);
      ctx.lineTo(38, -46);
      ctx.lineTo(30, 22);
      ctx.lineTo(0, 34);
      ctx.lineTo(-30, 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 42px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('5', 0, -6);
      break;
    }
    case 'css': {
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.moveTo(-38, -46);
      ctx.lineTo(38, -46);
      ctx.lineTo(30, 22);
      ctx.lineTo(0, 34);
      ctx.lineTo(-30, 22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 42px Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('3', 0, -6);
      break;
    }
    case 'sql': {
      // Stacked database cylinders
      ctx.strokeStyle = '#4F46E5';
      ctx.fillStyle = 'rgba(99, 102, 241, 0.16)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(0, -34, 38, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-38, -34);
      ctx.lineTo(-38, 16);
      ctx.ellipse(0, 16, 38, 13, 0, Math.PI, 0, true);
      ctx.lineTo(38, -34);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -9, 38, 12, 0, 0, Math.PI);
      ctx.stroke();
      break;
    }
    case 'git': {
      // Rotated diamond branch graph
      ctx.save();
      ctx.translate(0, -8);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#F05032';
      ctx.beginPath();
      ctx.roundRect(-34, -34, 68, 68, 12);
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(-8, -34);
      ctx.lineTo(-8, 16);
      ctx.moveTo(-8, -14);
      ctx.lineTo(16, 6);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      for (const [x, y] of [
        [-8, -26],
        [-8, 12],
        [16, 6],
      ]) {
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'github': {
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.arc(0, -8, 42, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 32px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('</>', 0, -6);
      break;
    }
    case 'numpy': {
      // Isometric cube wireframe
      ctx.strokeStyle = '#0284C7';
      ctx.fillStyle = 'rgba(77, 171, 207, 0.22)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.lineTo(40, -26);
      ctx.lineTo(40, 14);
      ctx.lineTo(0, 34);
      ctx.lineTo(-40, 14);
      ctx.lineTo(-40, -26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.lineTo(0, -6);
      ctx.lineTo(40, -26);
      ctx.moveTo(0, -6);
      ctx.lineTo(-40, -26);
      ctx.moveTo(0, -6);
      ctx.lineTo(0, 34);
      ctx.stroke();
      break;
    }
    case 'pandas': {
      // Stylized data frame columns
      ctx.fillStyle = '#4C1D95';
      ctx.fillRect(-34, -44, 14, 72);
      ctx.fillRect(20, -32, 14, 72);
      ctx.fillStyle = '#A855F7';
      ctx.fillRect(-10, -44, 14, 34);
      ctx.fillStyle = '#F472B6';
      ctx.fillRect(-10, 0, 14, 16);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-10, 24, 14, 16);
      break;
    }
    case 'tensorflow': {
      // Sculpted geometric T/F prism
      ctx.fillStyle = '#FF6F00';
      ctx.beginPath();
      ctx.moveTo(-42, -26);
      ctx.lineTo(0, -48);
      ctx.lineTo(42, -26);
      ctx.lineTo(42, -8);
      ctx.lineTo(12, -23);
      ctx.lineTo(12, 34);
      ctx.lineTo(-12, 34);
      ctx.lineTo(-12, -23);
      ctx.lineTo(-42, -8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(12, -4, 24, 15);
      break;
    }
    default: {
      ctx.fillStyle = tech.accentHex;
      ctx.beginPath();
      ctx.arc(0, -8, 34, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();

  // Crisp readable label beneath emblem
  ctx.save();
  ctx.fillStyle = '#0F0F17';
  ctx.font = '800 50px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tech.name, cx, cy + 62);
  ctx.restore();
}

export function createTechSphereTexture(
  tech: TechItem,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const width = 1024;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Satin porcelain ceramic base with gentle lavender polar falloff
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#D8CFF0');
    grad.addColorStop(0.24, '#F4F3F8');
    grad.addColorStop(0.76, '#ECE9F5');
    grad.addColorStop(1, '#CFC4EB');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle tech-colored equatorial halo ring
    ctx.strokeStyle = `${tech.accentHex}2E`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.5);
    ctx.lineTo(width, height * 0.5);
    ctx.stroke();

    // u = 0.25 faces +Z (front camera) at rotation.y = 0; u = 0.75 covers the rear
    drawTechEmblem(ctx, tech, width * 0.25, height * 0.49);
    drawTechEmblem(ctx, tech, width * 0.75, height * 0.49);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(maxAnisotropy, 8);
  texture.needsUpdate = true;
  return texture;
}
