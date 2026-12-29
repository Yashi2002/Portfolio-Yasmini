import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { sampleWindField, triggerSpringGust } from "./windField";

/* -------------------------------------------------------------------------- */
/* Procedural Botanical Textures & Realistic Sculpted 3D Geometries           */
/* -------------------------------------------------------------------------- */

function createCherryBarkTextures(darkMode: boolean) {
  const w = 256;
  const h = 256;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = w;
  colorCanvas.height = h;
  const ctx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext("2d");

  if (ctx && bCtx) {
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, darkMode ? "#432330" : "#341B25");
    grad.addColorStop(0.5, darkMode ? "#5C3343" : "#4A2936");
    grad.addColorStop(1, darkMode ? "#3E202C" : "#311822");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    bCtx.fillStyle = "#808080";
    bCtx.fillRect(0, 0, w, h);

    for (let i = 0; i < 110; i++) {
      const x = (i * 37) % w;
      const alpha = 0.05 + ((i * 19) % 10) * 0.01;
      ctx.fillStyle = i % 2 === 0 ? `rgba(25, 10, 16, ${alpha})` : `rgba(135, 82, 100, ${alpha * 0.8})`;
      ctx.fillRect(x, 0, 1 + (i % 3), h);
      bCtx.fillStyle = i % 2 === 0 ? "rgba(45,45,45,0.28)" : "rgba(210,210,210,0.22)";
      bCtx.fillRect(x, 0, 1 + (i % 2), h);
    }

    // Authentic horizontal cherry-bark lenticels
    for (let i = 0; i < 52; i++) {
      const lx = ((i * 73) % (w - 24)) + 4;
      const ly = ((i * 41) % (h - 6)) + 3;
      const lw = 8 + (i % 15);
      const lh = 1.2 + (i % 2) * 0.7;
      ctx.fillStyle = darkMode ? "rgba(182, 124, 144, 0.28)" : "rgba(155, 102, 120, 0.24)";
      ctx.fillRect(lx, ly, lw, lh);
      bCtx.fillStyle = "rgba(235, 235, 235, 0.42)";
      bCtx.fillRect(lx, ly, lw, lh);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2, 4);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(2, 4);

  return { map, bumpMap };
}

/**
 * Authentic petite Yoshino sakura petal:
 * - Slender base claw so all 5 petals remain clearly separated (airy floral silhouette, never a fused pentagon!)
 * - Soft rounded obovate lobes with delicate apical V-notch
 * - Subtle organic 3D cupping & soft cherry-rose-to-porcelain vertex gradient
 */
