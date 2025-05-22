"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// ✅ Shader Component with OES_texture_float
export default function ShaderPlane() {
  return (
    <Canvas>
      <ambientLight />
      <ShaderMesh />
    </Canvas>
  );
}

function ShaderMesh() {
  const ref = useRef<THREE.Mesh>(null);
  const { gl } = useThree();

  // ✅ Enable OES_texture_float for precision
  useEffect(() => {
    gl.extensions.get("OES_texture_float");
  }, [gl]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    (ref.current.material as THREE.ShaderMaterial).uniforms.u_time.value =
      clock.getElapsedTime();
  });

  // ✅ Custom Shader Material
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        u_time: { value: 0.0 },
        u_resolution: {
          value: new THREE.Vector2(window.innerWidth, window.innerHeight),
        },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        precision highp float;
        varying vec2 vUv;
        uniform float u_time;
        void main() {
          vec3 color = vec3(sin(u_time + vUv.x), cos(u_time + vUv.y), 0.5);
          gl_FragColor = vec4(color, 1.0);
        }
      `,
      transparent: true,
    });
  }, []);

  return (
    <mesh ref={ref}>
      <planeGeometry args={[2, 2]} />
      <primitive object={shaderMaterial} attach="material" />
    </mesh>
  );
}
