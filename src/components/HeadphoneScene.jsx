import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function lerp(a, b, t) {
  return a + (b - a) * t;
}
function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}
function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}
function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function range(p, a, b) {
  return smoothstep(a, b, p);
}
function rangePeak(p, a, b, c, d) {
  return smoothstep(a, b, p) * (1 - smoothstep(c, d, p));
}

function TitaniumMaterial({ color = '#BFC2C6', roughness = 0.28, metalness = 0.95 }) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} envMapIntensity={1.4} />;
}
function MatteMaterial({ color = '#1A1A1D', roughness = 0.72, metalness = 0.25 }) {
  return <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} envMapIntensity={0.6} />;
}
function CushionMaterial() {
  return <meshStandardMaterial color="#1E1E20" roughness={0.88} metalness={0.05} envMapIntensity={0.3} />;
}
function CopperMaterial() {
  return <meshStandardMaterial color="#B87333" roughness={0.35} metalness={0.9} envMapIntensity={1.2} />;
}

function EarCup({ side = 1 }) {
  // side: 1 = right, -1 = left (in local space)
  const s = side;
  return (
    <group>
      {/* Outer ring / housing */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[0, 0, 0]}>
        <cylinderGeometry args={[1.08, 1.08, 0.62, 64, 1, true]} />
        <TitaniumMaterial color="#B8BBBF" roughness={0.26} />
      </mesh>
      {/* Outer face plate */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * 0.31, 0, 0]}>
        <cylinderGeometry args={[1.06, 1.06, 0.04, 64]} />
        <TitaniumMaterial color="#AEB2B7" roughness={0.32} />
      </mesh>
      {/* Outer face inset */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * 0.335, 0, 0]}>
        <cylinderGeometry args={[0.78, 0.78, 0.02, 64]} />
        <TitaniumMaterial color="#9FA3A8" roughness={0.38} metalness={0.9} />
      </mesh>
      {/* NØRDE badge ring */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * 0.35, 0, 0]}>
        <torusGeometry args={[0.36, 0.012, 16, 80]} />
        <CopperMaterial />
      </mesh>
      {/* Center badge */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * 0.348, 0, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.01, 32]} />
        <CopperMaterial />
      </mesh>

      {/* Inner back plate (between driver and shell) */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * -0.28, 0, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.04, 64]} />
        <MatteMaterial color="#1C1C1F" roughness={0.6} metalness={0.3} />
      </mesh>

      {/* Baffle ring */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * -0.22, 0, 0]}>
        <torusGeometry args={[0.84, 0.055, 20, 80]} />
        <TitaniumMaterial color="#A9ADB2" roughness={0.3} />
      </mesh>

      {/* Ear cushion */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * -0.42, 0, 0]}>
        <torusGeometry args={[0.86, 0.23, 24, 96]} />
        <CushionMaterial />
      </mesh>
      {/* Cushion inner lip */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * -0.42, 0, 0]}>
        <torusGeometry args={[0.67, 0.04, 16, 80]} />
        <meshStandardMaterial color="#2A2A2D" roughness={0.7} metalness={0.1} />
      </mesh>

      {/* Yoke mount block */}
      <mesh castShadow receiveShadow position={[s * 0.05, 1.05, 0]}>
        <boxGeometry args={[0.42, 0.28, 0.42]} />
        <TitaniumMaterial color="#AEB2B7" roughness={0.3} />
      </mesh>
      {/* Yoke fork arms */}
      <mesh castShadow receiveShadow position={[s * 0.05, 0.78, 0.2]}>
        <boxGeometry args={[0.12, 0.6, 0.08]} />
        <TitaniumMaterial color="#B5B8BD" roughness={0.28} />
      </mesh>
      <mesh castShadow receiveShadow position={[s * 0.05, 0.78, -0.2]}>
        <boxGeometry args={[0.12, 0.6, 0.08]} />
        <TitaniumMaterial color="#B5B8BD" roughness={0.28} />
      </mesh>
      {/* Pivot pins */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[s * 0.05, 0.52, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.52, 20]} />
        <meshStandardMaterial color="#8E9196" roughness={0.25} metalness={1} />
      </mesh>
    </group>
  );
}

