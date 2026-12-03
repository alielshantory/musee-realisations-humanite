import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import * as THREE from "three";
import type { Room } from "../../lib/types";

interface Props {
  rooms: Room[];
  lang: "fr" | "en";
  reduced: boolean;
  onEnter: (id: string) => void;
}

const R = 5.6;

/** Room name drawn into a texture on a camera-facing sprite: no extra React roots, works offline. */
function Label({ text, colour, dim }: { text: string; colour: string; dim: boolean }) {
  const canvas = useMemo(() => Object.assign(document.createElement("canvas"), { width: 512, height: 128 }), []);
  const texture = useMemo(() => {
    const tx = new THREE.CanvasTexture(canvas);
    tx.colorSpace = THREE.SRGBColorSpace;
    tx.anisotropy = 4;
    return tx;
  }, [canvas]);

  useEffect(() => {
    const draw = () => {
      const g = canvas.getContext("2d");
      if (!g) return;
      g.clearRect(0, 0, canvas.width, canvas.height);
      g.font = '700 54px "Space Grotesk", system-ui, sans-serif';
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.shadowColor = colour;
      g.shadowBlur = 22;
      g.fillStyle = colour;
      g.globalAlpha = dim ? 0.55 : 1;
      g.fillText(text, canvas.width / 2, canvas.height / 2);
      texture.needsUpdate = true;
    };
    draw();
    document.fonts?.ready.then(draw); // redraw once the self-hosted font has loaded
  }, [canvas, texture, text, colour, dim]);

  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <sprite position={[0, -0.35, 0]} scale={[2.4, 0.6, 1]} renderOrder={10}>
      <spriteMaterial map={texture} transparent depthWrite={false} depthTest={false} toneMapped={false} />
    </sprite>
  );
}

function Portal({ room, label, angle, active, dim, onHover, onPick }: {
  room: Room; label: string; angle: number; active: boolean; dim: boolean;
  onHover: (id: string | null) => void; onPick: (id: string, pos: THREE.Vector3) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const colour = useMemo(() => new THREE.Color(room.accent), [room.accent]);
  const pos = useMemo(() => new THREE.Vector3(Math.sin(angle) * R, 0, Math.cos(angle) * R), [angle]);

  useFrame((_, dt) => {
    if (!ref.current) return;
    const target = active ? 1.18 : 1;
    const s = THREE.MathUtils.damp(ref.current.scale.x, target, 6, dt);
    ref.current.scale.setScalar(s);
  });

  const glow = dim ? 0.35 : active ? 3.2 : 1.6;
  return (
    <group
      ref={ref}
      position={pos}
      rotation={[0, angle, 0]}
      onPointerOver={(e) => { e.stopPropagation(); onHover(room.id); document.body.style.cursor = "pointer"; }}
      onPointerOut={() => { onHover(null); document.body.style.cursor = ""; }}
      onClick={(e) => {
        e.stopPropagation();
        const world = new THREE.Vector3();
        ref.current?.getWorldPosition(world);
        onPick(room.id, world);
      }}
    >
      <mesh position={[0, 1.3, 0]}>
        <torusGeometry args={[1, 0.045, 16, 96]} />
        <meshStandardMaterial color={colour} emissive={colour} emissiveIntensity={glow} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.3, 0]}>
        <torusGeometry args={[1.18, 0.008, 8, 96]} />
        <meshBasicMaterial color={colour} transparent opacity={dim ? 0.15 : 0.45} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.3, -0.01]}>
        <circleGeometry args={[0.98, 64]} />
        <meshBasicMaterial color={colour} transparent opacity={active ? 0.22 : dim ? 0.03 : 0.08} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.6, 0.75, 0.3, 48]} />
        <meshStandardMaterial color="#0d1016" metalness={0.6} roughness={0.35} emissive={colour} emissiveIntensity={dim ? 0.02 : 0.12} />
      </mesh>
      <Label text={label} colour={room.accent} dim={dim} />
    </group>
  );
}

function Scene({ rooms, reduced, onEnter, lang }: Props) {
  const ring = useRef<THREE.Group>(null);
  const [hover, setHover] = useState<string | null>(null);
  const flight = useRef<{ to: THREE.Vector3; look: THREE.Vector3; id: string; t: number } | null>(null);
  const { camera } = useThree();
  const look = useRef(new THREE.Vector3(0, 1, 0));

  useFrame((_, dt) => {
    if (ring.current && !flight.current && !reduced) ring.current.rotation.y += dt * (hover ? 0.02 : 0.09);
    const f = flight.current;
    if (f) {
      f.t += dt;
      camera.position.lerp(f.to, 1 - Math.exp(-dt * 3.2));
      look.current.lerp(f.look, 1 - Math.exp(-dt * 4));
      camera.lookAt(look.current);
      if (f.t > 0.95) {
        flight.current = null;
        onEnter(f.id);
      }
    } else {
      camera.lookAt(look.current);
    }
  });

  const pick = (id: string, world: THREE.Vector3) => {
    if (reduced) return onEnter(id);
    const portal = world.clone().add(new THREE.Vector3(0, 1.3, 0));
    const dir = portal.clone().setY(0).normalize();
    flight.current = { id, t: 0, to: portal.clone().add(dir.multiplyScalar(0.4)), look: portal.clone().add(dir.multiplyScalar(4)) };
  };

  return (
    <>
      <color attach="background" args={["#06070A"]} />
      <fog attach="fog" args={["#06070A", 9, 24]} />
      <ambientLight intensity={0.35} />
      <pointLight position={[0, 6, 0]} intensity={30} color="#9fb4ff" />
      <Stars radius={60} depth={30} count={reduced ? 800 : 2500} factor={3} saturation={0} fade speed={reduced ? 0 : 0.6} />
      <gridHelper args={[60, 60, "#1b2230", "#11161f"]} position={[0, 0, 0]} />
      <group ref={ring}>
        {rooms.map((r, i) => (
          <Portal
            key={r.id}
            room={r}
            label={lang === "fr" ? r.name_fr : r.name_en}
            angle={(i / rooms.length) * Math.PI * 2}
            active={hover === r.id}
            dim={!r.hasData}
            onHover={setHover}
            onPick={pick}
          />
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <ringGeometry args={[R - 0.05, R + 0.05, 128]} />
        <meshBasicMaterial color="#00F0FF" transparent opacity={0.25} toneMapped={false} />
      </mesh>
    </>
  );
}

export default function PortalRing(props: Props) {
  return (
    <Canvas camera={{ position: [0, 3.6, 12.5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <Scene {...props} />
    </Canvas>
  );
}
