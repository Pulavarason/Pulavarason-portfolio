"use client";
import { Environment, Lightformer } from "@react-three/drei";
import type { Theme } from "@/hooks/useTheme";
/** Procedural environment map: reflections without downloading an HDR file. */
export default function Studio({ theme }: { theme: Theme }) {
  const dark = theme === "dark";
  return (
    <>
      <ambientLight intensity={dark ? 0.25 : 1} />
      <directionalLight position={[4, 5, 4]} intensity={dark ? 1.4 : 2} />
      <pointLight position={[-4, -2, 2]} intensity={30} color={dark ? "#6d5dfc" : "#3567ff"} />
      <Environment key={theme} resolution={256} frames={1}>
        <color attach="background" args={[dark ? "#1c1d2a" : "#8d93a6"]} />
        <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={dark ? 5 : 2} color="#4f7cff" position={[-5, 0, 1]} scale={[1, 6, 1]} />
        <Lightformer form="rect" intensity={dark ? 4 : 1.5} color="#a56bff" position={[5, -1, 0]} scale={[1, 5, 1]} />
        <Lightformer form="rect" intensity={dark ? 1.6 : 3} color="#dfe3ff" position={[-3, 2, 5]} scale={[1.2, 5, 1]} />
        <Lightformer form="rect" intensity={dark ? 1 : 2} position={[3, -3, 4]} scale={[6, 0.8, 1]} />
        <Lightformer form="rect" intensity={1} color={dark ? "#3b2f8f" : "#1d2340"} position={[2, 0, -5]} scale={[10, 3, 1]} />
        <Lightformer form="ring" intensity={2} position={[1, 1, 6]} scale={2} />
      </Environment>
    </>
  );
}