function createSakuraPetalGeometry(): THREE.BufferGeometry {
  const segU = 12;
  const segV = 14;
  const positions: number[] = [];
  const colors: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const baseColor = new THREE.Color("#D86F94"); // delicate cherry-pink throat
  const midColor = new THREE.Color("#FAD8E5"); // soft sakura blush
  const tipColor = new THREE.Color("#FFF9FB"); // luminous porcelain tip
  const tmpColor = new THREE.Color();

  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV; // 0 = narrow stem base, 1 = outer notched lobes

    // Slender base (0.025) swelling cleanly into a distinct rounded petal (max half-width ~0.27)
    const widthProfile =
      0.022 + 0.265 * Math.pow(Math.sin(Math.pow(v, 0.72) * Math.PI * 0.94), 0.9);

    for (let iu = 0; iu <= segU; iu++) {
      const u = (iu / segU) * 2 - 1; // -1 .. +1

      // Smooth rounded petal top edges
      const edgeRound = (1 - Math.sqrt(Math.max(0, 1 - u * u * 0.92))) * 0.16 * Math.pow(v, 2.0);
      // Signature delicate sakura V-notch at tip center
      const notch =
        v > 0.68
          ? Math.pow((v - 0.68) / 0.32, 1.35) * Math.exp(-u * u * 13) * 0.14
          : 0;

      const x = u * widthProfile;
      const y = v * 0.92 - edgeRound - notch;

      // Natural concave cup + gentle outward curve
      const cup = (1 - u * u) * Math.sin(v * Math.PI) * 0.085;
      const arch = Math.pow(v, 1.8) * 0.12;
      const z = cup - arch;

      positions.push(x, y, z);
      uvs.push((u + 1) * 0.5, v);

      if (v < 0.28) {
        tmpColor.copy(baseColor).lerp(midColor, v / 0.28);
      } else {
        tmpColor.copy(midColor).lerp(tipColor, (v - 0.28) / 0.72);
      }
      colors.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * (segU + 1) + iu;
      const b = a + 1;
      const c = a + (segU + 1);
      const d = c + 1;
      indices.push(a, b, d);
      indices.push(a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Teardrop cherry bud geometry (pointed oval, not a round sphere).
 */
function createCherryBudGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps; // 0 = bottom calyx, 1 = pointed pink tip
    const r = Math.sin(Math.pow(t, 0.75) * Math.PI) * 0.16 * (1 - 0.22 * t);
    const y = t * 0.42;
    pts.push(new THREE.Vector2(Math.max(0.002, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, 10);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Tapered organic branch TubeGeometry along a 3D CatmullRomCurve3.
 */
function createTaperedBranchGeometry(
  points: [number, number, number][],
  rStart: number,
  rEnd: number,
  tubularSegments = 28,
  radialSegments = 8,
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const frames = curve.computeFrenetFrames(tubularSegments, false);

  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const P = new THREE.Vector3();
  const N = new THREE.Vector3();
  const B = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    curve.getPointAt(t, P);
    N.copy(frames.normals[i]);
    B.copy(frames.binormals[i]);

    const knot = 1 + Math.sin(t * Math.PI * 5) * 0.035;
    const radius = THREE.MathUtils.lerp(rStart, rEnd, Math.pow(t, 0.85)) * knot;

    for (let j = 0; j <= radialSegments; j++) {
      const v = (j / radialSegments) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      vertex.x = P.x + radius * (cos * N.x + sin * B.x);
      vertex.y = P.y + radius * (cos * N.y + sin * B.y);
      vertex.z = P.z + radius * (cos * N.z + sin * B.z);

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(j / radialSegments, t);
    }
  }

  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * (radialSegments + 1) + j;
      const b = (i + 1) * (radialSegments + 1) + j;
      const c = (i + 1) * (radialSegments + 1) + (j + 1);
      const d = i * (radialSegments + 1) + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/* -------------------------------------------------------------------------- */
/* Petite Multi-Blossom Umbel Clusters & Branch Layout                        */
/* -------------------------------------------------------------------------- */

interface FlowerPlacement {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number; // petite realistic scale (0.24 - 0.36)
  range: [number, number];
  startOpen?: number;
  isBud?: boolean;
  tint: string;
}

interface SubBranchDef {
  id: string;
  pivot: [number, number, number];
  points: [number, number, number][];
  rStart: number;
  rEnd: number;
  flex: number;
  phase: number;
  flowers: FlowerPlacement[];
}

const MAIN_BOUGH_POINTS: [number, number, number][] = [
  [5.4, -2.0, -0.65],
  [3.65, -0.58, -0.32],
  [1.9, 0.28, -0.04],
  [0.2, 0.44, 0.14],
  [-1.48, 0.04, 0.2],
  [-3.05, -0.68, 0.04],
];

/** Helper to generate an organic airy cluster (2-3 petite blossoms + optional bud) around a node */
function clusterAt(
  base: [number, number, number],
  range: [number, number],
  startOpen: number | undefined,
  seed: number,
  includeBud = false,
): FlowerPlacement[] {
  const tints = ["#FFF8FA", "#FCEAF0", "#F9D8E5", "#FFF5F8", "#F6C9DA"];
  const items: FlowerPlacement[] = [
    {
      pos: [base[0], base[1], base[2]],
      rot: [0.25 + (seed % 3) * 0.12, -0.25 + (seed % 4) * 0.18, seed * 0.7],
      scale: 0.31 + (seed % 3) * 0.03,
      range,
      startOpen,
      tint: tints[seed % tints.length],
    },
    {
      pos: [base[0] + 0.22 * Math.cos(seed), base[1] + 0.18 * Math.sin(seed + 1), base[2] + 0.14],
      rot: [0.42 - (seed % 2) * 0.25, 0.35 * Math.cos(seed), seed * 1.1 + 0.6],
      scale: 0.25 + (seed % 2) * 0.035,
      range: [Math.min(0.92, range[0] + 0.04), Math.min(0.98, range[1] + 0.05)],
      startOpen: startOpen ? startOpen * 0.92 : undefined,
      tint: tints[(seed + 2) % tints.length],
    },
  ];

  if (includeBud) {
    items.push({
      pos: [base[0] - 0.18 * Math.sin(seed), base[1] + 0.16 * Math.cos(seed), base[2] + 0.06],
      rot: [0.3, 0.2, -0.5 + (seed % 3) * 0.45],
      scale: 0.46,
      range: [0, 0.08],
      startOpen: 0.95,
      isBud: true,
      tint: "#E78DAE",
    });
  }

  return items;
}

const SUB_BRANCHES: SubBranchDef[] = [
  {
    id: "crown-right",
    pivot: [2.6, -0.08, -0.18],
    points: [
      [0, 0, 0],
      [0.45, 0.85, 0.12],
      [1.15, 1.52, 0.24],
      [1.92, 1.98, 0.16],
    ],
    rStart: 0.068,
    rEnd: 0.015,
    flex: 0.72,
    phase: 0.4,
    flowers: [
      ...clusterAt([0.52, 0.92, 0.16], [0, 0.08], 0.96, 1, true),
      ...clusterAt([1.14, 1.48, 0.28], [0.08, 0.3], undefined, 2),
      ...clusterAt([1.62, 1.84, 0.22], [0.28, 0.54], undefined, 3, true),
      ...clusterAt([0.84, 1.22, 0.24], [0.52, 0.8], undefined, 4),
    ],
  },
  {
    id: "upper-center",
    pivot: [1.35, 0.36, 0.02],
    points: [
      [0, 0, 0],
      [-0.45, 0.68, 0.16],
      [-1.05, 1.18, 0.26],
      [-1.65, 1.42, 0.14],
    ],
    rStart: 0.058,
    rEnd: 0.014,
    flex: 0.88,
    phase: 1.2,
    flowers: [
      ...clusterAt([-0.42, 0.7, 0.2], [0, 0.1], 0.95, 5, true),
      ...clusterAt([-0.86, 1.04, 0.28], [0.12, 0.35], undefined, 6),
      ...clusterAt([-1.32, 1.28, 0.22], [0.34, 0.6], undefined, 7),
      ...clusterAt([-1.62, 1.4, 0.16], [0.6, 0.86], undefined, 8, true),
    ],
  },
  {
    id: "mid-arch",
    pivot: [0.05, 0.43, 0.14],
    points: [
      [0, 0, 0],
      [-0.56, 0.4, 0.2],
      [-1.24, 0.64, 0.3],
      [-1.84, 0.58, 0.16],
    ],
    rStart: 0.05,
    rEnd: 0.012,
    flex: 1.02,
    phase: 2.1,
    flowers: [
      ...clusterAt([-0.54, 0.42, 0.24], [0, 0.1], 0.94, 9),
      ...clusterAt([-1.04, 0.6, 0.32], [0.16, 0.4], undefined, 10, true),
      ...clusterAt([-1.52, 0.62, 0.24], [0.4, 0.66], undefined, 11),
      ...clusterAt([-1.8, 0.58, 0.18], [0.66, 0.92], undefined, 12, true),
    ],
  },
  {
    id: "outer-tip",
    pivot: [-1.55, 0.02, 0.18],
    points: [
      [0, 0, 0],
      [-0.62, -0.2, 0.14],
      [-1.28, -0.58, 0.06],
      [-1.86, -0.9, -0.04],
    ],
    rStart: 0.042,
    rEnd: 0.011,
    flex: 1.18,
    phase: 2.9,
    flowers: [
      ...clusterAt([-0.55, -0.18, 0.18], [0, 0.12], 0.92, 13, true),
      ...clusterAt([-1.05, -0.44, 0.12], [0.22, 0.46], undefined, 14),
      ...clusterAt([-1.56, -0.74, 0.06], [0.48, 0.76], undefined, 15, true),
    ],
  },
  {
    id: "lower-cascade",
    pivot: [1.85, 0.24, -0.04],
    points: [
      [0, 0, 0],
      [0.34, -0.55, 0.18],
      [0.88, -0.9, 0.24],
      [1.42, -1.06, 0.16],
    ],
    rStart: 0.048,
    rEnd: 0.013,
    flex: 0.95,
    phase: 3.7,
    flowers: [
      ...clusterAt([0.38, -0.56, 0.22], [0, 0.1], 0.92, 16),
      ...clusterAt([0.88, -0.88, 0.26], [0.24, 0.5], undefined, 17, true),
      ...clusterAt([1.36, -1.04, 0.2], [0.56, 0.84], undefined, 18),
    ],
  },
  {
    id: "lower-droop-left",
    pivot: [-0.52, 0.28, 0.18],
    points: [
      [0, 0, 0],
      [-0.24, -0.52, 0.16],
      [-0.64, -0.92, 0.18],
      [-1.06, -1.16, 0.1],
    ],
    rStart: 0.04,
    rEnd: 0.011,
    flex: 1.12,
    phase: 4.5,
    flowers: [
      ...clusterAt([-0.26, -0.52, 0.2], [0.1, 0.34], undefined, 19),
      ...clusterAt([-0.64, -0.9, 0.22], [0.38, 0.66], undefined, 20, true),
      ...clusterAt([-1.02, -1.14, 0.14], [0.68, 0.94], undefined, 21),
    ],
  },
];

const MAIN_BOUGH_FLOWERS: FlowerPlacement[] = [
  ...clusterAt([2.85, -0.2, -0.14], [0, 0.08], 0.96, 22),
  ...clusterAt([2.05, 0.22, 0.04], [0.06, 0.28], undefined, 23, true),
  ...clusterAt([0.88, 0.44, 0.18], [0, 0.09], 0.96, 24),
  ...clusterAt([0.36, 0.44, 0.2], [0.26, 0.52], undefined, 25),
  ...clusterAt([-0.92, 0.22, 0.26], [0, 0.1], 0.94, 26, true),
  ...clusterAt([1.42, 0.34, 0.12], [0.66, 0.92], undefined, 27),
  ...clusterAt([3.3, -0.45, -0.22], [0.72, 0.96], undefined, 28),
];

/* -------------------------------------------------------------------------- */
/* Petite 3D Cherry Blossom Component (Silky Smooth Motion, Zero Shaking)     */
/* -------------------------------------------------------------------------- */

function SakuraFlower3D({
  spec,
  petalGeo,
  stamenGeo,
  antherGeo,
  budGeo,
  stemGeo,
  stamenMat,
  antherMat,
  calyxMat,
  forceFull,
  scrollRef,
  windRef,
  darkMode,
  phase,
}: {
  spec: FlowerPlacement;
  petalGeo: THREE.BufferGeometry;
  stamenGeo: THREE.BufferGeometry;
  antherGeo: THREE.BufferGeometry;
  budGeo: THREE.BufferGeometry;
  stemGeo: THREE.BufferGeometry;
  stamenMat: THREE.Material;
  antherMat: THREE.Material;
  calyxMat: THREE.Material;
  forceFull: boolean;
  scrollRef: React.MutableRefObject<number>;
  windRef: React.MutableRefObject<{ force: number; gust: number; flutter: number; cursorPush: number }>;
  darkMode: boolean;
  phase: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const currentOpen = useRef(forceFull ? 1 : (spec.startOpen ?? 0));

  const petalMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(spec.tint),
        vertexColors: !spec.isBud,
        roughness: spec.isBud ? 0.42 : 0.34,
        metalness: 0.0,
        sheen: 0.7,
        sheenRoughness: 0.45,
        sheenColor: new THREE.Color("#FFEAF2"),
        clearcoat: 0.08,
        emissive: new THREE.Color(darkMode ? "#EB9CB8" : "#F6C2D5"),
        emissiveIntensity: darkMode ? 0.24 : 0.13,
        side: THREE.DoubleSide,
      }),
    [spec.tint, spec.isBud, darkMode],
  );

  useEffect(() => () => petalMat.dispose(), [petalMat]);

  useFrame((state, delta) => {
    const g = groupRef.current;
    if (!g) return;

    const dt = Math.min(delta, 0.05);
    const p = scrollRef.current;

    let target = 1;
    if (!forceFull) {
      const [r0, r1] = spec.range;
      const t = THREE.MathUtils.clamp((p - r0) / Math.max(0.001, r1 - r0), 0, 1);
      const eased = t * t * (3 - 2 * t);
      const start = spec.startOpen ?? 0;
      target = THREE.MathUtils.lerp(start, 1, eased);
    }

    currentOpen.current = THREE.MathUtils.lerp(currentOpen.current, target, 1 - Math.exp(-dt * 4.5));
    const open = currentOpen.current;

    // Silky slow-wind breathing (strictly low frequency <= 0.9 rad/s, zero jitter/shaking)
    const tSec = state.clock.elapsedTime;
    const w = windRef.current;
    const swayAmt = (0.025 + w.gust * 0.055 + Math.abs(w.cursorPush) * 0.04) * open;
    const slowTiltX = Math.sin(tSec * 0.72 + phase) * swayAmt;
    const slowTiltZ = Math.cos(tSec * 0.58 + phase * 1.15) * swayAmt;

    const s = Math.max(0.0001, open * spec.scale);
    g.scale.setScalar(s);
    g.visible = open > 0.015;
    g.rotation.set(
      spec.rot[0] + slowTiltX + (1 - open) * 0.3,
      spec.rot[1] + slowTiltZ * 0.5,
      spec.rot[2] + slowTiltZ,
    );
  });

  if (spec.isBud) {
    return (
      <group ref={groupRef} position={spec.pos} rotation={spec.rot}>
        <mesh geometry={stemGeo} material={calyxMat} position={[0, -0.14, 0]} />
        <mesh geometry={budGeo} material={petalMat} />
      </group>
    );
  }

  return (
    <group ref={groupRef} position={spec.pos} rotation={spec.rot}>
      {/* Delicate thin pedicel stem connecting blossom to twig */}
      <mesh geometry={stemGeo} material={calyxMat} position={[0, 0, -0.14]} rotation={[Math.PI / 2, 0, 0]} />

      {/* Five distinct, airy cupped sakura petals */}
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i * Math.PI * 2) / 5;
        return (
          <group key={i} rotation={[0, 0, angle]}>
            <mesh
              geometry={petalGeo}
              material={petalMat}
              rotation={[0.32 + (i % 2) * 0.05, 0, 0]}
              position={[0, 0.05, 0]}
            />
          </group>
        );
      })}

      {/* Delicate crimson-plum stamens & warm golden-rose anthers */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const a = (i * Math.PI * 2) / 10 + 0.15;
        const r = 0.075;
        return (
          <group key={i} rotation={[0.42 * Math.sin(a), 0.42 * Math.cos(a), a]}>
            <mesh
              geometry={stamenGeo}
              material={stamenMat}
              position={[Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, 0.13]}
              rotation={[Math.PI / 2, 0, 0]}
            />
            <mesh
              geometry={antherGeo}
              material={antherMat}
              position={[Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45, 0.25]}
            />
          </group>
        );
      })}
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/* Graceful 3D Shedding Petals                                                */
/* -------------------------------------------------------------------------- */

