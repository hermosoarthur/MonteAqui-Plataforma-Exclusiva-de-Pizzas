import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/* ─── Helper: Seeded RNG (Mulberry32) ─────────────────────────────────────── */
function makeRng(seed: number) {
  let s = seed;
  return () => {
    s |= 0; s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ─── Draw irregular blob (organic shape) ─────────────────────────────────── */
function drawBlob(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, jitter: number, rng: () => number) {
  const pts = 10;
  ctx.beginPath();
  for (let i = 0; i <= pts; i++) {
    const angle = (i / pts) * Math.PI * 2;
    const rad = r * (1 + (rng() - 0.5) * jitter);
    const x = cx + Math.cos(angle) * rad;
    const y = cy + Math.sin(angle) * rad;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/* ─── Main texture builder ─────────────────────────────────────────────────── */
function buildTexture(sauce: any, toppings: any[]): THREE.CanvasTexture {
  const S = 768;
  const canvas = document.createElement('canvas');
  canvas.width = S; canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const cx = S / 2, cy = S / 2, R = S / 2;
  const crustR  = R * 0.90;  // sauce/toppings stay inside this
  const innerR  = R * 0.82;  // sauce area

  /* ── LAYER 1: Dough ──────────────────────────────────────────────────── */
  // Base warm gradient
  const doughGrad = ctx.createRadialGradient(cx * 0.9, cy * 0.85, S * 0.02, cx, cy, R);
  doughGrad.addColorStop(0,    '#f7d07a');
  doughGrad.addColorStop(0.60, '#e8a94a');
  doughGrad.addColorStop(0.82, '#d4813a');
  doughGrad.addColorStop(0.92, '#b8621f');
  doughGrad.addColorStop(1,    '#8b4010');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = doughGrad;
  ctx.fill();

  // Char / bake spots on crust
  const charRng = makeRng(7777);
  for (let i = 0; i < 24; i++) {
    const angle = charRng() * Math.PI * 2;
    const rr = crustR + charRng() * (R - crustR) * 0.9;
    const px = cx + Math.cos(angle) * rr;
    const py = cy + Math.sin(angle) * rr;
    const g = ctx.createRadialGradient(px, py, 0, px, py, S * 0.03);
    g.addColorStop(0, 'rgba(60,25,5,0.55)');
    g.addColorStop(1, 'rgba(60,25,5,0)');
    ctx.beginPath();
    ctx.arc(px, py, S * 0.035, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  }

  /* ── LAYER 2: Sauce ──────────────────────────────────────────────────── */
  let sauceMain = '#c0281a', sauceEdge = '#961508';
  if (sauce?.name?.includes('Branco')) { sauceMain = '#f0e8d5'; sauceEdge = '#d4c4a0'; }
  if (sauce?.name?.includes('Pesto'))  { sauceMain = '#3d6b1e'; sauceEdge = '#2a4a10'; }

  const sauceGrad = ctx.createRadialGradient(cx - S * 0.1, cy - S * 0.08, 0, cx, cy, innerR);
  sauceGrad.addColorStop(0,   sauceMain);
  sauceGrad.addColorStop(0.7, sauceMain);
  sauceGrad.addColorStop(1,   sauceEdge);
  ctx.beginPath();
  ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
  ctx.fillStyle = sauceGrad;
  ctx.fill();

  // Sauce texture noise
  const sauceRng = makeRng(1234);
  for (let i = 0; i < 500; i++) {
    const a = sauceRng() * Math.PI * 2;
    const r = sauceRng() * innerR;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, sauceRng() * 3 + 1, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,0,0,${sauceRng() * 0.12})`;
    ctx.fill();
  }

  /* ── LAYER 3: Mozzarella (always first, as a pizza base) ──────────────── */
  const hasCheese = toppings.some(t => t.name.includes('Mussarela') || t.name.includes('Queijo'));
  const cheeseRng = makeRng(9999);
  const cheeseCount = hasCheese ? 18 : 8;
  for (let i = 0; i < cheeseCount; i++) {
    const a = cheeseRng() * Math.PI * 2;
    const r = cheeseRng() * innerR * 0.82;
    const bx = cx + Math.cos(a) * r;
    const by = cy + Math.sin(a) * r;
    const br = (cheeseRng() * 0.10 + 0.07) * S;

    drawBlob(ctx, bx, by, br, 0.5, cheeseRng);
    const cg = ctx.createRadialGradient(bx - br * 0.2, by - br * 0.2, 0, bx, by, br);
    cg.addColorStop(0,   '#fff9ef');
    cg.addColorStop(0.6, '#f0e3c0');
    cg.addColorStop(1,   '#d4ba80');
    ctx.fillStyle = cg;
    ctx.fill();

    // Baked edges on cheese
    ctx.strokeStyle = 'rgba(180,120,40,0.4)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  /* ── LAYER 4: Toppings ───────────────────────────────────────────────── */
  toppings.forEach((topping, tIdx) => {
    const rng = makeRng(tIdx * 997 + 31);

    if (topping.name.includes('Pepperoni') || topping.name.includes('Calabresa')) {
      for (let i = 0; i < 11; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.8;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const pr = S * 0.052;
        // Shadow
        ctx.beginPath(); ctx.arc(px + 2, py + 3, pr, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fill();
        // Main pepperoni disc
        drawBlob(ctx, px, py, pr, 0.12, rng);
        const pg = ctx.createRadialGradient(px - pr * 0.2, py - pr * 0.25, pr * 0.1, px, py, pr);
        pg.addColorStop(0,   '#e03030');
        pg.addColorStop(0.5, '#b81a1a');
        pg.addColorStop(1,   '#7a0a0a');
        ctx.fillStyle = pg; ctx.fill();
        // Grease shine ring
        ctx.beginPath(); ctx.arc(px, py, pr * 0.65, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,100,80,0.25)'; ctx.lineWidth = 3; ctx.stroke();
        // Fat dots
        for (let d = 0; d < 5; d++) {
          const da = rng() * Math.PI * 2, dr = rng() * pr * 0.55;
          ctx.beginPath(); ctx.arc(px + Math.cos(da) * dr, py + Math.sin(da) * dr, S * 0.007, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,180,140,0.6)'; ctx.fill();
        }
      }
    }

    if (topping.name.includes('Bacon')) {
      for (let i = 0; i < 10; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.78;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const rot = rng() * Math.PI;
        const w = S * 0.11, h = S * 0.032;
        ctx.save();
        ctx.translate(px, py); ctx.rotate(rot);
        // Fat
        ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 4);
        ctx.fillStyle = '#f5cba7'; ctx.fill();
        // Meat stripe
        ctx.beginPath(); ctx.roundRect(-w / 2, -h * 0.1, w, h * 0.5, 2);
        ctx.fillStyle = '#922b21'; ctx.fill();
        ctx.restore();
      }
    }

    if (topping.name.includes('Cebola')) {
      for (let i = 0; i < 13; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.8;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const rot = rng() * Math.PI;
        ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
        // Onion rings
        for (let ring = 3; ring >= 1; ring--) {
          ctx.beginPath();
          ctx.ellipse(0, 0, S * 0.038 * ring / 3, S * 0.02 * ring / 3, 0, 0, Math.PI * 2);
          ctx.strokeStyle = ring === 3 ? '#7b1fa2' : ring === 2 ? '#ab47bc' : '#ce93d8';
          ctx.lineWidth = 2.5; ctx.stroke();
        }
        ctx.restore();
      }
    }

    if (topping.name.includes('Manjericão')) {
      for (let i = 0; i < 14; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.78;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const rot = rng() * Math.PI * 2;
        ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, S * 0.04, S * 0.025, 0, 0, Math.PI * 2);
        const lg = ctx.createLinearGradient(-S * 0.04, 0, S * 0.04, 0);
        lg.addColorStop(0,   '#1b5e20');
        lg.addColorStop(0.5, '#4caf50');
        lg.addColorStop(1,   '#1b5e20');
        ctx.fillStyle = lg; ctx.fill();
        // Leaf vein
        ctx.beginPath(); ctx.moveTo(-S * 0.035, 0); ctx.lineTo(S * 0.035, 0);
        ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }
    }

    if (topping.name.includes('Catupiry')) {
      for (let i = 0; i < 9; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.75;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        drawBlob(ctx, px, py, S * 0.055, 0.6, rng);
        const cg = ctx.createRadialGradient(px - S * 0.01, py - S * 0.01, 0, px, py, S * 0.055);
        cg.addColorStop(0,   '#fffef8');
        cg.addColorStop(0.7, '#f7f0de');
        cg.addColorStop(1,   '#e8d9b0');
        ctx.fillStyle = cg; ctx.fill();
      }
    }

    if (topping.name.includes('Shitake')) {
      for (let i = 0; i < 10; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.8;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        // Cap
        drawBlob(ctx, px, py, S * 0.048, 0.35, rng);
        const mg = ctx.createRadialGradient(px, py - S * 0.01, 0, px, py, S * 0.048);
        mg.addColorStop(0,   '#a1887f');
        mg.addColorStop(0.6, '#795548');
        mg.addColorStop(1,   '#4e342e');
        ctx.fillStyle = mg; ctx.fill();
        // Gills hint
        for (let g = 0; g < 4; g++) {
          ctx.beginPath();
          ctx.moveTo(px, py);
          const ga = ((g / 4) * Math.PI) + rng() * 0.2;
          ctx.lineTo(px + Math.cos(ga) * S * 0.035, py + Math.sin(ga) * S * 0.035);
          ctx.strokeStyle = 'rgba(30,15,5,0.3)'; ctx.lineWidth = 1.5; ctx.stroke();
        }
      }
    }

    if (topping.name.includes('Palmito')) {
      for (let i = 0; i < 9; i++) {
        const a = rng() * Math.PI * 2;
        const r = rng() * innerR * 0.78;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        const rot = rng() * Math.PI;
        ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
        ctx.beginPath(); ctx.roundRect(-S * 0.055, -S * 0.015, S * 0.11, S * 0.03, 5);
        const pg = ctx.createLinearGradient(0, -S * 0.015, 0, S * 0.015);
        pg.addColorStop(0,   '#f9fbe7');
        pg.addColorStop(0.5, '#f0f4c3');
        pg.addColorStop(1,   '#dce775');
        ctx.fillStyle = pg; ctx.fill();
        ctx.restore();
      }
    }
  });

  /* ── LAYER 5: Gloss highlight (light reflection on top) ──────────────── */
  const gloss = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, 0, cx, cy, R * 0.9);
  gloss.addColorStop(0,   'rgba(255,255,255,0.12)');
  gloss.addColorStop(0.4, 'rgba(255,255,255,0.04)');
  gloss.addColorStop(1,   'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fillStyle = gloss;
  ctx.fill();

  return new THREE.CanvasTexture(canvas);
}

/* ─── PizzaMesh component ──────────────────────────────────────────────────── */
export function PizzaMesh({ dough, sauce, border, toppings }: { dough: any; sauce: any; border: any; toppings: any[] }) {
  const meshRef = useRef<THREE.Group>(null!);

  const texture = useMemo(
    () => buildTexture(sauce, toppings),
    // Recompute only when sauce or toppings actually change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sauce?.id, toppings.map((t: any) => t.id).join(',')]
  );

  const doughColor = dough?.name?.includes('Couve') ? '#c8d89a'
    : dough?.name?.includes('Glúten') ? '#e0d5c0'
    : '#c88a3a';
  const thickness = dough?.name?.includes('Pan') ? 0.38 : 0.18;

  // Slow auto-rotation
  useFrame((_state, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.22;
  });

  // Border colors
  const borderColor = !border || border.name === 'Sem Borda' ? null
    : border.name.includes('Cheddar') ? '#f59e0b'
    : border.name.includes('Catupiry') ? '#fef9ee'
    : '#e8c87a';

  return (
    <group ref={meshRef}>
      {/* Crust ring bottom shadow */}
      <mesh position={[0, -thickness / 2 - 0.01, 0]} receiveShadow>
        <cylinderGeometry args={[2.32, 2.28, 0.04, 64]} />
        <meshStandardMaterial color="#5a2800" roughness={1} />
      </mesh>

      {/* Main pizza disc — top face shows the canvas texture */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[2.28, 2.22, thickness, 64, 1]} />
        <meshStandardMaterial
          color={doughColor}
          roughness={0.88}
          metalness={0.02}
          map={texture}
        />
      </mesh>

      {/* Crust torus */}
      <mesh castShadow>
        <torusGeometry args={[2.24, 0.22, 12, 72]} />
        <meshStandardMaterial color={doughColor} roughness={0.92} />
      </mesh>

      {/* Filled border (Cheddar / Catupiry) */}
      {borderColor && (
        <mesh castShadow>
          <torusGeometry args={[2.24, 0.14, 12, 72]} />
          <meshStandardMaterial
            color={borderColor}
            roughness={0.55}
            metalness={0.05}
            emissive={borderColor}
            emissiveIntensity={0.08}
          />
        </mesh>
      )}
    </group>
  );
}
