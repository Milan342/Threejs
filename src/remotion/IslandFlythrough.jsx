import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { actorPositions, animalFocus, grassTufts } from '../sceneDetails';

const trees = [
  [3.7, 2.8, 1],
  [4.7, 2, 0.75],
  [4.8, 3.5, 0.85],
  [-0.5, 4.2, 0.7],
  [5, -1.1, 0.8],
];

const mountains = [
  [2.9, -2.1, 4.8, 2.2, '#64748b'],
  [4.2, 0.2, 3.5, 1.7, '#78716c'],
  [1.1, -3.7, 3.1, 1.5, '#57534e'],
];

const rocks = [
  [-4.4, -1.5, 1.1],
  [-0.8, 2.5, 0.65],
  [3.4, 3.8, 0.55],
  [4.8, -1.6, 0.8],
];

const clouds = [
  [-8, 7, -5, 1.2],
  [8, 9, -8, 0.9],
  [5, 6.5, 7, 0.7],
];

const FacetedMaterial = ({ color, ...props }) => (
  <meshStandardMaterial color={color} flatShading roughness={0.8} {...props} />
);

const Mountain = ({ x, z, height, radius, color }) => (
  <group position={[x, 0.7, z]}>
    <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
      <coneGeometry args={[radius, height, 7]} />
      <FacetedMaterial color={color} />
    </mesh>
    <mesh position={[0, height - height * 0.14, 0]} castShadow>
      <coneGeometry args={[radius * 0.38, height * 0.28, 7]} />
      <FacetedMaterial color="#f8fafc" />
    </mesh>
  </group>
);

const Tree = ({ x, z, scale }) => (
  <group position={[x, 0.2, z]} scale={scale}>
    <mesh position={[0, 1.25, 0]} castShadow>
      <cylinderGeometry args={[0.11, 0.16, 1.1, 7]} />
      <FacetedMaterial color="#78350f" />
    </mesh>
    <mesh position={[0, 2.05, 0]} castShadow>
      <coneGeometry args={[0.75, 1.45, 7]} />
      <FacetedMaterial color="#15803d" />
    </mesh>
    <mesh position={[0, 2.85, 0]} castShadow>
      <coneGeometry args={[0.52, 1.15, 7]} />
      <FacetedMaterial color="#22c55e" />
    </mesh>
  </group>
);

const GrassTuft = ({ x, z, scale, seconds, index }) => (
  <group
    position={[x, 0.72, z]}
    rotation={[0, 0, Math.sin(seconds * 1.8 + index) * 0.1]}
    scale={scale}
  >
    {[
      [-0.1, 0, -0.25],
      [0.08, 0.04, 0.2],
      [0, -0.08, 0.05],
    ].map(([offsetX, offsetZ, lean], bladeIndex) => (
      <mesh
        key={bladeIndex}
        position={[offsetX, 0.22, offsetZ]}
        rotation={[0, 0, lean]}
      >
        <coneGeometry args={[0.07, 0.48, 4]} />
        <FacetedMaterial color={index % 2 === 0 ? '#4d7c0f' : '#3f6212'} />
      </mesh>
    ))}
  </group>
);

const Explorer = ({ seconds }) => (
  <group
    position={[
      actorPositions.explorer[0],
      actorPositions.explorer[1] + Math.sin(seconds * 2) * 0.025,
      actorPositions.explorer[2],
    ]}
  >
    <mesh position={[0, 0.88, 0]}>
      <cylinderGeometry args={[0.16, 0.22, 0.62, 6]} />
      <FacetedMaterial color="#2563eb" />
    </mesh>
    <mesh position={[0, 1.38, 0]}>
      <icosahedronGeometry args={[0.21, 0]} />
      <FacetedMaterial color="#f1c27d" />
    </mesh>
    {[-1, 1].map((side) => (
      <mesh key={side} position={[side * 0.12, 0.25, 0]}>
        <cylinderGeometry args={[0.065, 0.075, 0.4, 5]} />
        <FacetedMaterial color="#1f2937" />
      </mesh>
    ))}
    <group
      position={[0.18, 1.12, 0]}
      rotation={[0, 0, 0.8 + Math.sin(seconds * 4) * 0.35]}
    >
      <mesh position={[0.1, -0.17, 0]} rotation={[0, 0, -0.5]}>
        <cylinderGeometry args={[0.055, 0.07, 0.42, 5]} />
        <FacetedMaterial color="#f1c27d" />
      </mesh>
      <mesh position={[0.2, -0.36, 0]}>
        <icosahedronGeometry args={[0.075, 0]} />
        <FacetedMaterial color="#f1c27d" />
      </mesh>
    </group>
    <mesh position={[-0.25, 0.91, 0]} rotation={[0, 0, 0.65]}>
      <cylinderGeometry args={[0.055, 0.07, 0.42, 5]} />
      <FacetedMaterial color="#f1c27d" />
    </mesh>
  </group>
);