interface ShedPetalState {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotVel: THREE.Vector3;
  scale: number;
  life: number;
  maxLife: number;
  seed: number;
}

const SHED_COUNT = 16;

function SheddingPetals3D({
  petalGeo,
  windRef,
  darkMode,
  spawnPoints,
}: {
  petalGeo: THREE.BufferGeometry;
  windRef: React.MutableRefObject<{ force: number; gust: number; flutter: number; cursorPush: number }>;
  darkMode: boolean;
  spawnPoints: [number, number, number][];
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const mat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#FFEBF2"),
        vertexColors: true,
        roughness: 0.35,
        sheen: 0.65,
        sheenColor: new THREE.Color("#FFFFFF"),
        emissive: new THREE.Color(darkMode ? "#EB9CB8" : "#F6C2D5"),
        emissiveIntensity: darkMode ? 0.25 : 0.13,
        side: THREE.DoubleSide,
      }),
    [darkMode],
  );

  useEffect(() => () => mat.dispose(), [mat]);

  const pool = useRef<ShedPetalState[]>(
    Array.from({ length: SHED_COUNT }, (_, i) => ({
      active: i < 4,
      pos: new THREE.Vector3(
        (Math.random() - 0.3) * 3.8,
        (Math.random() - 0.3) * 2.2,
        (Math.random() - 0.5) * 1.0,
      ),
      vel: new THREE.Vector3(-0.22 - Math.random() * 0.22, -0.18 - Math.random() * 0.18, 0),
      rot: new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      rotVel: new THREE.Vector3(
        (Math.random() - 0.5) * 1.1,
        (Math.random() - 0.5) * 1.1,
        (Math.random() - 0.5) * 1.1,
      ),
      scale: 0.13 + Math.random() * 0.08,
      life: Math.random() * 4,
      maxLife: 6 + Math.random() * 3.5,
      seed: Math.random() * 100,
    })),
  );

  const spawnCooldown = useRef(0);

  useFrame((state, delta) => {
    const inst = meshRef.current;
    if (!inst) return;
    const dt = Math.min(delta, 0.05);
    const tSec = state.clock.elapsedTime;
    const w = windRef.current;

    spawnCooldown.current -= dt;
    const spawnInterval = Math.max(0.32, 1.3 - w.gust * 0.72 - Math.abs(w.cursorPush) * 0.35);

    if (spawnCooldown.current <= 0) {
      const slot = pool.current.find((p) => !p.active);
      if (slot) {
        const origin = spawnPoints[Math.floor(Math.random() * spawnPoints.length)];
        slot.active = true;
        slot.pos.set(
          origin[0] + (Math.random() - 0.5) * 0.4,
          origin[1] + (Math.random() - 0.5) * 0.3,
          origin[2] + (Math.random() - 0.5) * 0.25,
        );
        slot.vel.set(
          -0.25 - w.force * 0.42 - Math.random() * 0.2,
          -0.14 - Math.random() * 0.18,
          (Math.random() - 0.5) * 0.2,
        );
        slot.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
        slot.scale = 0.12 + Math.random() * 0.08;
        slot.life = 0;
        slot.maxLife = 5.8 + Math.random() * 3.2;
      }
      spawnCooldown.current = spawnInterval;
    }

    for (let i = 0; i < SHED_COUNT; i++) {
      const p = pool.current[i];
      if (!p.active) {
        dummy.position.set(0, -50, 0);
        dummy.scale.setScalar(0.0001);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        continue;
      }

      p.life += dt;
      if (p.life > p.maxLife || p.pos.y < -4.2 || p.pos.x < -6.5) {
        p.active = false;
        dummy.scale.setScalar(0.0001);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        continue;
      }

      const sway = Math.sin(tSec * 1.15 + p.seed) * 0.28;
      p.vel.x = THREE.MathUtils.lerp(p.vel.x, -0.24 - w.force * 0.62 + sway * 0.2, dt * 1.5);
      p.vel.y = THREE.MathUtils.lerp(p.vel.y, -0.22 + Math.cos(tSec * 1.05 + p.seed) * 0.1, dt * 1.4);

      p.pos.addScaledVector(p.vel, dt);
      p.rot.x += p.rotVel.x * dt * (1 + w.gust * 0.7);
      p.rot.y += p.rotVel.y * dt * (1 + w.gust * 0.7);
      p.rot.z += p.rotVel.z * dt;

      const fadeIn = Math.min(1, p.life / 0.35);
      const fadeOut = Math.min(1, (p.maxLife - p.life) / 0.85);
      const s = p.scale * fadeIn * fadeOut;

      dummy.position.copy(p.pos);
      dummy.rotation.copy(p.rot);
      dummy.scale.setScalar(Math.max(0.0001, s));
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }

    inst.instanceMatrix.needsUpdate = true;
  });

  return <instancedMesh ref={meshRef} args={[petalGeo, mat, SHED_COUNT]} frustumCulled={false} />;
}