function DriverAssembly({ side = 1 }) {
  const s = side;
  return (
    <group>
      {/* Magnet ring */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * -0.02, 0, 0]}>
        <torusGeometry args={[0.56, 0.11, 20, 72]} />
        <meshStandardMaterial color="#7C7F84" roughness={0.22} metalness={0.95} envMapIntensity={1.2} />
      </mesh>
      {/* Magnet back plate */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * 0.06, 0, 0]}>
        <cylinderGeometry args={[0.68, 0.68, 0.08, 56]} />
        <TitaniumMaterial color="#9EA2A7" roughness={0.28} />
      </mesh>
      {/* Voice coil former */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * -0.08, 0, 0]}>
        <cylinderGeometry args={[0.33, 0.33, 0.16, 48, 1, true]} />
        <meshStandardMaterial color="#C9A06A" roughness={0.45} metalness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {/* Diaphragm dome */}
      <mesh rotation={[0, Math.PI / 2 * s, 0]} position={[s * -0.16, 0, 0]}>
        <sphereGeometry args={[0.62, 48, 32, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#D7DADF" roughness={0.18} metalness={0.85} side={THREE.DoubleSide} envMapIntensity={1.8} />
      </mesh>
      {/* Dome surround */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * -0.16, 0, 0]}>
        <torusGeometry args={[0.62, 0.035, 16, 72]} />
        <meshStandardMaterial color="#BFC3C8" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Phase plug */}
      <mesh castShadow receiveShadow rotation={[0, 0, Math.PI / 2]} position={[s * -0.22, 0, 0]}>
        <cylinderGeometry args={[0.16, 0.22, 0.1, 32]} />
        <TitaniumMaterial color="#AEB2B7" roughness={0.35} />
      </mesh>
      {/* Copper contact ring */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[s * 0.0, 0, 0]}>
        <torusGeometry args={[0.72, 0.01, 12, 80]} />
        <CopperMaterial />
      </mesh>
    </group>
  );
}

function Headband() {
  const band = useMemo(() => {
    // A nice arc over the top
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.55, 0.85, 0),
      new THREE.Vector3(-1.55, 1.45, 0),
      new THREE.Vector3(-1.1, 2.15, 0),
      new THREE.Vector3(-0.4, 2.6, 0),
      new THREE.Vector3(0.4, 2.6, 0),
      new THREE.Vector3(1.1, 2.15, 0),
      new THREE.Vector3(1.55, 1.45, 0),
      new THREE.Vector3(1.55, 0.85, 0),
    ]);
    return new THREE.TubeGeometry(curve, 120, 0.11, 20, false);
  }, []);

  const innerBand = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.9, 0),
      new THREE.Vector3(-1.4, 1.45, 0),
      new THREE.Vector3(-1.0, 2.0, 0),
      new THREE.Vector3(-0.35, 2.38, 0),
      new THREE.Vector3(0.35, 2.38, 0),
      new THREE.Vector3(1.0, 2.0, 0),
      new THREE.Vector3(1.4, 1.45, 0),
      new THREE.Vector3(1.45, 0.9, 0),
    ]);
    return new THREE.TubeGeometry(curve, 100, 0.055, 16, false);
  }, []);

  return (
    <group>
      <mesh geometry={band} castShadow receiveShadow>
        <TitaniumMaterial color="#B5B8BD" roughness={0.3} />
      </mesh>
      <mesh geometry={innerBand} castShadow receiveShadow>
        <MatteMaterial color="#2A2A2D" roughness={0.55} metalness={0.2} />
      </mesh>
      {/* headband cushion pads */}
      {[-0.55, 0, 0.55].map((x, i) => (
        <mesh key={i} position={[x, 2.55 - Math.abs(x) * 0.18, 0]} rotation={[0, 0, -x * 0.35]} castShadow>
          <boxGeometry args={[0.42, 0.08, 0.36]} />
          <CushionMaterial />
        </mesh>
      ))}
      {/* Slider details */}
      {[-1.55, 1.55].map((x, i) => (
        <group key={i} position={[x, 1.15, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.2, 0.7, 0.28]} />
            <TitaniumMaterial color="#A9ADB2" roughness={0.32} />
          </mesh>
          {[ -0.18, -0.06, 0.06, 0.18].map((y, j) => (
            <mesh key={j} position={[x > 0 ? 0.105 : -0.105, y, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.012, 0.012, 0.02, 10]} />
              <meshStandardMaterial color="#7A7D82" roughness={0.4} metalness={0.8} />
            </mesh>
          ))}
        </group>
      ))}
      {/* Cable entry */}
      <mesh position={[-1.62, 0.25, -0.25]} rotation={[0.2, 0, 0.4]} castShadow>
        <cylinderGeometry args={[0.07, 0.09, 0.22, 16]} />
        <MatteMaterial color="#1A1A1D" roughness={0.6} />
      </mesh>
      <mesh position={[-1.72, -0.15, -0.32]} rotation={[0.2, 0, 0.35]}>
        <capsuleGeometry args={[0.045, 0.7, 8, 16]} />
        <MatteMaterial color="#1E1E20" roughness={0.7} />
      </mesh>
    </group>
  );
}