const Sheep = ({ seconds }) => (
  <group
    position={[
      actorPositions.sheep[0],
      actorPositions.sheep[1] + Math.sin(seconds * 1.6) * 0.025,
      actorPositions.sheep[2],
    ]}
  >
    <mesh position={[0, 0.5, 0]} scale={[1.15, 0.8, 0.8]}>
      <dodecahedronGeometry args={[0.48, 0]} />
      <FacetedMaterial color="#f8fafc" />
    </mesh>
    <group position={[0.42, 0.62, 0]} rotation={[0, 0, 0.12 + Math.sin(seconds * 1.4) * 0.12]}>
      <mesh scale={[1.15, 0.9, 0.9]}>
        <icosahedronGeometry args={[0.25, 0]} />
        <FacetedMaterial color="#4b5563" />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[0.18, 0.08, side * 0.12]}>
          <sphereGeometry args={[0.035, 5, 4]} />
          <FacetedMaterial color="#111827" />
        </mesh>
      ))}
    </group>
    {[-1, 1].flatMap((side) =>
      [-1, 1].map((front) => (
        <mesh
          key={`${side}-${front}`}
          position={[front * 0.28, 0.16, side * 0.2]}
        >
          <cylinderGeometry args={[0.045, 0.055, 0.32, 5]} />
          <FacetedMaterial color="#374151" />
        </mesh>
      ))
    )}
  </group>
);

const Rabbit = ({ seconds }) => (
  <group
    position={[
      actorPositions.rabbit[0],
      actorPositions.rabbit[1] +
        Math.max(0, Math.sin(seconds * 2.2)) * 0.22,
      actorPositions.rabbit[2],
    ]}
  >
    <mesh position={[-0.06, 0.35, 0]} scale={[1.25, 0.85, 0.85]}>
      <dodecahedronGeometry args={[0.32, 0]} />
      <FacetedMaterial color="#d6d3d1" />
    </mesh>
    <mesh position={[0.24, 0.64, 0]}>
      <icosahedronGeometry args={[0.22, 0]} />
      <FacetedMaterial color="#d6d3d1" />
    </mesh>
    {[-1, 1].map((side) => (
      <mesh key={`eye-${side}`} position={[0.39, 0.68, side * 0.1]}>
        <sphereGeometry args={[0.025, 5, 4]} />
        <FacetedMaterial color="#1f2937" />
      </mesh>
    ))}
    {[-1, 1].map((side) => (
      <React.Fragment key={side}>
        <mesh position={[0.2, 0.98, side * 0.1]} scale={[0.09, 0.3, 0.09]}>
          <sphereGeometry args={[1, 6, 5]} />
          <FacetedMaterial color="#d6d3d1" />
        </mesh>
        <mesh position={[0.25, 0.99, side * 0.1]} scale={[0.035, 0.2, 0.035]}>
          <sphereGeometry args={[1, 5, 4]} />
          <FacetedMaterial color="#f9a8d4" />
        </mesh>
        <mesh position={[0.1, 0.1, side * 0.16]}>
          <sphereGeometry args={[0.14, 6, 5]} />
          <FacetedMaterial color="#d6d3d1" />
        </mesh>
      </React.Fragment>
    ))}
    <mesh position={[-0.4, 0.42, 0]}>
      <icosahedronGeometry args={[0.11, 0]} />
      <FacetedMaterial color="#ffffff" />
    </mesh>
  </group>
);

const Rock = ({ x, z, scale }) => (
  <mesh
    position={[x, 0.95, z]}
    rotation={[0.4, 0.8, 0.2]}
    scale={[scale, scale * 0.7, scale]}
    castShadow
  >
    <dodecahedronGeometry args={[0.38, 0]} />
    <FacetedMaterial color="#94a3b8" />
  </mesh>
);

