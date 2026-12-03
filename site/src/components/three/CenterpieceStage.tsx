import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

interface Props {
  model: string | null;
  accent: string;
  mode: "hologram" | "studio";
  reduced: boolean;
  active: boolean;
}

function Model({ url, accent, mode }: { url: string; accent: string; mode: Props["mode"] }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => scene.clone(true), [scene]);
  const originals = useRef(new Map<THREE.Mesh, THREE.Material | THREE.Material[]>());

  useEffect(() => {
    const holo = new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.55 });
    clone.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      if (!originals.current.has(m)) originals.current.set(m, m.material);
      m.material = mode === "hologram" ? holo : originals.current.get(m)!;
    });
    return () => holo.dispose();
  }, [clone, mode, accent]);

  // Fit any model to about 3 units tall
  const scale = useMemo(() => {
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    return 3 / Math.max(size.x, size.y, size.z, 0.001);
  }, [clone]);

  return (
    <Center>
      <primitive object={clone} scale={scale} />
    </Center>
  );
}

/** Procedural hologram shown until a room has a real model. */
function Sculpture({ accent, reduced }: { accent: string; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  const colour = useMemo(() => new THREE.Color(accent), [accent]);
  useFrame((state, dt) => {
    if (!g.current || reduced) return;
    g.current.rotation.y += dt * 0.25;
    g.current.children[1].rotation.x += dt * 0.4;
    g.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.08;
  });
  return (
    <group ref={g}>
      <mesh>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color={colour} wireframe transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh>
        <torusKnotGeometry args={[0.7, 0.16, 180, 20, 2, 3]} />
        <meshStandardMaterial color="#0b0f14" emissive={colour} emissiveIntensity={1.4} metalness={0.8} roughness={0.25} toneMapped={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[Math.PI / 2 + i * 0.5, i * 0.9, 0]}>
          <torusGeometry args={[2 + i * 0.25, 0.006, 8, 160]} />
          <meshBasicMaterial color={colour} transparent opacity={0.35} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function CenterpieceStage({ model, accent, mode, reduced, active }: Props) {
  return (
    <Canvas camera={{ position: [0, 1.2, 6], fov: 40 }} dpr={[1, 2]} frameloop={active ? "always" : "never"}>
      <color attach="background" args={["#06070A"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <spotLight position={[-4, 3, -3]} intensity={40} color={accent} angle={0.6} penumbra={1} />
      <spotLight position={[4, 2, -4]} intensity={25} color={accent} angle={0.6} penumbra={1} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.8, 0]}>
        <circleGeometry args={[2.6, 96]} />
        <meshStandardMaterial color="#0c0f14" metalness={0.7} roughness={0.4} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.79, 0]}>
        <ringGeometry args={[2.55, 2.62, 128]} />
        <meshBasicMaterial color={accent} toneMapped={false} />
      </mesh>
      <Suspense fallback={<Sculpture accent={accent} reduced={reduced} />}>
        {model ? <Model url={model} accent={accent} mode={mode} /> : <Sculpture accent={accent} reduced={reduced} />}
      </Suspense>
      <OrbitControls enablePan={false} minDistance={3.5} maxDistance={10} autoRotate={!reduced} autoRotateSpeed={0.8} enableDamping />
    </Canvas>
  );
}