/* -------------------------------------------------------------------------- */
/* Complete 3D Cherry Blossom Bough Scene                                     */
/* -------------------------------------------------------------------------- */

function SakuraBoughScene({
  forceFull,
  darkMode,
  reducedMotion,
}: {
  forceFull: boolean;
  darkMode: boolean;
  reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const subRefs = useRef<(THREE.Group | null)[]>([]);
  const scrollRef = useRef(0);
  const smoothScrollRef = useRef(0);
  const scrollSlipstreamRef = useRef(0);
  const windRef = useRef({ force: 0, gust: 0, flutter: 0, cursorPush: 0 });
  const cursorTarget = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRef.current = THREE.MathUtils.clamp(window.scrollY / max, 0, 1);
    };
    updateScroll();

    let lastX = 0;
    let lastY = 0;
    let lastTime = 0;

    const onMouseMove = (e: MouseEvent) => {
      if (reducedMotion) return;
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      lastTime = now;

      const inTreeZone = e.clientX > window.innerWidth * 0.48 && e.clientY < window.innerHeight * 0.68;
      if (inTreeZone) {
        const speed = Math.min(1.4, Math.hypot(dx, dy) / dt);
        cursorTarget.current = THREE.MathUtils.clamp(
          cursorTarget.current + (dx / dt) * 0.18,
          -0.85,
          0.85,
        );
        if (speed > 0.95) {
          triggerSpringGust(speed * 0.18);
        }
      }
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [reducedMotion]);

  const resources = useMemo(() => {
    const { map, bumpMap } = createCherryBarkTextures(darkMode);
    const barkMat = new THREE.MeshStandardMaterial({
      map,
      bumpMap,
      bumpScale: 0.04,
      roughness: 0.8,
      metalness: 0.03,
    });
    const mainGeo = createTaperedBranchGeometry(MAIN_BOUGH_POINTS, 0.16, 0.024, 36, 10);
    const subGeos = SUB_BRANCHES.map((b) =>
      createTaperedBranchGeometry(b.points, b.rStart, b.rEnd, 22, 8),
    );
    const petalGeo = createSakuraPetalGeometry();
    const budGeo = createCherryBudGeometry();
    const stemGeo = new THREE.CylinderGeometry(0.015, 0.012, 0.28, 5);
    const stamenGeo = new THREE.CylinderGeometry(0.008, 0.006, 0.24, 4);
    const antherGeo = new THREE.SphereGeometry(0.022, 6, 5);

    const stamenMat = new THREE.MeshStandardMaterial({ color: "#913656", roughness: 0.55 });
    const antherMat = new THREE.MeshStandardMaterial({
      color: "#EBB08E",
      emissive: "#D88966",
      emissiveIntensity: 0.28,
      roughness: 0.4,
    });
    const calyxMat = new THREE.MeshStandardMaterial({ color: "#683346", roughness: 0.75 });

    return {
      map,
      bumpMap,
      barkMat,
      mainGeo,
      subGeos,
      petalGeo,
      budGeo,
      stemGeo,
      stamenGeo,
      antherGeo,
      stamenMat,
      antherMat,
      calyxMat,
    };
  }, [darkMode]);

  useEffect(() => {
    return () => {
      resources.map.dispose();
      resources.bumpMap.dispose();
      resources.barkMat.dispose();
      resources.mainGeo.dispose();
      resources.subGeos.forEach((g) => g.dispose());
      resources.petalGeo.dispose();
      resources.budGeo.dispose();
      resources.stemGeo.dispose();
      resources.stamenGeo.dispose();
      resources.antherGeo.dispose();
      resources.stamenMat.dispose();
      resources.antherMat.dispose();
      resources.calyxMat.dispose();
    };
  }, [resources]);

  const spawnPoints = useMemo<[number, number, number][]>(() => {
    const pts: [number, number, number][] = MAIN_BOUGH_FLOWERS.map((f) => f.pos);
    for (const b of SUB_BRANCHES) {
      for (const f of b.flowers) {
        pts.push([b.pivot[0] + f.pos[0], b.pivot[1] + f.pos[1], b.pivot[2] + f.pos[2]]);
      }
    }
    return pts;
  }, []);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    const tSec = state.clock.elapsedTime;

    const sample = sampleWindField(tSec);

    // Smooth, frame-rate independent scroll damping (zero React re-renders)
    const prevSmooth = smoothScrollRef.current;
    const rawScroll = scrollRef.current;
    smoothScrollRef.current = THREE.MathUtils.lerp(
      prevSmooth,
      rawScroll,
      1 - Math.exp(-dt * 4.2),
    );
    const s = smoothScrollRef.current;

    // Gentle aerodynamic slipstream from active scrolling (bows twigs softly with scroll)
    const scrollDelta = (s - prevSmooth) / Math.max(0.008, dt);
    const targetSlip = THREE.MathUtils.clamp(scrollDelta * 1.4, -0.75, 0.75);
    scrollSlipstreamRef.current = THREE.MathUtils.lerp(
      scrollSlipstreamRef.current,
      targetSlip,
      1 - Math.exp(-dt * 3.5),
    );

    // Silky smooth inertia — zero jerky snaps
    cursorTarget.current *= Math.exp(-dt * 1.6);
    windRef.current.cursorPush = THREE.MathUtils.lerp(
      windRef.current.cursorPush,
      cursorTarget.current,
      1 - Math.exp(-dt * 2.6),
    );
    windRef.current.force = THREE.MathUtils.lerp(
      windRef.current.force,
      sample.force + Math.abs(scrollSlipstreamRef.current) * 0.45,
      1 - Math.exp(-dt * 2.8),
    );
    windRef.current.gust = THREE.MathUtils.lerp(
      windRef.current.gust,
      Math.min(1, sample.gust + Math.abs(scrollSlipstreamRef.current) * 0.35),
      1 - Math.exp(-dt * 2.2),
    );
    windRef.current.flutter = sample.flutter;

    const totalWind =
      windRef.current.force +
      windRef.current.cursorPush * 0.45 +
      scrollSlipstreamRef.current * 0.55;

    // Smoothstep 3D scroll keyframe choreography (Hero -> Mid-Scroll -> Deep -> Contact Mankai)
    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const p1 = smoothstep(0.0, 0.38, s); // Hero -> Research
    const p2 = smoothstep(0.38, 0.74, s); // Research -> Stack
    const p3 = smoothstep(0.74, 1.0, s); // Stack -> Contact Mankai

    const scrollRotY =
      THREE.MathUtils.lerp(0.0, -0.14, p1) +
      THREE.MathUtils.lerp(0.0, 0.24, p2) +
      THREE.MathUtils.lerp(0.0, -0.15, p3);
    const scrollRotX =
      THREE.MathUtils.lerp(0.0, 0.08, p1) +
      THREE.MathUtils.lerp(0.0, -0.13, p2) +
      THREE.MathUtils.lerp(0.0, 0.09, p3);
    const scrollPosY =
      0.25 +
      THREE.MathUtils.lerp(0.0, 0.14, p1) +
      THREE.MathUtils.lerp(0.0, -0.08, p2) +
      THREE.MathUtils.lerp(0.0, -0.12, p3);
    const scrollPosZ =
      THREE.MathUtils.lerp(0.0, -0.22, p1) +
      THREE.MathUtils.lerp(0.0, 0.34, p2) +
      THREE.MathUtils.lerp(0.0, 0.28, p3);

    // Main bough glides smoothly in 3D perspective + calm wind arcs while staying right-anchored
    if (rootRef.current) {
      rootRef.current.position.y = scrollPosY + Math.sin(tSec * 0.45) * 0.025;
      rootRef.current.position.z = scrollPosZ;
      rootRef.current.rotation.z = totalWind * 0.028;
      rootRef.current.rotation.y =
        scrollRotY + Math.sin(tSec * 0.28) * 0.02 + windRef.current.cursorPush * 0.02;
      rootRef.current.rotation.x =
        scrollRotX + Math.cos(tSec * 0.22) * 0.012 - scrollSlipstreamRef.current * 0.04;
    }

    // Warm rose rim backlight intensifies smoothly as visitor approaches dark plum Contact Mankai
    if (rimLightRef.current) {
      rimLightRef.current.intensity = THREE.MathUtils.lerp(
        darkMode ? 3.8 : 2.5,
        4.4,
        p3,
      );
    }

    // Articulated sub-branches glide smoothly with natural phase lag + scroll slipstream
    SUB_BRANCHES.forEach((b, idx) => {
      const grp = subRefs.current[idx];
      if (!grp) return;
      const slowWave = Math.sin(tSec * 0.72 + b.phase) * (0.014 + windRef.current.gust * 0.026);
      grp.rotation.z = (totalWind * 0.044 + slowWave) * b.flex;
      grp.rotation.x =
        (Math.cos(tSec * 0.55 + b.phase) * (0.01 + windRef.current.gust * 0.018) -
          scrollSlipstreamRef.current * 0.055) *
        b.flex;
    });
  });

  return (
    <>
      {/* 5-Light Museum Spring Sunlight Rig */}
      <ambientLight intensity={darkMode ? 0.58 : 0.88} color="#FFF5F8" />
      <directionalLight position={[4, 6, 7]} intensity={darkMode ? 2.1 : 2.3} color="#FFF1E7" />
      <directionalLight position={[-6, 3, 4]} intensity={darkMode ? 0.85 : 1.05} color="#E6EEFF" />
      <pointLight
        ref={rimLightRef}
        position={[2.5, 2.2, -3.5]}
        intensity={darkMode ? 3.8 : 2.5}
        color="#FFB8D0"
        distance={14}
      />
      <pointLight
        position={[-2.5, -1.5, 4.5]}
        intensity={darkMode ? 1.2 : 0.9}
        color="#FFE2EC"
        distance={12}
      />

      <group ref={rootRef} position={[0.45, 0.25, 0]}>
        <mesh geometry={resources.mainGeo} material={resources.barkMat} />

        {MAIN_BOUGH_FLOWERS.map((spec, idx) => (
          <SakuraFlower3D
            key={`main-${idx}`}
            spec={spec}
            petalGeo={resources.petalGeo}
            stamenGeo={resources.stamenGeo}
            antherGeo={resources.antherGeo}
            budGeo={resources.budGeo}
            stemGeo={resources.stemGeo}
            stamenMat={resources.stamenMat}
            antherMat={resources.antherMat}
            calyxMat={resources.calyxMat}
            forceFull={forceFull}
            scrollRef={scrollRef}
            windRef={windRef}
            darkMode={darkMode}
            phase={idx * 0.85}
          />
        ))}

        {SUB_BRANCHES.map((branch, bIdx) => (
          <group
            key={branch.id}
            ref={(el) => {
              subRefs.current[bIdx] = el;
            }}
            position={branch.pivot}
          >
            <mesh geometry={resources.subGeos[bIdx]} material={resources.barkMat} />
            {branch.flowers.map((spec, fIdx) => (
              <SakuraFlower3D
                key={`${branch.id}-${fIdx}`}
                spec={spec}
                petalGeo={resources.petalGeo}
                stamenGeo={resources.stamenGeo}
                antherGeo={resources.antherGeo}
                budGeo={resources.budGeo}
                stemGeo={resources.stemGeo}
                stamenMat={resources.stamenMat}
                antherMat={resources.antherMat}
                calyxMat={resources.calyxMat}
                forceFull={forceFull}
                scrollRef={scrollRef}
                windRef={windRef}
                darkMode={darkMode}
                phase={branch.phase + fIdx * 0.65}
              />
            ))}
          </group>
        ))}
      </group>

      {!reducedMotion && (
        <SheddingPetals3D
          petalGeo={resources.petalGeo}
          windRef={windRef}
          darkMode={darkMode}
          spawnPoints={spawnPoints}
        />
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Error Boundary + Public Canvas Wrapper                                     */
/* -------------------------------------------------------------------------- */

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export function Sakura3DCanvas({
  forceFull = false,
  darkMode = false,
  className = "",
  fallback,
}: {
  forceFull?: boolean;
  darkMode?: boolean;
  className?: string;
  fallback: ReactNode;
}) {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className={className} aria-hidden>
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0.3, 0.2, 6.2], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            stencil: false,
            depth: true,
            powerPreference: "high-performance",
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: darkMode ? 1.12 : 1.06,
          }}
          style={{
            width: "100%",
            height: "100%",
            pointerEvents: "none",
          }}
        >
          <SakuraBoughScene
            forceFull={forceFull}
            darkMode={darkMode}
            reducedMotion={reducedMotion}
          />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
