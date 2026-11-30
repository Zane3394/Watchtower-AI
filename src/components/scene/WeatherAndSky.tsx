import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { audioEngine } from '../../engine/audioEngine';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

// Even 4-curtain distribution (350 per window side = 1,400 rain streaks; 250 per side = 1,000 snowflakes)
const RAIN_COUNT = 1400;
const SNOW_COUNT = 1000;

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  speed: number;
  driftPhase: number;
  lengthScale: number;
}

/**
 * Spawns particles evenly across ALL FOUR observatory window curtains (North, South, East, West),
 * strictly outside the glass perimeter (x: -18..18, z: -12..14).
 */
function makeFourSideParticles(count: number, minSpeed: number, maxSpeed: number): ParticleSeed[] {
  const list: ParticleSeed[] = [];
  const hash = (n: number, salt: number) => {
    const v = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453123;
    return v - Math.floor(v);
  };

  for (let i = 0; i < count; i++) {
    const side = i % 4;
    const u = hash(i, 1);
    const v = hash(i, 2);
    const h = hash(i, 3);
    const sp = hash(i, 4);
    const dr = hash(i, 5);

    const depth = v < 0.62 ? 1.1 + (v / 0.62) * 6.4 : 7.5 + ((v - 0.62) / 0.38) * 11.5;

    let x = 0;
    let z = 0;
    if (side === 0) {
      x = -29 + u * 58;
      z = -12.7 - depth;
    } else if (side === 1) {
      x = -29 + u * 58;
      z = 14.7 + depth;
    } else if (side === 2) {
      x = -18.7 - depth;
      z = -18 + u * 38;
    } else {
      x = 18.7 + depth;
      z = -18 + u * 38;
    }

    list.push({
      x,
      y: -14 + h * 36,
      z,
      speed: minSpeed + sp * (maxSpeed - minSpeed),
      driftPhase: dr * Math.PI * 2,
      lengthScale: 0.8 + hash(i, 6) * 0.55,
    });
  }

  return list;
}