function HeadphoneModel({ scrollRef }) {
  const root = useRef();
  const leftCup = useRef();
  const rightCup = useRef();
  const leftDriver = useRef();
  const rightDriver = useRef();
  const headbandGroup = useRef();
  const { viewport } = useThree();

  useFrame((state) => {
    const p = scrollRef.current || 0;
    const t = state.clock.elapsedTime;

    // Responsive base scale
    const baseScale = clamp(viewport.width / 7.5, 0.58, 1.0);

    // --- SCROLL CHOREOGRAPHY ---
    // 0.00 - 0.18 : Hero. Facing slightly angled, gentle float.
    // 0.18 - 0.42 : "Physical Control" - rotate to show earcup/profile, subtle zoom.
    // 0.42 - 0.62 : "Zero Resonance" - exploded view (drivers slide out).
    // 0.62 - 0.78 : Reassemble, rotate to front/three-quarter beauty.
    // 0.78 - 1.00 : Settle for outro/contact.

    const heroP = 1 - smoothstep(0.0, 0.22, p);
    const controlP = rangePeak(p, 0.12, 0.28, 0.52, 0.66);
    const explodeP = rangePeak(p, 0.40, 0.56, 0.66, 0.78);
    const settleP = smoothstep(0.68, 0.90, p);

    // Position
    const xHero = 1.15;
    const xControl = 1.35;
    const xExplode = 0.0;
    const xSettle = -1.0;

    let tx = xHero;
    tx = lerp(tx, xControl, smoothstep(0.12, 0.30, p));
    tx = lerp(tx, xExplode, smoothstep(0.40, 0.58, p));
    tx = lerp(tx, xSettle, smoothstep(0.68, 0.90, p));

    const tyHero = -0.25 + Math.sin(t * 0.7) * 0.04;
    const tyExplode = -0.1;
    const ty = lerp(tyHero, tyExplode, explodeP * 0.6);

    // Rotation
    const ryHero = -0.45 + Math.sin(t * 0.35) * 0.06;
    const ryControl = 0.55;
    const ryExplode = 0.35 + Math.sin(t * 0.15) * 0.04;
    const rySettle = -0.55;

    let ry = ryHero;
    ry = lerp(ry, ryControl, smoothstep(0.12, 0.30, p));
    ry = lerp(ry, ryExplode, smoothstep(0.40, 0.58, p));
    ry = lerp(ry, rySettle, smoothstep(0.68, 0.90, p));

    const rx = lerp(0.08, 0.12, controlP) + Math.sin(t * 0.25) * 0.01;
    const rz = lerp(0.0, -0.04, settleP);

    // Scale punch
    const scale = baseScale * lerp(1.0, 0.92, explodeP) * lerp(1.0, 0.96, settleP * 0.5);

    // Apply to root
    if (root.current) {
      root.current.position.x = lerp(root.current.position.x, tx * baseScale, 0.06);
      root.current.position.y = lerp(root.current.position.y, ty, 0.06);
      root.current.position.z = lerp(root.current.position.z, 0, 0.06);
      root.current.rotation.x = lerp(root.current.rotation.x, rx, 0.06);
      root.current.rotation.y = lerp(root.current.rotation.y, ry, 0.06);
      root.current.rotation.z = lerp(root.current.rotation.z, rz, 0.06);
      const s = lerp(root.current.scale.x, scale, 0.08);
      root.current.scale.setScalar(s);
    }

    // Exploded view offsets
    const explode = easeInOut(explodeP);
    const cupSpread = explode * 0.85;
    const driverOut = explode * 1.35;
    const driverTilt = explode * 0.25;
    const headbandLift = explode * 0.35;

    if (leftCup.current) {
      leftCup.current.position.x = lerp(leftCup.current.position.x, -1.55 - cupSpread, 0.08);
    }
    if (rightCup.current) {
      rightCup.current.position.x = lerp(rightCup.current.position.x, 1.55 + cupSpread, 0.08);
    }
    if (leftDriver.current) {
      leftDriver.current.position.x = lerp(leftDriver.current.position.x, -1.55 - cupSpread - driverOut, 0.08);
      leftDriver.current.rotation.y = lerp(leftDriver.current.rotation.y, driverTilt, 0.08);
      leftDriver.current.position.z = lerp(leftDriver.current.position.z, explode * 0.2, 0.08);
    }
    if (rightDriver.current) {
      rightDriver.current.position.x = lerp(rightDriver.current.position.x, 1.55 + cupSpread + driverOut, 0.08);
      rightDriver.current.rotation.y = lerp(rightDriver.current.rotation.y, -driverTilt, 0.08);
      rightDriver.current.position.z = lerp(rightDriver.current.position.z, explode * 0.2, 0.08);
    }
    if (headbandGroup.current) {
      headbandGroup.current.position.y = lerp(headbandGroup.current.position.y, headbandLift, 0.08);
    }
  });

  return (
    <group ref={root} position={[1.2, -0.25, 0]}>
      <group ref={headbandGroup}>
        <Headband />
      </group>

      {/* Left side */}
      <group ref={leftCup} position={[-1.55, 0.05, 0]}>
        <EarCup side={-1} />
      </group>
      <group ref={leftDriver} position={[-1.55, 0.05, 0]}>
        <DriverAssembly side={-1} />
      </group>

      {/* Right side */}
      <group ref={rightCup} position={[1.55, 0.05, 0]}>
        <EarCup side={1} />
      </group>
      <group ref={rightDriver} position={[1.55, 0.05, 0]}>
        <DriverAssembly side={1} />
      </group>
    </group>
  );
}

