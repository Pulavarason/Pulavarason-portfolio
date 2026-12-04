"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import SafeCanvas from "./SafeCanvas";
import Studio from "./Studio";
import { useTheme } from "@/hooks/useTheme";

export type Shape = "knot" | "gem" | "ring";
type Props = { shape: Shape; wire: boolean; burst: number; onBurst: () => void };
const COUNT = 220;

function Toy({ shape, wire, burst, onBurst }: Props) {
  const theme = useTheme();
  const mesh = useRef<THREE.Mesh>(null), cloud = useRef<THREE.InstancedMesh>(null);
  const spin = useRef({ vx: 0.2, vy: 0.35, drag: false, x: 0, y: 0, moved: 0 });
  const energy = useRef(0), last = useRef(burst);
  const seeds = useMemo(() => Array.from({ length: COUNT }, () => ({
    dir: new THREE.Vector3().randomDirection(), r: 2 + Math.random() * 1.3, s: 0.012 + Math.random() * 0.025,
  })), []);
  const o = useMemo(() => new THREE.Object3D(), []);
  useFrame((state, dt) => {
    if (last.current !== burst) { last.current = burst; energy.current = 1; }
    energy.current = THREE.MathUtils.damp(energy.current, 0, 2.2, dt);
    const s = spin.current, m = mesh.current;
    if (m) {
      m.rotation.y += s.vy * dt; m.rotation.x += s.vx * dt;
      if (!s.drag) { s.vx = THREE.MathUtils.damp(s.vx, 0.15, 1, dt); s.vy = THREE.MathUtils.damp(s.vy, 0.3, 1, dt); }
      m.scale.setScalar(1 + energy.current * 0.18);
    }
    const px = state.pointer.x * state.viewport.width / 2, py = state.pointer.y * state.viewport.height / 2;
    const t = state.clock.elapsedTime * 0.12;
    seeds.forEach((p, i) => {
      o.position.copy(p.dir).multiplyScalar(p.r * (1 + energy.current * 1.2)).applyAxisAngle(THREE.Object3D.DEFAULT_UP, t);
      const dx = o.position.x - px, dy = o.position.y - py, d = Math.hypot(dx, dy);
      if (d < 1.1 && d > 0.001) { o.position.x += (dx / d) * (1.1 - d); o.position.y += (dy / d) * (1.1 - d); }
      o.scale.setScalar(p.s); o.updateMatrix();
      cloud.current?.setMatrixAt(i, o.matrix);
    });
    if (cloud.current) cloud.current.instanceMatrix.needsUpdate = true;
  });
  const end = () => { spin.current.drag = false; };
  return (
    <>
      <mesh ref={mesh}
        onPointerDown={(e) => { const s = spin.current; s.drag = true; s.x = e.clientX; s.y = e.clientY; s.moved = 0; (e.target as Element).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => {
          const s = spin.current; if (!s.drag) return;
          const dx = e.clientX - s.x, dy = e.clientY - s.y;
          s.vy = dx * 0.35; s.vx = dy * 0.35; s.moved += Math.abs(dx) + Math.abs(dy); s.x = e.clientX; s.y = e.clientY;
        }}
        onPointerUp={() => { if (spin.current.moved < 6) onBurst(); end(); }} onPointerCancel={end}>
        {shape === "knot" && <torusKnotGeometry args={[0.95, 0.32, 180, 28]} />}
        {shape === "gem" && <icosahedronGeometry args={[1.45, 0]} />}
        {shape === "ring" && <torusGeometry args={[1.2, 0.45, 32, 100]} />}
        <meshPhysicalMaterial color={theme === "dark" ? "#8f86ff" : "#5a7bff"} metalness={1} roughness={0.18} clearcoat={1} wireframe={wire} flatShading={shape === "gem"} key={`${shape}-${wire}`} />
      </mesh>
      <instancedMesh ref={cloud} args={[undefined, undefined, COUNT]} frustumCulled={false}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color={theme === "dark" ? "#c6c9ff" : "#30406f"} />
      </instancedMesh>
    </>
  );
}

export default function PlaygroundScene(props: Props) {
  const theme = useTheme();
  return (
    <SafeCanvas camera={7}>
      <Studio theme={theme} />
      <Toy {...props} />
    </SafeCanvas>
  );
}
