import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';

type DataWorldProps = {
  progress?: number;
  reducedMotion?: boolean;
};

type NodePoint = {
  id: number;
  loose: THREE.Vector3;
  structured: THREE.Vector3;
};

const nodePoints: NodePoint[] = [
  [-3.8, 1.3, 0.2], [-2.6, -1.1, 0.5], [-1.8, 1.9, -0.4], [-0.5, 0.1, 0.1],
  [0.9, 1.5, -0.6], [1.9, -0.4, 0.3], [3.6, 1.1, -0.1], [3.1, -1.5, -0.4],
  [-3.5, -2.0, -0.6], [-1.2, -1.7, 0.4], [0.2, -1.1, -0.2], [2.0, 2.1, 0.4],
].map(([x, y, z], id) => ({
  id,
  loose: new THREE.Vector3(x, y, z),
  structured: new THREE.Vector3(-3.4 + id * 0.62, Math.sin(id * 0.8) * 0.9, (id % 3 - 1) * 0.18),
}));

const edges = [[0, 1], [0, 2], [1, 3], [1, 8], [2, 3], [2, 4], [3, 4], [3, 5], [3, 9], [4, 6], [4, 11], [5, 6], [5, 7], [5, 10], [6, 7], [8, 9], [9, 10], [10, 11]];

function NetworkScene({ progress, reducedMotion, mobile }: Required<DataWorldProps> & { mobile: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const phase = Math.min(1, Math.max(0, progress * 1.8));
  const nodeLimit = mobile ? 8 : nodePoints.length;
  const visibleEdges = useMemo(() => edges.filter(([from, to]) => from < nodeLimit && to < nodeLimit).slice(0, mobile ? 10 : edges.length), [mobile, nodeLimit]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetRotationY = pointer.x * (mobile ? 0.035 : 0.08);
    const targetRotationX = pointer.y * (mobile ? 0.02 : 0.04);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetRotationY, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetRotationX, 3, delta);
    if (!reducedMotion) group.current.rotation.z += delta * 0.008;
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 8.4 - phase * (mobile ? 0.35 : 0.7), 2, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, phase * (mobile ? 0.08 : 0.18), 2, delta);
    state.camera.lookAt(0, 0, 0);
  });

  const points = useMemo(() => nodePoints.map((point) => point.loose.clone()), []);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8.4]} fov={42} />
      <ambientLight intensity={0.5} />
      <group ref={group}>
        <Stars radius={14} depth={8} count={reducedMotion ? 20 : mobile ? 34 : 90} factor={1.2} saturation={0} fade speed={0.15} />
        {visibleEdges.map(([from, to], index) => {
          const a = nodePoints[from].loose.clone().lerp(nodePoints[from].structured, phase);
          const b = nodePoints[to].loose.clone().lerp(nodePoints[to].structured, phase);
          return <Line key={`${from}-${to}`} points={[a, b]} color={index % 4 === 0 ? '#67e8f9' : '#34556a'} transparent opacity={0.25 + phase * 0.45} lineWidth={index % 4 === 0 ? 1.4 : 0.7} />;
        })}
        {nodePoints.slice(0, nodeLimit).map((node) => <NetworkNode key={node.id} node={node} progress={phase} points={points} reducedMotion={reducedMotion} />)}
        {visibleEdges.filter((_, index) => index % (mobile ? 4 : 3) === 0).map(([from, to], index) => <MovingParticle key={`particle-${from}-${to}`} from={nodePoints[from]} to={nodePoints[to]} progress={phase} delay={index * 0.16} reducedMotion={reducedMotion} />)}
      </group>
    </>
  );
}

function NetworkNode({ node, progress, points, reducedMotion }: { node: NodePoint; progress: number; points: THREE.Vector3[]; reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    const target = node.loose.clone().lerp(node.structured, progress);
    ref.current.position.lerp(target, 1 - Math.pow(0.001, delta));
    const pulse = reducedMotion ? 1 : 1 + Math.sin(state.clock.elapsedTime * 1.5 + node.id) * 0.08;
    ref.current.scale.setScalar(pulse);
  });
  return (
    <group>
      <mesh ref={ref} position={points[node.id]}>
        <sphereGeometry args={[0.075 + (node.id % 3) * 0.018, 10, 10]} />
        <meshBasicMaterial color={node.id % 4 === 0 ? '#d9fbff' : '#67e8f9'} />
      </mesh>
      <mesh position={points[node.id]}>
        <sphereGeometry args={[0.18, 10, 10]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.07} />
      </mesh>
    </group>
  );
}

function MovingParticle({ from, to, progress, delay, reducedMotion }: { from: NodePoint; to: NodePoint; progress: number; delay: number; reducedMotion: boolean }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const a = from.loose.clone().lerp(from.structured, progress);
    const b = to.loose.clone().lerp(to.structured, progress);
    const t = reducedMotion ? 0.55 : (state.clock.elapsedTime * 0.16 + delay) % 1;
    ref.current.position.copy(a.lerp(b, t));
  });
  return <mesh ref={ref} position={from.loose}><sphereGeometry args={[0.045, 8, 8]} /><meshBasicMaterial color="#f0fdff" /></mesh>;
}

function FallbackNetwork() {
  const fallbackNodes = [[16, 34], [27, 64], [39, 24], [51, 54], [63, 32], [74, 66], [84, 39], [91, 61]];
  return <div className="data-network-fallback" aria-label="Diagram of a connected data network"><div className="fallback-orbit fallback-orbit-one" /><div className="fallback-orbit fallback-orbit-two" />{fallbackNodes.map(([left, top], index) => <span key={index} className="fallback-node" style={{ left: `${left}%`, top: `${top}%` }} />)}</div>;
}

export function DataWorld({ progress = 0, reducedMotion = false }: DataWorldProps) {
  const [webglReady, setWebglReady] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      setWebglReady(Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch {
      setWebglReady(false);
    }
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 680px)');
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  if (!webglReady) return <FallbackNetwork />;

  return (
    <div className="h-[360px] w-full overflow-hidden rounded-[1.6rem]" aria-label="Interactive 3D data network">
      <Canvas dpr={[1, Math.min(window.devicePixelRatio, 1.5)]} gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }} frameloop="always">
        <NetworkScene progress={progress} reducedMotion={reducedMotion} mobile={mobile} />
      </Canvas>
    </div>
  );
}
