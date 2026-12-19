"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";

const parts = [
  { name: "Battery Connector", section: "Power", position: [-4,0.4,2] as [number,number,number], size: [1.1,0.4,0.7] as [number,number,number], color: "#55bd86" },
  { name: "USB Port", section: "Charging", position: [-4, 0.35, 0] as [number,number,number], size: [1.3,0.45,0.8] as [number,number,number], color: "#a7b4c4" },
  { name: "Fuse", section: "Charging", position: [-2.5,0.35,0] as [number,number,number], size: [0.7,0.3,0.5] as [number,number,number], color: "#e6b84c" },
  { name: "Charging IC", section: "Charging", position: [-1,0.4,0] as [number,number,number], size: [1.1,0.4,1] as [number,number,number], color: "#3aa6d0" },
  { name: "PMIC", section: "Power", position: [1,0.4,0] as [number,number,number], size: [1.2,0.4,1.1] as [number,number,number], color: "#d36b42" },
  { name: "Display IC", section: "Display", position: [3.3,0.35,1.5] as [number,number,number], size: [1,0.35,0.8] as [number,number,number], color: "#9b70d6" },
  { name: "Audio IC", section: "Audio", position: [3.4,0.35,-1.4] as [number,number,number], size: [0.9,0.35,0.8] as [number,number,number], color: "#43a88c" },
  { name: "RF Section", section: "Network / RF", position: [1,0.35,-2] as [number,number,number], size: [1.4,0.35,0.8] as [number,number,number], color: "#4c91d0" },
  { name: "CPU", section: "CPU", position: [0,0.45,1.5] as [number,number,number], size: [1.7,0.45,1.5] as [number,number,number], color: "#d5a33c" },
  { name: "RAM", section: "Memory", position: [-1.8,0.35,2] as [number,number,number], size: [1.3,0.35,0.9] as [number,number,number], color: "#7189bc" },
  { name: "Backlight Driver", section: "Backlight", position: [3.5,0.35,2.3] as [number,number,number], size: [1.1,0.35,0.7] as [number,number,number], color: "#d4a6e8" },
  { name: "Backlight Coil", section: "Backlight", position: [4.5,0.35,2.3] as [number,number,number], size: [0.6,0.3,0.5] as [number,number,number], color: "#e6b84c" },
];

function Board({ selected, onSelect, exploded, section }: {
  selected: string;
  onSelect: (name: string) => void;
  exploded: boolean;
  section: string;
}) {
  return (
    <group>
      <mesh position={[0,0,0]}>
        <boxGeometry args={[10,0.25,6]} />
        <meshStandardMaterial color="#07534c" metalness={0.35} roughness={0.55} />
      </mesh>

      {parts.filter(part => section === "All" || part.section === section).map((part, index) => {
        const position: [number,number,number] = [
          part.position[0],
          part.position[1] + (exploded ? 0.5 + index * 0.12 : 0),
          part.position[2],
        ];
        const active = selected === part.name;
        return (
          <group key={part.name} position={position}>
            <mesh
              onClick={(event) => {
                event.stopPropagation();
                onSelect(part.name);
              }}
              castShadow
            >
              <boxGeometry args={part.size} />
              <meshStandardMaterial
                color={active ? "#28e8ff" : part.color}
                metalness={0.55}
                roughness={0.3}
                emissive={active ? "#087c91" : "#000000"}
                emissiveIntensity={active ? 0.7 : 0}
              />
            </mesh>
            <Html center distanceFactor={11} style={{ pointerEvents: "none" }}>
              <div style={{
                color: "white",
                background: "#071522dd",
                border: active ? "1px solid #28e8ff" : "1px solid #66818c",
                borderRadius: 4,
                padding: "2px 5px",
                fontSize: 9,
                whiteSpace: "nowrap"
              }}>
                {part.name}
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

export default function BoardScene({
  selected,
  onSelect,
  exploded = false,
  section = "All",
}: {
  selected: string;
  onSelect: (name: string) => void;
  exploded?: boolean;
  section?: string;
}) {
  return (
    <div style={{ width: "100%", height: 440, background: "#061321", borderRadius: 14, overflow: "hidden" }}>
      <Canvas camera={{ position: [9,8,10], fov: 42 }} dpr={[1,1.5]}>
        <color attach="background" args={["#061321"]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[5,10,5]} intensity={2} />
        <pointLight position={[-5,5,-5]} intensity={1} color="#27d8e8" />
        <Board selected={selected} onSelect={onSelect} exploded={exploded} section={section} />
        <gridHelper args={[14,14,"#24505c","#16313c"]} position={[0,-0.3,0]} />
        <OrbitControls makeDefault enableDamping minDistance={7} maxDistance={22} />
      </Canvas>
    </div>
  );
}