const Cloud = ({ x, y, z, scale, frame, index, fps }) => {
  const drift = Math.sin((frame / fps) * 0.25 + index) * 0.8;

  return (
    <group position={[x + drift, y, z]} scale={scale}>
      {[
        [-0.8, 0, 0],
        [0, 0.15, 0],
        [0.8, -0.05, 0],
      ].map(([offsetX, offsetY, offsetZ], puffIndex) => (
        <mesh
          key={puffIndex}
          position={[offsetX, offsetY, offsetZ]}
          castShadow
        >
          <dodecahedronGeometry args={[0.65, 1]} />
          <FacetedMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
};

const IslandScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;

  return (
    <>
      <CameraRig />
      <color attach="background" args={['#87ceeb']} />
      <fog attach="fog" args={['#87ceeb', 18, 42]} />
      <ambientLight intensity={2} />
      <directionalLight
        position={[-6, 12, 8]}
        intensity={3.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <pointLight
        position={[-2.7, -1.2, 1.4]}
        color="#38bdf8"
        intensity={16 + Math.sin(seconds * 2) * 3}
        distance={12}
      />

      <group
        position={[0, Math.sin(seconds * 0.7) * 0.12, 0]}
        rotation={[0, seconds * 0.15, 0]}
      >
        <mesh position={[0, -0.8, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[6.2, 3.8, 2.4, 9]} />
          <FacetedMaterial color="#8b5a3c" />
        </mesh>
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[6.25, 5.8, 0.35, 9]} />
          <FacetedMaterial color="#65a30d" />
        </mesh>
        <mesh
          position={[-2.7, 0.78, 1.4]}
          rotation={[0, 0.4, 0]}
          receiveShadow
        >
          <cylinderGeometry args={[3.7, 3.7, 0.12, 12]} />
          <FacetedMaterial color="#e6c76a" />
        </mesh>
        <mesh position={[-2.7, 0.88, 1.4]} rotation={[0, seconds * 0.05, 0]}>
          <cylinderGeometry args={[2.15, 2.15, 0.08, 12]} />
          <FacetedMaterial
            color="#38bdf8"
            roughness={0.15}
            metalness={0.15}
            transparent
            opacity={0.78 + Math.sin(seconds * 1.5) * 0.05}
          />
        </mesh>

        {mountains.map(([x, z, height, radius, color]) => (
          <Mountain
            key={`${x}-${z}`}
            x={x}
            z={z}
            height={height}
            radius={radius}
            color={color}
          />
        ))}
        {trees.map(([x, z, scale]) => (
          <Tree key={`${x}-${z}`} x={x} z={z} scale={scale} />
        ))}
        {rocks.map(([x, z, scale]) => (
          <Rock key={`${x}-${z}`} x={x} z={z} scale={scale} />
        ))}
        {grassTufts.map(([x, z, scale], index) => (
          <GrassTuft
            key={index}
            x={x}
            z={z}
            scale={scale}
            seconds={seconds}
            index={index}
          />
        ))}
        <Explorer seconds={seconds} />
        <Sheep seconds={seconds} />
        <Rabbit seconds={seconds} />
      </group>

      {clouds.map(([x, y, z, scale], index) => (
        <Cloud
          key={index}
          x={x}
          y={y}
          z={z}
          scale={scale}
          frame={frame}
          index={index}
          fps={fps}
        />
      ))}
    </>
  );
};

const CameraRig = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { camera } = useThree();
  const seconds = frame / fps;
  const angle = seconds * 0.15;
  const focusX = animalFocus[0] * Math.cos(angle) + animalFocus[2] * Math.sin(angle);
  const focusZ = -animalFocus[0] * Math.sin(angle) + animalFocus[2] * Math.cos(angle);
  const zoom = interpolate(frame, [0, 65, 100, 165, 200, 239], [0, 0, 1, 1, 0, 0], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const targetX = interpolate(zoom, [0, 1], [0, focusX]);
  const targetY = interpolate(zoom, [0, 1], [1.2, 0.9]);
  const targetZ = interpolate(zoom, [0, 1], [0, focusZ]);

  camera.position.set(
    targetX + interpolate(zoom, [0, 1], [11, 3.4]),
    targetY + interpolate(zoom, [0, 1], [8, 2.7]),
    targetZ + interpolate(zoom, [0, 1], [15, 4.8])
  );
  camera.lookAt(targetX, targetY, targetZ);

  return null;
};

export const IslandFlythrough = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const titleOpacity = interpolate(
    frame,
    [0, 18, 64, 80, 190, 210, durationInFrames - 1],
    [0, 1, 1, 0, 0, 1, 0],
    {
      easing: Easing.inOut(Easing.ease),
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 42, position: [11, 9, 15] }}
        shadows
        style={{ backgroundColor: '#87ceeb' }}
      >
        <IslandScene />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          padding: '0 0 76px 96px',
          color: 'white',
          opacity: titleOpacity,
          pointerEvents: 'none',
          textShadow: '0 3px 18px rgba(15, 23, 42, 0.55)',
        }}
      >
        <div
          style={{
            fontFamily: 'Arial, sans-serif',
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 8,
            textTransform: 'uppercase',
            color: '#bae6fd',
          }}
        >
          A little world above the clouds
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: 'Arial, sans-serif',
            fontSize: 76,
            fontWeight: 800,
            letterSpacing: -2,
          }}
        >
          SKY ISLAND
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
