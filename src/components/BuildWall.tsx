import type { CSSProperties } from "react";

/*
 * An isometric concrete-block wall that builds itself: five courses in running
 * bond, laid bottom to top and left to right, then a spirit level is set on top
 * and its bubble settles in the middle. Pure SVG; the motion lives in
 * globals.css (.bw-*) and is skipped under prefers-reduced-motion.
 *
 * World units: x runs along the wall, y through it, z up. One block is
 * 2 long × 1 high × 0.9 deep (a 16 × 8 × 8 in block, roughly).
 */

type V3 = [number, number, number];

const U = 30; // screen units per world unit
const COS30 = 0.866;

const project = ([x, y, z]: V3) =>
  `${((x - y) * COS30 * U).toFixed(1)},${((x + y) * 0.5 * U - z * U).toFixed(1)}`;
const poly = (points: V3[]) => points.map(project).join(" ");

const LENGTH = 10;
const DEPTH = 0.9;
const COURSES = 5;
const GAP = 0.07; // mortar joint
const STEP_MS = 85;
const accents = new Set(["1-3", "3-1", "4-3"]); // course-index of the yellow blocks

type Block = { x0: number; x1: number; z0: number; i: number; accent: boolean };

const courses = (() => {
  let i = 0;
  return Array.from({ length: COURSES }, (_, c) => {
    // Running bond: odd courses start and end with a half block.
    const edges = c % 2 === 0 ? [0, 2, 4, 6, 8, 10] : [0, 1, 3, 5, 7, 9, 10];
    const blocks: Block[] = edges.slice(0, -1).map((x0, k) => ({
      x0,
      x1: edges[k + 1],
      z0: c,
      i: i++,
      accent: accents.has(`${c}-${k}`),
    }));
    return { c, first: blocks[0].i, blocks };
  });
})();

const blockCount = courses.reduce((sum, course) => sum + course.blocks.length, 0);
/** When the level arrives: just after the last block has settled. */
const LEVEL_AT = `${((500 + blockCount * STEP_MS + 550) / 1000).toFixed(2)}s`;

const palette = {
  concrete: { top: "#d4d7d2", front: "url(#bw-front)", end: "#7c827d", core: "#5d645e", edge: "rgb(255 255 255 / 0.4)" },
  accent: { top: "#ffd866", front: "url(#bw-front-gold)", end: "#b9870d", core: "#9c720a", edge: "rgb(255 255 255 / 0.55)" },
};

/** Box faces visible from this viewpoint: front (+y), top (+z) and right end (+x). */
function boxFaces(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) {
  return {
    front: poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]),
    top: poly([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]),
    end: poly([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]),
  };
}

function ConcreteBlock({ block }: { block: Block }) {
  const x0 = block.x0 + GAP / 2;
  const x1 = block.x1 - GAP / 2;
  const z0 = block.z0 + GAP;
  const z1 = block.z0 + 1;
  const face = boxFaces(x0, x1, 0, DEPTH, z0, z1);
  const colours = block.accent ? palette.accent : palette.concrete;

  // Hollow cores on the top face: two in a full block, one in a half block.
  const length = x1 - x0;
  const coreWidth = length > 1.5 ? 0.58 : 0.46;
  const centres = length > 1.5 ? [x0 + length * 0.27, x0 + length * 0.73] : [x0 + length / 2];

  return (
    <g className="bw-block" style={{ "--i": block.i } as CSSProperties}>
      <polygon points={face.end} fill={colours.end} />
      <polygon points={face.front} fill={colours.front} />
      <polygon points={face.top} fill={colours.top} />
      {centres.map((cx) => (
        <polygon
          key={cx}
          points={poly([
            [cx - coreWidth / 2, 0.2, z1],
            [cx + coreWidth / 2, 0.2, z1],
            [cx + coreWidth / 2, DEPTH - 0.2, z1],
            [cx - coreWidth / 2, DEPTH - 0.2, z1],
          ])}
          fill={colours.core}
        />
      ))}
      <polyline points={poly([[x0, DEPTH, z1], [x1, DEPTH, z1], [x1, 0, z1]])} fill="none" stroke={colours.edge} strokeWidth="0.9" />
    </g>
  );
}

function MortarBed({ z, first }: { z: number; first: number }) {
  const face = boxFaces(0, LENGTH, 0.06, DEPTH - 0.06, z, z + GAP);
  return (
    <g className="bw-bed" style={{ "--i": first } as CSSProperties}>
      <polygon points={face.end} fill="#5c625d" />
      <polygon points={face.front} fill="#737a74" />
      <polygon points={face.top} fill="#8a908b" />
    </g>
  );
}