function SceneRig({ scrollRef }) {
  const { camera } = useThree();
  const camTarget = useMemo(() => new THREE.Vector3(0, 0.2, 7.2), []);
  useFrame(() => {
    // gentle camera breathing handled by model mostly; keep camera stable
    camera.position.lerp(camTarget, 0.02);
    camera.lookAt(0, 0.2, 0);
  });
  return (
    <>
      <color attach="background" args={['#0A0A0C']} />
      <fog attach="fog" args={['#0A0A0C', 8, 18]} />
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} color="#F5F2EB" />
      <directionalLight position={[-6, 2, 4]} intensity={0.9} color="#C9D2DA" />
      <directionalLight position={[0, -2, -4]} intensity={0.6} color="#B87333" />
      <spotLight position={[0, 6, 2]} intensity={0.8} angle={0.5} penumbra={1} color="#F4F3EF" />
      <Environment resolution={256} environmentIntensity={0.75}>
        <color attach="background" args={['#141418']} />
        <Lightformer form="rect" intensity={3} position={[4, 5, 4]} scale={[6, 8, 1]} color="#F6F4EF" />
        <Lightformer form="rect" intensity={2} position={[-5, 2, 3]} scale={[4, 7, 1]} color="#CBD3DA" />
        <Lightformer form="rect" intensity={1.4} position={[0, -3, -4]} scale={[8, 3, 1]} color="#B87333" />
        <Lightformer form="ring" intensity={1.2} position={[0, 0, 6]} scale={[5, 5, 1]} color="#F4F3EF" />
      </Environment>
      <HeadphoneModel scrollRef={scrollRef} />
      {/* subtle floor shadow plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <shadowMaterial opacity={0.18} />
      </mesh>
    </>
  );
}

export default function HeadphoneScene({ scrollRef, className = '' }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0.2, 7.2], fov: 38, near: 0.1, far: 50 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#0A0A0C', 1);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
      >
        <SceneRig scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
