import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Box, Stars, Trail, Preload } from '@react-three/drei';
import { useRef, useMemo, useState, Suspense, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Memoized floating shape for better performance
const FloatingShape = memo(function FloatingShape({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={color}
          distort={0.25}
          speed={1.5}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
});

const FloatingSphere = memo(function FloatingSphere({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.getElapsedTime() * 0.8) * 0.25;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.4}>
      <Sphere ref={meshRef} args={[1, 24, 24]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          distort={0.3}
          speed={2}
          transparent
          opacity={0.5}
        />
      </Sphere>
    </Float>
  );
});

const FloatingTorus = memo(function FloatingTorus({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.3;
      meshRef.current.rotation.z = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
      <Torus ref={meshRef} args={[1, 0.4, 12, 24]} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.6}
          metalness={0.7}
          roughness={0.3}
        />
      </Torus>
    </Float>
  );
});

const FloatingBox = memo(function FloatingBox({ position, color, scale = 1 }: { position: [number, number, number]; color: string; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.25;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.4;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.5}>
      <Box ref={meshRef} args={[1, 1, 1]} position={position} scale={scale}>
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </Box>
    </Float>
  );
});

// Orbiting particle with optimized trail
const OrbitingParticle = memo(function OrbitingParticle({ radius, speed, color, yOffset = 0 }: { radius: number; speed: number; color: string; yOffset?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime() * speed;
      meshRef.current.position.x = Math.cos(t) * radius;
      meshRef.current.position.z = Math.sin(t) * radius;
      meshRef.current.position.y = yOffset + Math.sin(t * 1.5) * 0.4;
    }
  });

  return (
    <Trail width={0.25} length={6} color={color} attenuation={(t) => t * t}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </Trail>
  );
});

// Optimized DNA Helix with fewer spheres
const DNAHelix = memo(function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  const spheres = useMemo(() => {
    const items = [];
    for (let i = 0; i < 20; i++) {
      const t = i * 0.5;
      items.push({
        pos1: [Math.cos(t) * 1.2, t * 0.35 - 3.5, Math.sin(t) * 1.2] as [number, number, number],
        pos2: [Math.cos(t + Math.PI) * 1.2, t * 0.35 - 3.5, Math.sin(t + Math.PI) * 1.2] as [number, number, number],
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[6, 0, -8]}>
      {spheres.map((sphere, i) => (
        <group key={i}>
          <mesh position={sphere.pos1}>
            <sphereGeometry args={[0.06, 6, 6]} />
            <meshStandardMaterial color="#4fd1c5" emissive="#4fd1c5" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={sphere.pos2}>
            <sphereGeometry args={[0.06, 6, 6]} />
            <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );
});

// Optimized floating rings
const FloatingRings = memo(function FloatingRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = state.clock.getElapsedTime() * 0.15;
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[-5, 1, -6]}>
      <mesh>
        <torusGeometry args={[2, 0.015, 12, 64]} />
        <meshStandardMaterial color="#4fd1c5" emissive="#4fd1c5" emissiveIntensity={0.6} transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[1.6, 0.015, 12, 64]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.6} transparent opacity={0.5} />
      </mesh>
      <mesh rotation={[0, Math.PI / 4, Math.PI / 4]}>
        <torusGeometry args={[1.2, 0.015, 12, 64]} />
        <meshStandardMaterial color="#06b6d4" emissive="#06b6d4" emissiveIntensity={0.6} transparent opacity={0.5} />
      </mesh>
    </group>
  );
});

// Optimized grid floor
const GridFloor = memo(function GridFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <planeGeometry args={[40, 40, 30, 30]} />
      <meshStandardMaterial 
        color="#4fd1c5" 
        wireframe 
        transparent 
        opacity={0.08}
      />
    </mesh>
  );
});

// Reduced particle count for better performance
const ParticleField = memo(function ParticleField() {
  const count = 120;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 25;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25;
    }
    return pos;
  }, []);

  const colors = useMemo(() => {
    const cols = new Float32Array(count * 3);
    const colorOptions = [
      new THREE.Color('#4fd1c5'),
      new THREE.Color('#a855f7'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#8b5cf6'),
    ];
    for (let i = 0; i < count; i++) {
      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }
    return cols;
  }, []);

  const pointsRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.015;
      pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.008) * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  );
});

// Glowing energy sphere with smooth hover
const EnergySphere = memo(function EnergySphere({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.2 : 1;
      const currentScale = meshRef.current.scale.x;
      const newScale = THREE.MathUtils.lerp(currentScale, targetScale + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.08, 0.1);
      meshRef.current.scale.setScalar(newScale);
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh 
        ref={meshRef} 
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.4, 24, 24]} />
        <meshStandardMaterial
          color={hovered ? "#a855f7" : "#4fd1c5"}
          emissive={hovered ? "#a855f7" : "#4fd1c5"}
          emissiveIntensity={hovered ? 0.8 : 0.4}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
});

// Scene content wrapped in Suspense
function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[10, 10, 10]} intensity={1.2} color="#4fd1c5" />
      <pointLight position={[-10, -10, -10]} intensity={0.6} color="#a855f7" />
      <pointLight position={[0, 5, 5]} intensity={0.4} color="#06b6d4" />
      <spotLight position={[0, 15, 0]} intensity={0.8} color="#ffffff" angle={0.4} penumbra={1} />
      
      {/* Stars background - reduced count */}
      <Stars radius={80} depth={40} count={2000} factor={3} saturation={0} fade speed={0.8} />
      
      {/* Floating geometric shapes */}
      <FloatingShape position={[-4, 2, -2]} color="#4fd1c5" scale={0.7} />
      <FloatingSphere position={[4, -1, -3]} color="#a855f7" scale={0.5} />
      <FloatingTorus position={[-3, -2, -4]} color="#4fd1c5" scale={0.45} />
      <FloatingBox position={[3, 2.5, -2]} color="#a855f7" scale={0.35} />
      <FloatingShape position={[5, -2, -5]} color="#06b6d4" scale={0.45} />
      <FloatingSphere position={[-5, 0, -6]} color="#8b5cf6" scale={0.6} />
      
      {/* Energy spheres */}
      <EnergySphere position={[2, 3, -4]} />
      <EnergySphere position={[-3, -1, -5]} />
      
      {/* Orbiting particles with trails */}
      <OrbitingParticle radius={3.5} speed={0.4} color="#4fd1c5" yOffset={0} />
      <OrbitingParticle radius={4.5} speed={0.25} color="#a855f7" yOffset={0.8} />
      <OrbitingParticle radius={2.5} speed={0.55} color="#06b6d4" yOffset={-0.8} />
      
      {/* DNA Helix structure */}
      <DNAHelix />
      
      {/* Floating rings */}
      <FloatingRings />
      
      {/* Grid floor */}
      <GridFloor />
      
      {/* Particle field */}
      <ParticleField />
      
      <Preload all />
    </>
  );
}

export default function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas 
        camera={{ position: [0, 0, 11], fov: 55 }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
