import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CanvasTexture,
  Color,
  DoubleSide,
  LinearFilter,
  SRGBColorSpace,
} from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const STAGE_IDS = ['about', 'skills', 'learning', 'experience', 'projects', 'achievements', 'education', 'contact'];
const STAGE_CARDS = [
  { kicker: '01 / ABOUT ME', title: 'Dhananjay Koli', detail: 'SY B.Tech · CSBS', accent: '#00e5ff' },
  { kicker: '02 / TECH STACK', title: 'Technical Skills', detail: 'C · Java · JavaScript · React', accent: '#58a6ff' },
  { kicker: '03 / LEARNING', title: 'In Progress', detail: 'C++ · DSA · System Design · SQL', accent: '#a78bfa' },
  { kicker: '04 / LEADERSHIP', title: 'Student Community', detail: 'ByteARQ · E-Cell KITCOEK', accent: '#e879f9' },
  { kicker: '05 / PROJECTS', title: 'Ideas in Motion', detail: 'Habit Tracker · MahaSafar · RoomRadar', accent: '#fb923c' },
  { kicker: '06 / ACHIEVEMENT', title: 'Runner-up', detail: 'Hello World Hackathon', accent: '#34d399' },
  { kicker: '07 / EDUCATION', title: 'SY B.Tech', detail: 'Computer Science & Business Systems', accent: '#38bdf8' },
  { kicker: '08 / CONTACT', title: 'Let’s Connect', detail: 'GitHub · LinkedIn', accent: '#d946ef' },
];
const LIGHT_COLORS = ['#00e5ff', '#2563eb', '#8b5cf6', '#d946ef', '#fb923c', '#10b981', '#38bdf8', '#d946ef'];

function createPillarTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const context = canvas.getContext('2d');
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = 'rgba(4, 10, 28, 0.78)';
  context.fillRect(0, 0, canvas.width, canvas.height);

  context.strokeStyle = 'rgba(72, 123, 255, 0.19)';
  context.lineWidth = 1;
  for (let column = 0; column <= 4; column += 1) {
    const x = column * 256;
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, canvas.height);
    context.stroke();
  }

  const symbols = [
    'C++', 'Java', 'JavaScript', 'Python', 'HTML', 'CSS', 'SQL', 'React', 'Node.js',
    '{ }', '</>', 'function()', 'class', 'const', '=>', 'O(n log n)', 'Σ(n)', 'return',
    'DATABASE', 'SELECT *', 'JOIN', 'async / await', 'array.map()', 'while (true)',
  ];
  const colors = ['#67e8f9', '#a78bfa', '#60a5fa', '#f0abfc'];
  context.textBaseline = 'middle';

  for (let row = 0; row < 12; row += 1) {
    for (let column = 0; column < 4; column += 1) {
      const symbol = symbols[(row * 4 + column * 3) % symbols.length];
      context.globalAlpha = row % 3 === 0 ? 0.96 : 0.65;
      context.fillStyle = colors[column];
      context.font = `${row % 3 === 0 ? '600' : '400'} ${row % 3 === 0 ? 23 : 19}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      context.fillText(symbol, column * 256 + 20, row * 62 + 32, 218);
    }
  }

  context.globalAlpha = 1;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function createStageTexture(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 320;
  const context = canvas.getContext('2d');
  const background = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  background.addColorStop(0, 'rgba(10, 21, 47, 0.97)');
  background.addColorStop(1, 'rgba(8, 10, 27, 0.98)');
  context.fillStyle = background;
  if (typeof context.roundRect === 'function') {
    context.beginPath();
    context.roundRect(8, 8, canvas.width - 16, canvas.height - 16, 30);
    context.fill();
  } else {
    context.fillRect(8, 8, canvas.width - 16, canvas.height - 16);
  }
  context.strokeStyle = `${stage.accent}88`;
  context.lineWidth = 3;
  if (typeof context.roundRect === 'function') {
    context.beginPath();
    context.roundRect(8, 8, canvas.width - 16, canvas.height - 16, 30);
    context.stroke();
  } else {
    context.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);
  }

  context.fillStyle = stage.accent;
  context.font = '600 26px ui-monospace, SFMono-Regular, Menlo, monospace';
  context.fillText(stage.kicker, 38, 75, 550);
  context.fillStyle = '#f5f8ff';
  context.font = '600 39px system-ui, sans-serif';
  context.fillText(stage.title, 38, 145, 560);
  context.fillStyle = 'rgba(207, 220, 246, 0.9)';
  context.font = '400 22px system-ui, sans-serif';
  context.fillText(stage.detail, 38, 210, 560);
  context.fillStyle = `${stage.accent}aa`;
  context.fillRect(38, 252, 84, 4);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.minFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function CodingPillar() {
  const syntaxTexture = useMemo(() => createPillarTexture(), []);

  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.68, 0.68, 3.54, 56, 1, false]} />
        <meshPhysicalMaterial
          color="#09172f"
          emissive="#103eaa"
          emissiveIntensity={0.45}
          metalness={0.76}
          roughness={0.23}
          clearcoat={0.9}
        />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.79, 0.79, 3.56, 64, 1, true]} />
        <meshBasicMaterial map={syntaxTexture} transparent opacity={0.93} side={DoubleSide} toneMapped={false} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[0.91, 0.91, 3.8, 48, 1, true]} />
        <meshPhysicalMaterial
          color="#77c8ff"
          emissive="#1a68ff"
          emissiveIntensity={0.12}
          metalness={0.82}
          roughness={0.16}
          clearcoat={1}
          transparent
          opacity={0.11}
          side={DoubleSide}
        />
      </mesh>

      {[-1.86, 1.86].map((y, index) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.9, index === 0 ? 0.046 : 0.035, 12, 96]} />
          <meshStandardMaterial
            color={index === 0 ? '#345bff' : '#00d8f2'}
            emissive={index === 0 ? '#2146e8' : '#00a7c4'}
            emissiveIntensity={1.1}
            metalness={0.78}
            roughness={0.2}
          />
        </mesh>
      ))}

      {[-1.35, 0, 1.35].map((y, index) => (
        <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.008, 6, 96]} />
          <meshBasicMaterial color={index === 1 ? '#d946ef' : '#5aaeff'} transparent opacity={0.74} />
        </mesh>
      ))}
    </group>
  );
}

function OrbitCard({ stage, index, radius, verticalOffset }) {
  const texture = useMemo(() => createStageTexture(stage), [stage]);
  const angle = (index / STAGE_CARDS.length) * Math.PI * 2;

  return (
    <group position={[Math.sin(angle) * radius, verticalOffset, Math.cos(angle) * radius]} rotation={[0, angle, 0]}>
      <mesh>
        <boxGeometry args={[1.72, 0.86, 0.065]} />
        <meshPhysicalMaterial
          color="#16294d"
          metalness={0.68}
          roughness={0.25}
          clearcoat={0.8}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh position={[0, 0, 0.034]}>
        <planeGeometry args={[1.65, 0.79]} />
        <meshBasicMaterial map={texture} transparent side={DoubleSide} toneMapped={false} />
      </mesh>
    </group>
  );
}

function OrbitingSystem({ stageProgress, reduceMotion, pointer }) {
  const orbit = useRef(null);
  const pillar = useRef(null);
  const lowerRing = useRef(null);
  const middleRing = useRef(null);
  const upperRing = useRef(null);
  const keyLight = useRef(null);
  const rimLight = useRef(null);
  const transitionColor = useMemo(() => new Color(), []);
  const viewportWidth = useThree((state) => state.viewport.width);
  const scale = Math.min(1, Math.max(0.65, viewportWidth / 5.4));

  useFrame(({ camera, clock }, delta) => {
    if (reduceMotion) return;

    const progress = stageProgress.get();
    const activeStage = progress * (STAGE_CARDS.length - 1);
    const colorIndex = Math.min(LIGHT_COLORS.length - 2, Math.floor(activeStage));
    const colorMix = activeStage - colorIndex;
    const easing = Math.min(1, delta * 2.4);

    if (keyLight.current) {
      keyLight.current.color.set(LIGHT_COLORS[colorIndex]).lerp(transitionColor.set(LIGHT_COLORS[colorIndex + 1]), colorMix);
    }
    if (rimLight.current) {
      rimLight.current.color.set(LIGHT_COLORS[colorIndex + 1]).lerp(transitionColor.set(LIGHT_COLORS[colorIndex]), colorMix);
    }

    if (pillar.current) {
      pillar.current.rotation.y = clock.elapsedTime * 0.1 + progress * Math.PI * 3.6;
      pillar.current.rotation.x = Math.sin(progress * Math.PI * 2) * 0.025;
    }
    if (orbit.current) {
      orbit.current.rotation.y = -(activeStage / STAGE_CARDS.length) * Math.PI * 2 + clock.elapsedTime * 0.018;
    }
    if (lowerRing.current) lowerRing.current.rotation.y = clock.elapsedTime * 0.17 + progress * 1.1;
    if (middleRing.current) middleRing.current.rotation.y = -clock.elapsedTime * 0.12 - progress * 1.45;
    if (upperRing.current) upperRing.current.rotation.y = clock.elapsedTime * 0.085 + progress * 1.8;

    camera.position.x += (pointer.current.x * 0.2 + Math.sin(clock.elapsedTime * 0.2) * 0.04 - camera.position.x) * easing;
    camera.position.y += (1.55 + pointer.current.y * 0.12 + Math.sin(clock.elapsedTime * 0.16) * 0.035 - camera.position.y) * easing;
    camera.position.z += (10.8 - Math.sin(progress * Math.PI) * 0.3 - camera.position.z) * easing;
    camera.lookAt(0, 0, 0);
  });

  return (
    <group scale={scale}>
      <ambientLight intensity={1.35} />
      <pointLight ref={keyLight} position={[3.8, 3.2, 4]} intensity={35} color="#00e5ff" />
      <pointLight position={[-3.2, -1.7, -1.4]} intensity={23} color="#b63cff" />
      <pointLight ref={rimLight} position={[0, 3.4, 0.8]} intensity={17} color="#2563eb" />

      <group ref={pillar}>
        <CodingPillar />
      </group>

      <group ref={lowerRing} position={[0, -1.43, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[1.22, 0.013, 8, 128]} />
          <meshBasicMaterial color="#00d9f4" transparent opacity={0.62} />
        </mesh>
      </group>
      <group ref={middleRing} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <torusGeometry args={[2.42, 0.014, 8, 144]} />
          <meshBasicMaterial color="#5489ff" transparent opacity={0.4} />
        </mesh>
      </group>
      <group ref={upperRing} position={[0, 1.43, 0]} rotation={[Math.PI / 2, 0.16, 0]}>
        <mesh>
          <torusGeometry args={[1.22, 0.012, 8, 128]} />
          <meshBasicMaterial color="#d946ef" transparent opacity={0.55} />
        </mesh>
      </group>

      <group ref={orbit}>
        {STAGE_CARDS.map((stage, index) => (
          <OrbitCard
            key={stage.kicker}
            stage={stage}
            index={index}
            radius={2.42}
            verticalOffset={index % 2 === 0 ? 0.18 : -0.18}
          />
        ))}
      </group>
    </group>
  );
}

function initialStageTrack() {
  return {
    offsets: STAGE_IDS.map((_, index) => index / (STAGE_IDS.length - 1)),
    values: STAGE_IDS.map((_, index) => index / (STAGE_IDS.length - 1)),
  };
}

export function CodingPillarScene() {
  const reduceMotion = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  const [track, setTrack] = useState(initialStageTrack);

  useEffect(() => {
    const onPointerMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (0.5 - event.clientY / window.innerHeight) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useEffect(() => {
    const measureStages = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const stages = STAGE_IDS
        .map((id, index) => ({ element: document.getElementById(id), value: index / (STAGE_IDS.length - 1) }))
        .filter((stage) => stage.element);

      if (stages.length !== STAGE_IDS.length) return;

      const nextTrack = stages.reduce((result, stage) => {
        const offset = Math.max(0, Math.min(1, (stage.element.getBoundingClientRect().top + window.scrollY) / maxScroll));
        const previous = result.offsets.at(-1);
        result.offsets.push(previous === undefined ? offset : Math.max(offset, previous + 0.0001));
        result.values.push(stage.value);
        return result;
      }, { offsets: [], values: [] });

      setTrack((current) => {
        const unchanged = current.offsets.length === nextTrack.offsets.length && current.offsets.every(
          (offset, index) => Math.abs(offset - nextTrack.offsets[index]) < 0.0001,
        );
        return unchanged ? current : nextTrack;
      });
    };

    measureStages();
    window.addEventListener('resize', measureStages, { passive: true });
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measureStages);
    resizeObserver?.observe(document.body);

    return () => {
      window.removeEventListener('resize', measureStages);
      resizeObserver?.disconnect();
    };
  }, []);

  const stageProgress = useTransform(scrollYProgress, track.offsets, track.values);
  const smoothStageProgress = useSpring(stageProgress, { stiffness: 72, damping: 24, mass: 0.38 });

  return (
    <div className="coding-pillar-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 1.55, 10.8], fov: 42 }}
        dpr={[1, 1.2]}
        frameloop={reduceMotion ? 'demand' : 'always'}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
        fallback={<div className="coding-pillar-fallback" />}
      >
        <OrbitingSystem stageProgress={smoothStageProgress} reduceMotion={Boolean(reduceMotion)} pointer={pointer} />
      </Canvas>
    </div>
  );
}