function SpiritLevel() {
  const [x0, x1, y0, y1, z0, z1] = [1.4, 8.6, 0.22, 0.68, COURSES, COURSES + 0.42];
  const body = boxFaces(x0, x1, y0, y1, z0, z1);
  const capLeft = boxFaces(x0, x0 + 0.35, y0, y1, z0, z1);
  const capRight = boxFaces(x1 - 0.35, x1, y0, y1, z0, z1);
  const vial = poly([[4.55, y1, z0 + 0.1], [5.45, y1, z0 + 0.1], [5.45, y1, z0 + 0.32], [4.55, y1, z0 + 0.32]]);
  const [bx, by] = project([5, y1, z0 + 0.21]).split(",").map(Number);
  const [tx, ty] = project([5, (y0 + y1) / 2, z1]).split(",").map(Number);

  return (
    <>
      <g className="bw-level">
        <polygon points={body.end} fill="#c4950f" />
        <polygon points={body.front} fill="#f7c331" />
        <polygon points={body.top} fill="#ffd95e" />
        <polygon points={capLeft.front} fill="#1c1f22" />
        <polygon points={capLeft.top} fill="#2c3035" />
        <polygon points={capRight.front} fill="#1c1f22" />
        <polygon points={capRight.top} fill="#2c3035" />
        <polygon points={capRight.end} fill="#111315" />
        <polyline points={poly([[x0, y1, z1], [x1, y1, z1]])} fill="none" stroke="rgb(255 255 255 / 0.6)" strokeWidth="0.9" />

        {/* Vial: liquid, centre marks and the bubble, clipped to the glass. */}
        <polygon points={vial} fill="#cdef95" stroke="#12341f" strokeWidth="1.2" />
        <g clipPath="url(#bw-vial)">
          <g className="bw-bubble">
            <ellipse cx={bx} cy={by} rx="5" ry="2.6" transform={`rotate(30 ${bx} ${by})`} fill="#fbfff2" />
          </g>
        </g>
        <polyline points={poly([[4.83, y1, z0 + 0.1], [4.83, y1, z0 + 0.32]])} stroke="#12341f" strokeWidth="1.1" />
        <polyline points={poly([[5.17, y1, z0 + 0.1], [5.17, y1, z0 + 0.32]])} stroke="#12341f" strokeWidth="1.1" />
      </g>

      {/* "Level": a tick pops up over the bubble once it settles. */}
      <g className="bw-tag">
        <line x1={tx} y1={ty - 6} x2={tx} y2={ty - 16} stroke="#2f9e4a" strokeWidth="2" />
        <circle cx={tx} cy={ty - 30} r="14" fill="#2f9e4a" stroke="#081a10" strokeWidth="3" />
        <path
          d={`M${tx - 6} ${ty - 30} l4 4.5 l8 -9`}
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </>
  );
}

function Floor() {
  const lines: string[] = [];
  for (let x = -3; x <= 13; x++) lines.push(`M${project([x, -2, 0])} L${project([x, 4, 0])}`);
  for (let y = -2; y <= 4; y++) lines.push(`M${project([-3, y, 0])} L${project([13, y, 0])}`);
  return (
    <g className="bw-floor">
      <path d={lines.join(" ")} stroke="#f7c331" strokeOpacity="0.16" strokeWidth="0.8" mask="url(#bw-floor-fade)" />
    </g>
  );
}

export function BuildWall({ className = "" }: { className?: string }) {
  const vialPoints = poly([[4.55, 0.68, COURSES + 0.1], [5.45, 0.68, COURSES + 0.1], [5.45, 0.68, COURSES + 0.32], [4.55, 0.68, COURSES + 0.32]]);
  return (
    <svg
      viewBox="-92 -180 420 420"
      role="img"
      aria-label="Illustration: a concrete block wall being built, finished with a spirit level"
      className={className}
      style={{ "--t": LEVEL_AT } as CSSProperties}
    >
      <defs>
        <linearGradient id="bw-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9beb8" />
          <stop offset="1" stopColor="#979d97" />
        </linearGradient>
        <linearGradient id="bw-front-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8c83d" />
          <stop offset="1" stopColor="#e0a814" />
        </linearGradient>
        <radialGradient id="bw-fade-grad">
          <stop offset="0.25" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="bw-floor-fade" maskUnits="userSpaceOnUse" x="-200" y="-200" width="700" height="600">
          <rect x="-130" y="-70" width="500" height="320" fill="url(#bw-fade-grad)" />
        </mask>
        <clipPath id="bw-vial">
          <polygon points={vialPoints} />
        </clipPath>
        <filter id="bw-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      <Floor />
      <polygon
        className="bw-shadow"
        points={poly([[0, DEPTH, 0], [LENGTH, DEPTH, 0], [LENGTH + 1.4, DEPTH + 2.4, 0], [1.4, DEPTH + 2.4, 0]])}
        fill="#000"
        opacity="0.55"
        filter="url(#bw-blur)"
      />

      {courses.map((course) => (
        <g key={course.c}>
          <MortarBed z={course.c} first={course.first} />
          {course.blocks.map((block) => (
            <ConcreteBlock key={block.i} block={block} />
          ))}
        </g>
      ))}

      <SpiritLevel />
    </svg>
  );
}
