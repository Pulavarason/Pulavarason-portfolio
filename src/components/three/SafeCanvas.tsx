"use client";
import { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

class Boundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

/** WebGL check, error fallback, and pausing while off screen. */
export default function SafeCanvas({ children, camera = 6 }: { children: React.ReactNode; camera?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ok, setOk] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(true);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const gl = document.createElement("canvas").getContext("webgl2");
    setOk(!!gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    setStill(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const fallback = <div className="orb-fallback" role="img" aria-label="Abstract metallic orb" />;
  return (
    <div ref={ref} className="absolute inset-0">
      {ok === false && fallback}
      {ok && (
        <Boundary fallback={fallback}>
          <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, camera], fov: 40 }} gl={{ antialias: true, alpha: true }}
            frameloop={!visible ? "never" : still ? "demand" : "always"}
            eventSource={typeof document !== "undefined" ? ref.current ?? undefined : undefined}>
            {children}
          </Canvas>
        </Boundary>
      )}
    </div>
  );
}
