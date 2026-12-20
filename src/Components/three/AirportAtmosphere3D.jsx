import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * Lightweight transparent WebGL atmospheric overlay layered over the
 * coastal highway SUV hero photograph. Theme-aware for light & dark modes.
 */
const AtmosphericShimmer = ({ theme }) => {
  const groupRef = useRef();
  const isLight = theme === "light";

  const horizonGeo = useMemo(() => new THREE.PlaneGeometry(18, 4.5, 1, 1), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const tx = state.pointer.x * 0.42;
    const ty = state.pointer.y * 0.2;
    groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, tx, 2.2, delta);
    groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, ty, 2.2, delta);
  });

  return (
    <group ref={groupRef}>
      <Sparkles
        count={28}
        scale={[14, 5, 4]}
        position={[0.6, 0.3, -1]}
        size={isLight ? 2.1 : 2.5}
        speed={0.2}
        opacity={isLight ? 0.32 : 0.4}
        color={isLight ? "#fef3c7" : "#fcd34d"}
      />
      <Sparkles
        count={18}
        scale={[16, 4.5, 5]}
        position={[0, 1.8, -2]}
        size={1.7}
        speed={0.14}
        opacity={isLight ? 0.24 : 0.28}
        color="#7dd3fc"
      />
      <mesh geometry={horizonGeo} position={[0, -1.65, -2.5]}>
        <meshBasicMaterial
          color={isLight ? "#38bdf8" : "#f59e0b"}
          transparent
          opacity={isLight ? 0.025 : 0.03}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
};

const AirportAtmosphere3D = ({ theme = "dark" }) => {
  return (
    <div className="airport-canvas-layer" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <AtmosphericShimmer theme={theme} />
      </Canvas>
    </div>
  );
};

export default AirportAtmosphere3D;
