import React from 'react';
import { ThreeCanvas } from '@remotion/three';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const trees = [
  [3.7, 2.8, 1],
  [4.7, 2, 0.75],
  [1.5, 3.8, 0.85],
  [-0.5, 4.2, 0.7],
  [5, -1.1, 0.8],
];

const mountains = [
  [2.9, -2.1, 4.8, 2.2, '#64748b'],
  [4.2, 0.2, 3.5, 1.7, '#78716c'],
  [1.1, -3.7, 3.1, 1.5, '#57534e'],
];

const rocks = [
  [0.2, 1.8, 1.1],
  [-0.8, 2.5, 0.65],
  [3.4, 3.8, 0.55],
  [-4.4, -1.5, 0.8],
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

export const IslandFlythrough = () => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();
  const titleOpacity = interpolate(
    frame,
    [0, 18, durationInFrames - 24, durationInFrames - 1],
    [0, 1, 1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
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
