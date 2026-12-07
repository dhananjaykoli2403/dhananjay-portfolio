import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useScroll, useSpring } from 'framer-motion';

function FloatGroup({ children, position, reduceMotion, speed = 1, amplitude = 0.13, rotation = 0.18 }) {
  const group = useRef(null);

  useFrame(({ clock }, delta) => {
    if (reduceMotion || !group.current) return;

    group.current.position.y = position[1] + Math.sin(clock.elapsedTime * speed) * amplitude;
    group.current.rotation.x += delta * rotation;
    group.current.rotation.y += delta * rotation * 0.8;
  });

  return <group ref={group} position={position}>{children}</group>;
}

function AmbientParticles() {
  const positions = useMemo(() => {
    const count = 54;
    const values = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.39996;
      const radius = 1.78 + (index % 8) * 0.075;
      values[index * 3] = Math.cos(angle) * radius;
      values[index * 3 + 1] = Math.sin(angle * 1.18) * radius * 0.76;
      values[index * 3 + 2] = Math.sin(angle * 0.83) * 1.2;
    }
    return values;
  }, []);

  return (
    <points position={[0, 0, -0.3]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#9fc8ff" size={0.022} sizeAttenuation transparent opacity={0.6} depthWrite={false} />
    </points>
  );
}

function OrbitalCore({ reduceMotion, scrollProgress }) {
  const core = useRef(null);
  const rings = useRef(null);

  useFrame(({ pointer, clock, camera }, delta) => {
    if (reduceMotion) return;

    const scroll = scrollProgress.get();
    const easing = Math.min(1, delta * 2.1);
    if (core.current) {
      core.current.position.y = Math.sin(clock.elapsedTime * 0.7) * 0.06 - scroll * 0.07;
      core.current.rotation.x += ((pointer.y * 0.14 + scroll * 0.22) - core.current.rotation.x) * easing;
      core.current.rotation.y += ((pointer.x * 0.17 + scroll * 2.4) - core.current.rotation.y) * easing;
      core.current.rotation.z += delta * 0.075;
    }
    if (rings.current) {
      rings.current.rotation.y += (scroll * 0.45 - rings.current.rotation.y) * easing;
      rings.current.rotation.z += delta * 0.11;
      rings.current.rotation.x += delta * 0.035;
    }

    camera.position.x += (pointer.x * 0.12 - camera.position.x) * easing;
    camera.position.y += ((pointer.y * 0.1 + scroll * 0.09) - camera.position.y) * easing;
    camera.position.z += (5.25 - scroll * 0.28 - camera.position.z) * easing;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group>
      <group ref={core}>
        <group>
          <mesh>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshPhysicalMaterial
              color="#182a54"
              emissive="#164bd2"
              emissiveIntensity={0.62}
              roughness={0.24}
              metalness={0.65}
              clearcoat={0.85}
              clearcoatRoughness={0.2}
            />
          </mesh>
          <mesh scale={1.012}>
            <icosahedronGeometry args={[0.92, 1]} />
            <meshBasicMaterial color="#65baff" wireframe transparent opacity={0.32} />
          </mesh>
        </group>
      </group>

      <group ref={rings}>
        <mesh rotation={[1.08, 0.28, 0.2]}>
          <torusGeometry args={[1.37, 0.009, 8, 112]} />
          <meshBasicMaterial color="#00e5ff" transparent opacity={0.56} />
        </mesh>
        <mesh rotation={[0.35, 1.05, -0.55]}>
          <torusGeometry args={[1.62, 0.007, 8, 112]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.58} />
        </mesh>
        <mesh rotation={[1.25, -0.55, 1.1]}>
          <torusGeometry args={[1.84, 0.004, 6, 112]} />
          <meshBasicMaterial color="#6089ff" transparent opacity={0.32} />
        </mesh>
      </group>

      <FloatGroup position={[-1.54, 0.78, 0.24]} reduceMotion={reduceMotion} speed={1.8} amplitude={0.16} rotation={0.45}>
        <mesh rotation={[0.35, 0.3, 0.2]}>
          <octahedronGeometry args={[0.17, 0]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#5b21b6" emissiveIntensity={0.65} metalness={0.4} roughness={0.24} />
        </mesh>
      </FloatGroup>
      <FloatGroup position={[1.52, -0.62, 0.45]} reduceMotion={reduceMotion} speed={1.5} amplitude={0.18} rotation={0.5}>
        <mesh rotation={[0.4, 0.5, 0.25]}>
          <boxGeometry args={[0.24, 0.24, 0.24]} />
          <meshStandardMaterial color="#00cfe8" emissive="#007f9b" emissiveIntensity={0.42} metalness={0.5} roughness={0.28} />
        </mesh>
      </FloatGroup>
      <FloatGroup position={[0.22, 1.58, -0.55]} reduceMotion={reduceMotion} speed={1.25} amplitude={0.14} rotation={0.3}>
        <mesh>
          <octahedronGeometry args={[0.1, 0]} />
          <meshStandardMaterial color="#9bb7ff" emissive="#2563eb" emissiveIntensity={0.5} metalness={0.42} roughness={0.3} />
        </mesh>
      </FloatGroup>

      <AmbientParticles />
    </group>
  );
}

export function HeroScene({ reduceMotion }) {
  const sceneTarget = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sceneTarget,
    offset: ['start start', 'end start'],
  });
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 26, mass: 0.3 });

  return (
    <div ref={sceneTarget} className="hero-scene-canvas" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.25], fov: 42 }}
        dpr={[1, 1.35]}
        frameloop={reduceMotion ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        fallback={<div className="hero-scene-fallback" />}
      >
        <ambientLight intensity={1.05} />
        <pointLight position={[2.6, 2.4, 3]} intensity={20} color="#397aff" />
        <pointLight position={[-2.6, -1.6, 2]} intensity={9} color="#8b5cf6" />
        <OrbitalCore reduceMotion={reduceMotion} scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