/** Cinematic Atmospheric GLSL Sky Dome (Golden-Hour Nordic Alpine Day & Deep Arctic Twilight Night!) */
function AtmosphericSkyDome({
  isNight,
  weather,
}: {
  isNight: boolean;
  weather: 'clear' | 'rain' | 'storm' | 'snow';
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uIsNight: { value: isNight ? 1.0 : 0.0 },
      uOvercast: { value: weather === 'storm' ? 0.85 : weather === 'rain' ? 0.55 : weather === 'snow' ? 0.35 : 0.0 },
      uSunDir: { value: new THREE.Vector3(0.39, 0.36, -0.85).normalize() },
      uMoonDir: { value: new THREE.Vector3(-0.24, 0.33, -0.91).normalize() },
    }),
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    matRef.current.uniforms.uIsNight.value = isNight ? 1.0 : 0.0;
    matRef.current.uniforms.uOvercast.value =
      weather === 'storm' ? 0.85 : weather === 'rain' ? 0.55 : weather === 'snow' ? 0.35 : 0.0;
  }, [isNight, weather]);

  return (
    <mesh frustumCulled={false}>
      <sphereGeometry args={[410, 32, 24]} />
      <shaderMaterial
        ref={matRef}
        side={THREE.BackSide}
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uIsNight;
          uniform float uOvercast;
          uniform vec3 uSunDir;
          uniform vec3 uMoonDir;
          varying vec3 vDir;

          void main() {
            vec3 d = normalize(vDir);
            float elev = clamp(d.y, -0.15, 1.0);
            float h = clamp(elev, 0.0, 1.0);

            // Day: Warm Scandinavian crisp golden-peach alpine horizon -> luminous fjord sky -> deep cerulean zenith
            vec3 dayHorizon = vec3(0.87, 0.90, 0.92);
            vec3 dayMid     = vec3(0.56, 0.76, 0.92);
            vec3 dayZenith  = vec3(0.24, 0.48, 0.78);
            vec3 daySky = mix(dayHorizon, dayMid, smoothstep(0.0, 0.28, h));
            daySky = mix(daySky, dayZenith, smoothstep(0.22, 0.88, h));

            // Warm golden Nordic sun scattering halo in Clear Daylight
            float sunDot = max(dot(d, uSunDir), 0.0);
            daySky += vec3(1.0, 0.90, 0.68) * pow(sunDot, 12.0) * 0.28 * (1.0 - uOvercast);
            daySky += vec3(1.0, 0.96, 0.84) * pow(sunDot, 120.0) * 0.45 * (1.0 - uOvercast);

            // Desaturate softly during Rain / Storm / Snow
            vec3 dayCloudy = mix(vec3(0.54, 0.62, 0.70), vec3(0.32, 0.41, 0.52), smoothstep(0.0, 0.8, h));
            daySky = mix(daySky, dayCloudy, uOvercast * 0.78);

            // Night: Rich Arctic teal-indigo twilight horizon -> deep starry obsidian-navy zenith
            vec3 nightHorizon = vec3(0.08, 0.17, 0.30);
            vec3 nightMid     = vec3(0.04, 0.09, 0.21);
            vec3 nightZenith  = vec3(0.015, 0.035, 0.10);
            vec3 nightSky = mix(nightHorizon, nightMid, smoothstep(0.0, 0.26, h));
            nightSky = mix(nightSky, nightZenith, smoothstep(0.22, 0.85, h));

            // Soft silver atmospheric moonlight scatter high around the Moon
            float moonDot = max(dot(d, uMoonDir), 0.0);
            nightSky += vec3(0.45, 0.68, 0.95) * pow(moonDot, 18.0) * 0.24 * (1.0 - uOvercast * 0.6);

            // Subtle emerald aurora ambient sky glow along northern horizon
            float northGlow = smoothstep(0.0, -0.8, d.z) * (1.0 - smoothstep(0.02, 0.45, h));
            nightSky += vec3(0.04, 0.16, 0.14) * northGlow * (1.0 - uOvercast * 0.6);

            vec3 col = mix(daySky, nightSky, uIsNight);
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

/** Realistic Procedural Cratered Full Arctic Moon high in the starry sky (ZERO mountain clipping!) */
function HighArcticMoon() {
  const moonTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d')!;
    const grad = ctx.createRadialGradient(118, 118, 18, 128, 128, 128);
    grad.addColorStop(0, '#fffef2');
    grad.addColorStop(0.68, '#f1f5e8');
    grad.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle lunar maria & soft crater shading
    const maria = [
      [92, 96, 36, 0.14],
      [148, 118, 44, 0.12],
      [112, 152, 28, 0.1],
      [168, 86, 22, 0.11],
      [78, 146, 20, 0.09],
      [136, 168, 24, 0.08],
    ];
    for (const [mx, my, mr, op] of maria) {
      const mg = ctx.createRadialGradient(mx, my, 2, mx, my, mr);
      mg.addColorStop(0, `rgba(100,116,139,${op})`);
      mg.addColorStop(1, 'rgba(100,116,139,0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => () => moonTex.dispose(), [moonTex]);

  // High & clear at y = 78, z = -225 — soaring well above EVERY mountain peak from Floors 88, 89, 90 & 91!
  return (
    <group position={[-56, 78, -225]}>
      <mesh>
        <sphereGeometry args={[7.4, 32, 32]} />
        <meshBasicMaterial map={moonTex} color="#fefce8" fog={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[12.8, 24, 24]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.14}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[21.0, 24, 24]} />
        <meshBasicMaterial
          color="#93c5fd"
          transparent
          opacity={0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog={false}
        />
      </mesh>
    </group>
  );
}

function RainAndStormParticles({ isStorm, isNight }: { isStorm: boolean; isNight: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => makeFourSideParticles(RAIN_COUNT, 11.5, 18.5), []);
  const ysRef = useRef<Float32Array>(Float32Array.from(seeds.map((s) => s.y)));

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.06);
    const speedMult = isStorm ? 1.4 : 0.92;
    const slantZ = isStorm ? 0.16 : 0.035;
    const thickness = isStorm ? 0.038 : 0.03;
    const baseLen = isStorm ? 1.48 : 1.05;

    for (let i = 0; i < RAIN_COUNT; i++) {
      const s = seeds[i];
      let y = ysRef.current[i] - s.speed * speedMult * dt;
      if (y < -15) y = 21;
      ysRef.current[i] = y;

      dummy.position.set(s.x, y, s.z);
      dummy.rotation.set(0, 0, slantZ);
      dummy.scale.set(thickness, baseLen * s.lengthScale, thickness);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, RAIN_COUNT]} frustumCulled={false}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial
        color={isNight ? '#bae6fd' : '#e0f2fe'}
        transparent
        opacity={isStorm ? 0.56 : 0.44}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

function SnowParticles({ isNight }: { isNight: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => makeFourSideParticles(SNOW_COUNT, 1.35, 2.75), []);
  const ysRef = useRef<Float32Array>(Float32Array.from(seeds.map((s) => s.y)));

  useFrame((state, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dt = Math.min(delta, 0.06);
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < SNOW_COUNT; i++) {
      const s = seeds[i];
      let y = ysRef.current[i] - s.speed * dt;
      if (y < -14) y = 20;
      ysRef.current[i] = y;

      const swayX = Math.sin(t * 0.75 + s.driftPhase) * 0.65;
      const swayZ = Math.cos(t * 0.65 + s.driftPhase) * 0.65;
      dummy.position.set(s.x + swayX, y, s.z + swayZ);
      dummy.rotation.set(t * 0.35, t * 0.45, 0);
      dummy.scale.setScalar(0.085 + (i % 4) * 0.022);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, SNOW_COUNT]} frustumCulled={false}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshBasicMaterial
        color={isNight ? '#e0f2fe' : '#ffffff'}
        transparent
        opacity={0.86}
        depthWrite={false}
      />
    </instancedMesh>
  );
}

/** Gentle distant sheet-lightning & soft muffled thunder for cozy rainy-night storm ambience */
function StormLightning() {
  const lightRef = useRef<THREE.DirectionalLight>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const timerRef = useRef(5.5);
  const flashRef = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.08);
    timerRef.current -= dt;

    if (timerRef.current <= 0) {
      flashRef.current = 1.0;
      timerRef.current = 8.5 + Math.random() * 8.5;
      audioEngine.playThunderRumble();
      if (glowRef.current) {
        const angle = Math.random() * Math.PI * 2;
        glowRef.current.position.set(Math.cos(angle) * 110, 32, Math.sin(angle) * 110);
      }
    }

    if (flashRef.current > 0) {
      flashRef.current = Math.max(0, flashRef.current - dt * 2.2);
    }

    if (lightRef.current) {
      lightRef.current.intensity = flashRef.current * 2.6;
    }
    if (glowRef.current) {
      glowRef.current.visible = flashRef.current > 0.12;
      const mat = glowRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = flashRef.current * 0.22;
    }
  });

  return (
    <group>
      <directionalLight ref={lightRef} position={[-20, 45, -55]} intensity={0} color="#dbeafe" />
      <mesh ref={glowRef} position={[12, 32, -110]} visible={false}>
        <sphereGeometry args={[30, 16, 12]} />
        <meshBasicMaterial color="#bae6fd" transparent opacity={0.2} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Graceful Swept-Wing Nordic Seabirds gliding calmly across the high fjord valley in Daylight */
function DistantFjordBirds({ isNight }: { isNight: boolean }) {
  const flockRef = useRef<THREE.Group>(null);

  const wingGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.quadraticCurveTo(0.45, 0.18, 1.05, -0.08);
    shape.quadraticCurveTo(0.45, -0.05, 0, -0.22);
    shape.closePath();
    const g = new THREE.ShapeGeometry(shape);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  useEffect(() => () => wingGeo.dispose(), [wingGeo]);

  useFrame((state) => {
    if (!flockRef.current || isNight) return;
    const t = state.clock.getElapsedTime();
    flockRef.current.children.forEach((bird, idx) => {
      const angle = t * (0.068 + idx * 0.008) + idx * 1.15;
      const rad = 66 + idx * 14;
      bird.position.set(
        Math.cos(angle) * rad,
        15 + Math.sin(t * 0.65 + idx) * 2.4 + idx * 1.6,
        Math.sin(angle) * rad - 28
      );
      bird.rotation.y = -angle;
      const flap = Math.sin(t * 4.4 + idx * 2.1) * 0.34;
      bird.children[0].rotation.z = flap;
      bird.children[1].rotation.z = -flap;
    });
  });

  if (isNight) return null;

  return (
    <group ref={flockRef}>
      {[0, 1, 2, 3, 4].map((idx) => (
        <group key={`bird-${idx}`}>
          <mesh geometry={wingGeo}>
            <meshBasicMaterial color="#f8fafc" side={THREE.DoubleSide} />
          </mesh>
          <mesh geometry={wingGeo} scale={[-1, 1, 1]}>
            <meshBasicMaterial color="#f8fafc" side={THREE.DoubleSide} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function WeatherAndSky() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const weather = useWatchtowerStore((s) => s.weather);
  const isNight = atmosphere === 'ops';

  return (
    <group>
      {/* 1. Cinematic Atmospheric GLSL Sky Dome (Replaces flat color with realistic horizon-to-zenith sky!) */}
      <AtmosphericSkyDome isNight={isNight} weather={weather} />

      {/* 2. Crisp Nordic Night Starfield twinkling high above the mountains & Aurora Borealis */}
      {isNight && (
        <Stars
          radius={235}
          depth={90}
          count={weather === 'clear' ? 4800 : weather === 'snow' ? 3000 : 1500}
          factor={4.2}
          saturation={0.34}
          fade
          speed={0.28}
        />
      )}

      {/* 3. High Cratered Arctic Moon soaring well above the North mountain peaks! */}
      {isNight && <HighArcticMoon />}

      {/* 4. Warm Nordic Alpine Sun Disc & Golden Halo high in Clear Daylight Mode */}
      {!isNight && weather === 'clear' && (
        <group position={[96, 86, -215]}>
          <mesh>
            <sphereGeometry args={[7.2, 24, 24]} />
            <meshBasicMaterial color="#fffbeb" fog={false} />
          </mesh>
          <mesh>
            <sphereGeometry args={[15.5, 20, 20]} />
            <meshBasicMaterial
              color="#fde68a"
              transparent
              opacity={0.22}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              fog={false}
            />
          </mesh>
        </group>
      )}

      {/* 5. 360-Degree Four-Window Weather Particle Systems */}
      {(weather === 'rain' || weather === 'storm') && (
        <RainAndStormParticles isStorm={weather === 'storm'} isNight={isNight} />
      )}
      {weather === 'storm' && <StormLightning />}
      {weather === 'snow' && <SnowParticles isNight={isNight} />}

      {/* 6. Graceful Swept-Wing Fjord Seabirds in Daylight */}
      <DistantFjordBirds isNight={isNight} />
    </group>
  );
}
