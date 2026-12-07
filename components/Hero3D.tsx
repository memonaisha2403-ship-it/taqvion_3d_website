"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";
function Logo() {
  const g = useRef<THREE.Group>(null!);
  const tShape = useMemo(() => { const s = new THREE.Shape(); [[-1.5,1.4],[1.2,1.4],[.85,.95],[0,.95],[0,-1.2],[-.6,-1.2],[-.6,.95],[-1.5,.95]].forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y)); return s; }, []);
  useFrame(({ pointer }) => { g.current.rotation.y = THREE.MathUtils.lerp(g.current.rotation.y, pointer.x * 0.7, 0.05); g.current.rotation.x = THREE.MathUtils.lerp(g.current.rotation.x, -pointer.y * 0.4, 0.05); });
  return (
    <Float speed={1.6} floatIntensity={1.2}>
      <group ref={g}>
        <mesh position={[-0.3, 0, 0]}><extrudeGeometry args={[tShape, { depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06 }]} /><meshPhysicalMaterial color="#fff" roughness={0.15} metalness={0.5} clearcoat={1} /></mesh>
        <mesh position={[1.1, 0.1, 0.25]}><torusGeometry args={[0.9, 0.3, 32, 96]} /><meshPhysicalMaterial color="#08D9EE" emissive="#08D9EE" emissiveIntensity={0.7} roughness={0.2} clearcoat={1} /></mesh>
        <mesh position={[1.4, -0.85, 0.25]} rotation={[0, 0, -0.75]}><boxGeometry args={[1.2, 0.5, 0.5]} /><meshPhysicalMaterial color="#08D9EE" emissive="#08D9EE" emissiveIntensity={0.7} /></mesh>
      </group>
    </Float>
  );
}
function Ring({ r, s }: { r: number; s: number }) {
  const m = useRef<THREE.Mesh>(null!); useFrame((_, d) => (m.current.rotation.z += d * s));
  return <mesh ref={m} rotation={[1.2, 0, 0]}><torusGeometry args={[r, 0.012, 16, 200]} /><meshBasicMaterial color="#08D9EE" transparent opacity={0.6} /></mesh>;
}
export default function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.6]}>
      <ambientLight intensity={0.5} /><pointLight position={[5, 5, 5]} intensity={80} color="#08D9EE" /><pointLight position={[-5, -3, 4]} intensity={60} color="#087BFF" />
      <Logo /><Ring r={3.2} s={0.25} /><Ring r={4} s={-0.15} />
      <Sparkles count={80} scale={10} size={2.5} speed={0.4} color="#08D9EE" />
    </Canvas>
  );
}
