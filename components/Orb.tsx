"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import type { Mesh, Group } from "three";

function Blob() {
  const mesh = useRef<Mesh>(null);
  const rig = useRef<Group>(null);
  useFrame((state, dt) => {
    if (mesh.current) mesh.current.rotation.y += dt * 0.15;
    if (rig.current) {
      rig.current.rotation.y += (state.pointer.x * 0.5 - rig.current.rotation.y) * 0.05;
      rig.current.rotation.x += (-state.pointer.y * 0.3 - rig.current.rotation.x) * 0.05;
    }
  });
  return (
    <group ref={rig}>
      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={mesh}>
          <icosahedronGeometry args={[1.55, 64]} />
          <MeshDistortMaterial color="#ff5a1f" roughness={0.12} metalness={0.55} distort={0.38} speed={1.6} envMapIntensity={1.2} />
        </mesh>
      </Float>
      <Float speed={2.2} floatIntensity={2}>
        <mesh position={[2.1, 1.1, -0.4]}>
          <torusGeometry args={[0.32, 0.11, 32, 64]} />
          <meshStandardMaterial color="#f4efe7" roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>
      <Float speed={1.8} floatIntensity={2.4}>
        <mesh position={[-2.0, -1.2, 0.3]} rotation={[0.6, 0.4, 0]}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial color="#1a1a1b" roughness={0.3} metalness={0.9} />
        </mesh>
      </Float>
      <Sparkles count={40} scale={5} size={2.2} speed={0.4} color="#ffb27a" />
    </group>
  );
}

export default function Orb() {
  return (
    <Canvas camera={{ position: [0, 0, 5.4], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} color="#ffd9c2" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#ff4d12" />
      <Blob />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -4]} scale={[10, 2, 1]} color="#ffffff" />
        <Lightformer form="rect" intensity={4} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#ff7a1a" />
        <Lightformer form="ring" intensity={2} position={[4, 1, 3]} scale={2} color="#f4efe7" />
      </Environment>
    </Canvas>
  );
}
