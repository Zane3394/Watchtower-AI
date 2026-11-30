import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

export const FJORD_WATER_Y = -28;

/** Deterministic smooth value noise for natural Nordic glacial ridge sculpting */
function hash2(x: number, z: number): number {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function smoothNoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);

  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);

  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

/** Multi-octave ridged fBm producing dramatic craggy Norwegian alpine peaks & steep fjord cliffs */
function ridgedFbm(x: number, z: number): number {
  let sum = 0;
  let amp = 0.54;
  let freq = 0.015;
  for (let i = 0; i < 6; i++) {
    const n = smoothNoise(x * freq, z * freq);
    const ridge = 1.0 - Math.abs(n * 2.0 - 1.0);
    sum += ridge * ridge * amp;
    freq *= 2.1;
    amp *= 0.48;
  }
  return sum;
}

/** Evaluates terrain elevation above FJORD_WATER_Y (negative = submerged fjord lake basin) */
export function sampleFjordHeight(x: number, z: number): number {
  const distFromCenter = Math.hypot(x, z);

  // 1. Scenic enclosed Norwegian Fjord winding gracefully from South Cove to North Glacial Bay
  const channelCenterX =
    Math.sin(z * 0.013) * 18 +
    (z < -70 ? (z + 70) * -0.14 : 0) +
    (z > 65 ? (z - 65) * 0.16 : 0);
  const distFromChannel = Math.abs(x - channelCenterX);
  const channelHalfWidth = 42 + Math.sin(z * 0.02 + 0.8) * 5;

  let waterMask = THREE.MathUtils.smoothstep(distFromChannel, channelHalfWidth * 0.78, channelHalfWidth * 1.6);

  // Carve the scenic Western village bay right in front of the Lofoten Rorbuer cottages
  const westBayDist = Math.hypot((x + 30) * 0.9, (z - 2) * 0.78);
  const westBayMask = THREE.MathUtils.smoothstep(westBayDist, 18, 36);
  waterMask = Math.min(waterMask, westBayMask);

  // Keep our cantilevered Glass Sanctuary clear (anchored by its sculpted basalt cliff base)
  const centerClear = THREE.MathUtils.smoothstep(distFromCenter, 24, 44);
  waterMask = Math.min(waterMask, centerClear);

  // Keep open deep water cleanly around the Lighthouse Skerry at (28, -56) so it never clips slopes!
  const lhClear = THREE.MathUtils.smoothstep(Math.hypot(x - 28, z + 56), 12, 24);
  waterMask = Math.min(waterMask, lhClear);

  // 2. ENCLOSE BOTH ENDS + FULL 360° OUTER RIM so the fjord lake NEVER leads to an open edge!
  const northClosure = THREE.MathUtils.smoothstep(-z, 128, 174);
  const southClosure = THREE.MathUtils.smoothstep(z, 112, 162);
  const outerRimClosure = THREE.MathUtils.smoothstep(distFromCenter, 166, 205);
  waterMask = Math.max(waterMask, northClosure, southClosure, outerRimClosure);

  // 3. Gentle coastal terrace for the West Waterfront Nordic Village (x: -66..-38, z: -26..24)
  const villageDist = Math.hypot((x + 52) / 17, (z + 2) / 24);
  const villageFlat = 1.0 - THREE.MathUtils.smoothstep(villageDist, 0.55, 1.15);

  // 4. Dramatic rising fjord walls & jagged alpine glacier peaks
  const ridge = ridgedFbm(x + 42, z - 19);
  const fineCrag = (smoothNoise(x * 0.095, z * 0.095) - 0.5) * 4.8;
  const radialBoost = THREE.MathUtils.smoothstep(distFromCenter, 52, 185);
  let mountainH = waterMask * (12 + ridge * 64 * (0.44 + radialBoost * 0.85) + fineCrag);

  // Sculpted Framing Mountain Massifs on the North-West & North-East flanks (dramatic V-vista!)
  const nwFlank = Math.hypot((x + 92) / 56, (z + 124) / 54);
  if (nwFlank < 1.3) {
    const p = Math.pow(Math.max(0, 1 - nwFlank / 1.3), 1.48);
    mountainH = Math.max(mountainH, p * (48 + ridge * 22));
  }
  const neFlank = Math.hypot((x - 92) / 58, (z + 120) / 52);
  if (neFlank < 1.3) {
    const p = Math.pow(Math.max(0, 1 - neFlank / 1.3), 1.48);
    mountainH = Math.max(mountainH, p * (46 + ridge * 22));
  }

  // Overlapping Northern Glacial Headland closing the far North bend naturally (leaves wide sky for Moon & Aurora!)
  const northBendPeak = Math.hypot((x - 10) / 96, (z + 188) / 46);
  if (northBendPeak < 1.35) {
    const p = Math.pow(Math.max(0, 1 - northBendPeak / 1.35), 1.5);
    mountainH = Math.max(mountainH, p * (32 + ridge * 18));
  }

  // Enchanting Southern Fjord Mountain Amphitheater closing the South bay cleanly
  const southAmphitheater = Math.hypot((x + 8) / 108, (z - 178) / 52);
  if (southAmphitheater < 1.35) {
    const p = Math.pow(Math.max(0, 1 - southAmphitheater / 1.35), 1.45);
    mountainH = Math.max(mountainH, p * (42 + ridge * 20));
  }

  // Dramatic East Cliff Wall (home to the cascading twin silver waterfalls)
  const eastWallDist = Math.hypot((x - 92) / 36, (z + 18) / 56);
  if (eastWallDist < 1.2) {
    const wallProfile = Math.pow(Math.max(0, 1 - eastWallDist / 1.2), 1.35);
    mountainH = Math.max(mountainH, wallProfile * (46 + ridge * 18));
  }

  // Cozy forested rocky islet sitting naturally in the Southern cove bay
  const southIslet = Math.hypot((x + 16) / 16, (z - 76) / 14);
  if (southIslet < 1.0) {
    const p = Math.pow(1 - southIslet, 1.35);
    mountainH = Math.max(mountainH, p * (9.5 + ridge * 4.0));
  }

  // Flatten the village shoreline terrace smoothly to 1.45m above water so cabins & docks nestle cleanly
  if (villageFlat > 0.01) {
    mountainH = THREE.MathUtils.lerp(mountainH, 1.45, villageFlat * 0.92);
  }

  return mountainH < 0.25 ? -3.5 : mountainH;
}

/** High-Resolution 192x192 Sculpted 360° Nordic Fjord Mountain Panorama with 6-Layer Geological Biome Shading */
function FjordMountainLandscape({ isStudio, isSnow }: { isStudio: boolean; isSnow: boolean }) {
  const geometry = useMemo(() => {
    const size = 480;
    const segs = 192;
    const geo = new THREE.PlaneGeometry(size, size, segs, segs);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(pos.count * 3);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, sampleFjordHeight(x, z));
    }
    geo.computeVertexNormals();

    const norm = geo.attributes.normal as THREE.BufferAttribute;
    const colWetBasalt = new THREE.Color(isStudio ? '#2b3440' : '#111926');
    const colForest = new THREE.Color(isStudio ? '#1d402f' : '#0f261e');
    const colAlpineMoss = new THREE.Color(isStudio ? '#3b5c42' : '#183329');
    const colDarkGranite = new THREE.Color(isStudio ? '#4a5565' : '#212d3f');
    const colIceBlue = new THREE.Color(isStudio ? '#cfe2f3' : '#6c8eb5');
    const colSnow = new THREE.Color(isStudio ? '#f8fafc' : '#bfd6ef');
    const tmp = new THREE.Color();

    const snowLine = isSnow ? 9.5 : 21.0;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = norm.getY(i); // 1 = flat, < 0.65 = sheer cliff
      const nMacro = smoothNoise(x * 0.045, z * 0.045);
      const nMicro = smoothNoise(x * 0.16, z * 0.16);

      if (y < 1.6) {
        // Dark wet coastal basalt shoreline rock
        tmp.copy(colWetBasalt).lerp(colDarkGranite, nMicro * 0.35);
      } else if (y < snowLine + nMacro * 9.0) {
        // Deep fjord spruce-moss slopes breaking into sheer slate granite cliffs
        const cliffFactor = THREE.MathUtils.smoothstep(0.84 - ny, 0.04, 0.32);
        tmp.copy(colForest).lerp(colAlpineMoss, nMacro * 0.72);
        tmp.lerp(colDarkGranite, cliffFactor * 0.92);
        // Subtle crevice darkening on rocky micro-ridges
        tmp.multiplyScalar(0.86 + nMicro * 0.24);
        if (isSnow && ny > 0.66) {
          tmp.lerp(colSnow, 0.52 * THREE.MathUtils.smoothstep(y, 1.8, 10.5));
        }
      } else {
        // High alpine glacier zone: dark granite cliff veins + blue-tinted glacial shadows + crisp snow crowns!
        const snowBlend = THREE.MathUtils.smoothstep(y, snowLine + nMacro * 6.5, snowLine + 17.5);
        const cliffReveal = THREE.MathUtils.smoothstep(0.74 - ny, 0.04, 0.34);
        const snowCol = colIceBlue.clone().lerp(colSnow, THREE.MathUtils.smoothstep(ny, 0.55, 0.92));
        tmp.copy(colDarkGranite).lerp(snowCol, snowBlend * (1.0 - cliffReveal * 0.74));
      }

      colors[i * 3] = tmp.r;
      colors[i * 3 + 1] = tmp.g;
      colors[i * 3 + 2] = tmp.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [isStudio, isSnow]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry} position={[0, FJORD_WATER_Y, 0]} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.88} metalness={0.04} />
    </mesh>
  );
}

/** Natural Coastal Basalt Boulders scattered organically along the waterline & headland shores */
function ShorelineBoulders({ isStudio }: { isStudio: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const boulders = useMemo(() => {
    const list: { x: number; y: number; z: number; sx: number; sy: number; sz: number; ry: number }[] = [];
    const hash = (n: number, salt: number) => {
      const v = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453123;
      return v - Math.floor(v);
    };
    let attempts = 0;
    while (list.length < 75 && attempts < 1400) {
      attempts++;
      const ang = hash(attempts, 1) * Math.PI * 2;
      const rad = 22 + hash(attempts, 2) * 105;
      const x = Math.cos(ang) * rad;
      const z = Math.sin(ang) * rad;
      // Keep pier & lighthouse skerry clear
      if (x > -46 && x < -22 && z > -22 && z < 24) continue;
      if (Math.hypot(x - 28, z + 56) < 13) continue;

      const h = sampleFjordHeight(x, z);
      if (h > -0.6 && h < 2.2) {
        const s = 1.2 + hash(attempts, 3) * 2.4;
        list.push({
          x,
          y: FJORD_WATER_Y + Math.max(-0.2, h - 0.35),
          z,
          sx: s * (0.9 + hash(attempts, 4) * 0.5),
          sy: s * (0.45 + hash(attempts, 5) * 0.4),
          sz: s * (0.85 + hash(attempts, 6) * 0.5),
          ry: hash(attempts, 7) * Math.PI * 2,
        });
      }
    }
    return list;
  }, []);

  useEffect(() => {
    const m = meshRef.current;
    if (!m) return;
    boulders.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(0.1, b.ry, 0.08);
      dummy.scale.set(b.sx, b.sy, b.sz);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [boulders, dummy]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, boulders.length]}>
      <dodecahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color={isStudio ? '#46515e' : '#1b2433'} roughness={0.92} />
    </instancedMesh>
  );
}

/** Drifting Low Fjord Valley Mist Veils floating lazily above the water & cliff bases */
function FjordValleyMist({ isNight }: { isNight: boolean }) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIsNight: { value: isNight ? 1.0 : 0.0 },
    }),
    []
  );

  useEffect(() => {
    if (matRef.current) matRef.current.uniforms.uIsNight.value = isNight ? 1.0 : 0.0;
  }, [isNight]);

  useFrame((_, delta) => {
    if (matRef.current) matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
  });

  const mistBands: Array<{ pos: [number, number, number]; rotY: number; w: number; h: number }> = [
    { pos: [0, FJORD_WATER_Y + 9.5, -108], rotY: 0.04, w: 180, h: 22 },
    { pos: [-66, FJORD_WATER_Y + 11.0, -42], rotY: 1.28, w: 145, h: 20 },
    { pos: [66, FJORD_WATER_Y + 10.5, -36], rotY: -1.35, w: 145, h: 20 },
    { pos: [4, FJORD_WATER_Y + 10.0, 108], rotY: 3.1, w: 170, h: 22 },
  ];

  return (
    <group>
      {mistBands.map((b, i) => (
        <mesh key={`mist-${i}`} position={b.pos} rotation={[0, b.rotY, 0]}>
          <planeGeometry args={[b.w, b.h]} />
          <shaderMaterial
            ref={i === 0 ? matRef : undefined}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            vertexShader={`
              varying vec2 vUv;
              void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
              }
            `}
            fragmentShader={`
              uniform float uTime;
              uniform float uIsNight;
              varying vec2 vUv;

              void main() {
                float x = vUv.x;
                float y = vUv.y;
                float edgeX = smoothstep(0.0, 0.22, x) * smoothstep(1.0, 0.78, x);
                float edgeY = smoothstep(0.0, 0.35, y) * smoothstep(1.0, 0.15, y);
                float drift = 0.5 + 0.5 * sin(x * 9.0 + uTime * 0.18) * cos(x * 16.0 - uTime * 0.12 + y * 3.0);
                float alpha = edgeX * edgeY * (0.45 + 0.55 * drift) * mix(0.22, 0.14, uIsNight);
                vec3 col = mix(vec3(0.88, 0.94, 0.99), vec3(0.26, 0.42, 0.62), uIsNight);
                gl_FragColor = vec4(col, alpha);
              }
            `}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Custom GLSL Glacial Rippling Fjord Water with Rich Fresnel Reflections, Sun/Moon Path & Aurora Shimmer */
function FjordWaterSurface({
  isNight,
  weather,
}: {
  isNight: boolean;
  weather: 'clear' | 'rain' | 'storm' | 'snow';
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIsNight: { value: isNight ? 1.0 : 0.0 },
      uRain: { value: weather === 'rain' || weather === 'storm' ? 1.0 : 0.0 },
      uAuroraStrength: { value: isNight ? (weather === 'clear' || weather === 'snow' ? 1.0 : 0.45) : 0.0 },
    }),
    []
  );

  useEffect(() => {
    if (!matRef.current) return;
    matRef.current.uniforms.uIsNight.value = isNight ? 1.0 : 0.0;
    matRef.current.uniforms.uRain.value = weather === 'rain' || weather === 'storm' ? 1.0 : 0.0;
    matRef.current.uniforms.uAuroraStrength.value = isNight
      ? weather === 'clear' || weather === 'snow'
        ? 1.0
        : 0.45
      : 0.0;
  }, [isNight, weather]);

  useFrame((_, delta) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    }
  });

  return (
    <mesh position={[0, FJORD_WATER_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[620, 620, 1, 1]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={`
          varying vec3 vWorldPos;
          void main() {
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vWorldPos = wp.xyz;
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform float uIsNight;
          uniform float uRain;
          uniform float uAuroraStrength;
          varying vec3 vWorldPos;

          void main() {
            vec2 p = vWorldPos.xz;
            float t = uTime;

            // Layered serene glacial fjord ripples
            float w1 = sin(p.x * 0.16 + t * 0.85 + sin(p.y * 0.09 + t * 0.38) * 1.4);
            float w2 = sin(p.y * 0.22 - t * 0.72 + cos(p.x * 0.11 - t * 0.34) * 1.2);
            float w3 = sin((p.x + p.y) * 0.34 + t * 1.25) * 0.45;
            float w4 = cos((p.x - p.y) * 0.52 - t * 1.55) * 0.22;
            float ripple = (w1 + w2 + w3 + w4) * 0.3;

            vec3 normal = normalize(vec3(
              (cos(p.x * 0.16 + t * 0.85) * 0.055 + cos((p.x + p.y) * 0.34 + t * 1.25) * 0.028) * (1.0 + uRain * 0.75),
              1.0,
              (cos(p.y * 0.22 - t * 0.72) * 0.055 - sin((p.x - p.y) * 0.32 + t * 1.15) * 0.028) * (1.0 + uRain * 0.75)
            ));

            vec3 viewDir = normalize(cameraPosition - vWorldPos);
            float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.4);

            // Authentic Norwegian deep glacial teal-sapphire -> luminous sky reflection
            vec3 dayDeep = vec3(0.03, 0.19, 0.30);
            vec3 dayHorizon = vec3(0.56, 0.75, 0.88);
            vec3 nightDeep = vec3(0.02, 0.06, 0.14);
            vec3 nightHorizon = vec3(0.09, 0.19, 0.34);

            vec3 deepCol = mix(dayDeep, nightDeep, uIsNight);
            vec3 horizonCol = mix(dayHorizon, nightHorizon, uIsNight);
            vec3 col = mix(deepCol, horizonCol, clamp(fresnel * 0.9 + 0.06, 0.0, 1.0));

            // Crisp sunlight / moonlight glitter across wavelets
            col += vec3(0.06, 0.10, 0.14) * smoothstep(0.32, 0.92, ripple) * (1.0 - uIsNight * 0.4);

            // Specular path aligned to our High Sun (+96, 86, -215) and High Moon (-56, 78, -225)
            vec3 lightDir = normalize(mix(vec3(0.39, 0.36, -0.85), vec3(-0.24, 0.33, -0.91), uIsNight));
            vec3 halfVec = normalize(lightDir + viewDir);
            float spec = pow(max(dot(normal, halfVec), 0.0), mix(52.0, 74.0, uIsNight));
            vec3 specCol = mix(vec3(1.0, 0.95, 0.80), vec3(0.86, 0.94, 1.0), uIsNight);
            col += specCol * spec * mix(0.95, 1.3, uIsNight);

            // Shimmering Emerald & Cyan Aurora Borealis reflection on the northern fjord water!
            float northMask = smoothstep(30.0, -90.0, p.y);
            float auroraWave = 0.5 + 0.5 * sin(p.x * 0.052 + t * 0.42 + ripple * 2.6);
            float auroraBand = smoothstep(0.22, 0.94, auroraWave) * northMask * uAuroraStrength;
            vec3 auroraGlow = mix(vec3(0.08, 0.82, 0.60), vec3(0.18, 0.66, 0.94), 0.5 + 0.5 * sin(p.x * 0.03 - t * 0.25));
            col += auroraGlow * auroraBand * (0.28 + fresnel * 0.48);

            // Warm golden harbor glow reflecting off the water right beside the Rorbuer village pier!
            float villageProx = exp(-length(p - vec2(-34.0, 2.0)) * 0.055);
            col += vec3(0.95, 0.65, 0.25) * villageProx * (0.14 + uIsNight * 0.34) * (0.7 + 0.3 * ripple);

            // Distance mist blend
            float dist = length(p);
            float mist = smoothstep(145.0, 240.0, dist);
            vec3 mistCol = mix(vec3(0.76, 0.85, 0.93), vec3(0.07, 0.14, 0.26), uIsNight);
            col = mix(col, mistCol, mist * 0.82);

            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

/** Sweeping, luminous Custom-GLSL Northern Lights (Aurora Borealis) curtains in Night Mode */
function AuroraBorealis({
  isNight,
  weather,
}: {
  isNight: boolean;
  weather: 'clear' | 'rain' | 'storm' | 'snow';
}) {
  const matARef = useRef<THREE.ShaderMaterial>(null);
  const matBRef = useRef<THREE.ShaderMaterial>(null);
  const matCRef = useRef<THREE.ShaderMaterial>(null);

  const ribbons = useMemo(() => {
    const makeArcGeo = (radius: number, height: number, arcSpan: number, startAngle: number) => {
      const segsX = 96;
      const segsY = 14;
      const geo = new THREE.PlaneGeometry(1, height, segsX, segsY);
      const pos = geo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const u = pos.getX(i) + 0.5;
        const v = pos.getY(i);
        const angle = startAngle + u * arcSpan;
        const waveR = radius + Math.sin(u * Math.PI * 3.0) * 14.0 + Math.cos(u * Math.PI * 5.0) * 6.0;
        const x = Math.cos(angle) * waveR;
        const z = Math.sin(angle) * waveR;
        pos.setXYZ(i, x, v, z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    return [
      { geo: makeArcGeo(146, 38, Math.PI * 0.88, -Math.PI * 0.94), y: 24, speed: 0.42, phase: 0.0, tint: 0.1 },
      { geo: makeArcGeo(176, 46, Math.PI * 0.96, -Math.PI * 0.88), y: 36, speed: 0.31, phase: 2.3, tint: 0.5 },
      { geo: makeArcGeo(156, 34, Math.PI * 0.74, -Math.PI * 0.46), y: 22, speed: 0.36, phase: 4.1, tint: 0.28 },
    ];
  }, []);

  useEffect(() => () => ribbons.forEach((r) => r.geo.dispose()), [ribbons]);

  const strength = !isNight ? 0 : weather === 'clear' || weather === 'snow' ? 1.0 : weather === 'rain' ? 0.52 : 0.32;

  const makeUniforms = (phase: number, tint: number) => ({
    uTime: { value: 0 },
    uStrength: { value: strength },
    uPhase: { value: phase },
    uTint: { value: tint },
  });

  const uniformsA = useMemo(() => makeUniforms(0.0, 0.0), []);
  const uniformsB = useMemo(() => makeUniforms(2.3, 0.45), []);
  const uniformsC = useMemo(() => makeUniforms(4.1, 0.25), []);

  useEffect(() => {
    [matARef, matBRef, matCRef].forEach((ref) => {
      if (ref.current) ref.current.uniforms.uStrength.value = strength;
    });
  }, [strength]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (matARef.current) matARef.current.uniforms.uTime.value += dt * 0.42;
    if (matBRef.current) matBRef.current.uniforms.uTime.value += dt * 0.31;
    if (matCRef.current) matCRef.current.uniforms.uTime.value += dt * 0.36;
  });

  if (!isNight) return null;

  const vertexShader = `
    uniform float uTime;
    uniform float uPhase;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      vec3 p = position;
      float sway = sin(uv.x * 10.0 + uTime * 1.15 + uPhase) * 4.5 + cos(uv.x * 17.0 - uTime * 0.8 + uPhase) * 2.2;
      p.x += sway * (0.4 + uv.y * 0.8);
      p.z += cos(uv.x * 8.0 + uTime * 0.9 + uPhase) * 3.5;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform float uStrength;
    uniform float uPhase;
    uniform float uTint;
    varying vec2 vUv;

    void main() {
      float x = vUv.x;
      float y = vUv.y;
      float edgeFade = smoothstep(0.0, 0.16, x) * smoothstep(1.0, 0.84, x);

      float fold1 = 0.5 + 0.5 * sin(x * 26.0 + uTime * 1.4 + uPhase + sin(x * 7.0 - uTime * 0.6) * 2.2);
      float fold2 = 0.5 + 0.5 * sin(x * 54.0 - uTime * 2.1 + uPhase * 1.7);
      float fold3 = 0.5 + 0.5 * sin(x * 11.0 + uTime * 0.55 + uPhase);
      float rays = pow(fold1 * 0.6 + fold2 * 0.4, 1.35) * (0.45 + 0.55 * fold3);

      float bottomMask = smoothstep(0.0, 0.18, y);
      float topFade = pow(1.0 - smoothstep(0.16, 1.0, y), 1.45);
      float verticalProfile = bottomMask * topFade;

      vec3 colEmerald = vec3(0.14, 0.96, 0.58);
      vec3 colCyan    = vec3(0.12, 0.82, 0.95);
      vec3 colViolet  = vec3(0.64, 0.34, 0.98);

      vec3 color = mix(colEmerald, colCyan, smoothstep(0.15, 0.56, y));
      color = mix(color, colViolet, smoothstep(0.52, 0.92, y + uTint * 0.25));

      float alpha = edgeFade * verticalProfile * rays * 0.66 * uStrength;
      gl_FragColor = vec4(color * (1.15 + rays * 0.45), alpha);
    }
  `;

  const mats = [
    { ref: matARef, uniforms: uniformsA },
    { ref: matBRef, uniforms: uniformsB },
    { ref: matCRef, uniforms: uniformsC },
  ];

  return (
    <group>
      {ribbons.map((r, idx) => (
        <mesh key={`aurora-${idx}`} geometry={r.geo} position={[0, r.y, 0]} frustumCulled={false}>
          <shaderMaterial
            ref={mats[idx].ref}
            uniforms={mats[idx].uniforms}
            vertexShader={vertexShader}
            fragmentShader={fragmentShader}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Custom GLSL Animated Cascading Silver Waterfalls plunging down the East fjord cliff into billowing mist */
function FjordWaterfalls({ isStudio }: { isStudio: boolean }) {
  const wfMatRef = useRef<THREE.ShaderMaterial>(null);
  const mistGroupRef = useRef<THREE.Group>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uIsStudio: { value: isStudio ? 1.0 : 0.0 },
    }),
    []
  );

  useEffect(() => {
    if (wfMatRef.current) wfMatRef.current.uniforms.uIsStudio.value = isStudio ? 1.0 : 0.0;
  }, [isStudio]);

  useFrame((state, delta) => {
    if (wfMatRef.current) wfMatRef.current.uniforms.uTime.value += Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    if (mistGroupRef.current) {
      mistGroupRef.current.children.forEach((child, i) => {
        const s = 1.0 + Math.sin(t * 1.6 + i * 1.3) * 0.16;
        child.scale.set(s, 0.58 + Math.cos(t * 1.2 + i) * 0.08, s);
      });
    }
  });

  const wfFrag = `
    uniform float uTime;
    uniform float uIsStudio;
    varying vec2 vUv;
    void main() {
      float edgeX = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
      float edgeY = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.85, vUv.y);
      float flow1 = 0.5 + 0.5 * sin(vUv.y * 28.0 + uTime * 7.5 + sin(vUv.x * 12.0) * 1.5);
      float flow2 = 0.5 + 0.5 * sin(vUv.y * 52.0 + uTime * 11.0 + vUv.x * 18.0);
      float foam = pow(flow1 * 0.6 + flow2 * 0.4, 1.15);
      vec3 waterCol = mix(vec3(0.55, 0.78, 0.94), vec3(0.95, 0.99, 1.0), foam);
      waterCol *= mix(0.72, 1.05, uIsStudio);
      float alpha = edgeX * edgeY * (0.42 + foam * 0.48);
      gl_FragColor = vec4(waterCol, alpha);
    }
  `;

  return (
    <group>
      {/* Main Silver Cascade plunging down East cliff face */}
      <group position={[66, FJORD_WATER_Y, -24]} rotation={[0, -Math.PI * 0.56, 0]}>
        <mesh position={[0, 14.5, 0]} rotation={[0.16, 0, 0]}>
          <planeGeometry args={[4.2, 31]} />
          <shaderMaterial
            ref={wfMatRef}
            uniforms={uniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
            fragmentShader={wfFrag}
          />
        </mesh>
      </group>

      {/* Secondary Delicate Twin Cascade slightly north */}
      <group position={[72, FJORD_WATER_Y, -46]} rotation={[0, -Math.PI * 0.62, 0]}>
        <mesh position={[0, 13, 0]} rotation={[0.18, 0, 0]}>
          <planeGeometry args={[2.5, 28]} />
          <shaderMaterial
            uniforms={uniforms}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
            vertexShader={`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
            fragmentShader={wfFrag}
          />
        </mesh>
      </group>

      {/* Billowing Layered Waterfall Base Mist Plumes */}
      <group ref={mistGroupRef}>
        {[
          { pos: [63.5, FJORD_WATER_Y + 0.9, -23.5] as [number, number, number], r: 5.2 },
          { pos: [65.0, FJORD_WATER_Y + 2.2, -25.0] as [number, number, number], r: 3.6 },
          { pos: [69.8, FJORD_WATER_Y + 0.8, -45.2] as [number, number, number], r: 3.8 },
        ].map((m, idx) => (
          <mesh key={`wfmist-${idx}`} position={m.pos}>
            <sphereGeometry args={[m.r, 14, 10]} />
            <meshBasicMaterial
              color={isStudio ? '#f0f9ff' : '#bae6fd'}
              transparent
              opacity={isStudio ? 0.32 : 0.22}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/**
 * GROUNDED MULTI-STORY NORDIC OBSERVATORY TOWER, CANTILEVERED SKY-TERRACE,
 * SCULPTED BASALT CLIFF ISLAND & VILLAGE PEDESTRIAN BRIDGE
 * Dynamically locks flush to the active floor slab (Floors 88, 89, 90, or 91) with ZERO air gap
 * so Watchtower AI always feels solidly engineered, grounded in granite, and connected to the village!
 */
function SanctuaryCliffBase({ isStudio }: { isStudio: boolean }) {
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const worldShiftY = (activeDomain - 1) * 5.2; // 0 (Fl.88), 5.2 (Fl.89), 10.4 (Fl.90), 15.6 (Fl.91)
  const activeSlabBottomY = worldShiftY - 1.94; // exact underside of the active floor slab!
  const cliffTopY = -16.8; // solid rock podium terrace high above fjord water (FJORD_WATER_Y = -28)
  const towerHeight = activeSlabBottomY - cliffTopY;
  const towerCenterY = cliffTopY + towerHeight / 2;

  // Compute stacked lower architectural stories every 5.2m below the active floor
  const lowerStoryCount = Math.max(2, Math.floor(towerHeight / 5.2));
  const lowerStories = Array.from({ length: lowerStoryCount }, (_, i) => activeSlabBottomY - (i + 1) * 5.2);

  const concreteCol = isStudio ? '#475569' : '#1e293b';
  const darkSteelCol = isStudio ? '#273140' : '#0f172a';
  const timberSoffitCol = isStudio ? '#7c4a27' : '#3b2416';
  const rockMainCol = isStudio ? '#46515e' : '#1a2332';
  const rockWetCol = isStudio ? '#2f3944' : '#111824';

  return (
    <group>
      {/* ========================================================================== */}
      {/* 1. WRAP-AROUND CANTILEVERED EXTERIOR SKY-TERRACE BALCONY (FLUSH TO FLOOR!) */}
      {/* ========================================================================== */}
      <group position={[0, activeSlabBottomY, 1.0]}>
        {/* Broad Exterior Basalt & Timber Architectural Terrace Slab projecting 1.6m outside all 4 glass walls! */}
        <mesh position={[0, -0.18, 0]} receiveShadow>
          <boxGeometry args={[37.8, 0.42, 28.8]} />
          <meshStandardMaterial color={concreteCol} roughness={0.52} metalness={0.18} />
        </mesh>
        {/* Warm Nordic Cedar Architectural Underside Soffit Band */}
        <mesh position={[0, -0.44, 0]}>
          <boxGeometry args={[36.4, 0.14, 27.4]} />
          <meshStandardMaterial color={timberSoffitCol} roughness={0.55} />
        </mesh>
        {/* Perimeter Brushed-Metal Coping Trim + Subtle Recessed Edge Light */}
        {[
          { pos: [0, 0.04, -14.32] as [number, number, number], size: [37.9, 0.09, 0.18] as [number, number, number] },
          { pos: [0, 0.04, 14.32] as [number, number, number], size: [37.9, 0.09, 0.18] as [number, number, number] },
          { pos: [-18.82, 0.04, 0] as [number, number, number], size: [0.18, 0.09, 28.8] as [number, number, number] },
          { pos: [18.82, 0.04, 0] as [number, number, number], size: [0.18, 0.09, 28.8] as [number, number, number] },
        ].map((edge, idx) => (
          <mesh key={`coping-${idx}`} position={edge.pos}>
            <boxGeometry args={edge.size} />
            <meshStandardMaterial color={darkSteelCol} metalness={0.72} roughness={0.28} />
          </mesh>
        ))}
        {/* Sleek Exterior Glass Balcony Parapet Railings around the Cantilevered Terrace */}
        {[
          { pos: [0, 0.56, -14.28] as [number, number, number], size: [37.5, 0.96, 0.06] as [number, number, number] },
          { pos: [0, 0.56, 14.28] as [number, number, number], size: [37.5, 0.96, 0.06] as [number, number, number] },
          { pos: [-18.78, 0.56, 0] as [number, number, number], size: [0.06, 0.96, 28.5] as [number, number, number] },
          { pos: [18.78, 0.56, 0] as [number, number, number], size: [0.06, 0.96, 28.5] as [number, number, number] },
        ].map((rail, idx) => (
          <mesh key={`terrace-rail-${idx}`} position={rail.pos}>
            <boxGeometry args={rail.size} />
            <meshPhysicalMaterial
              color={isStudio ? '#cbd5e1' : '#93c5fd'}
              transparent
              opacity={0.2}
              roughness={0.08}
            />
          </mesh>
        ))}
        {/* Subtle Warm Architectural Perimeter Downlight Strip */}
        {[
          { pos: [0, -0.4, -13.9] as [number, number, number], size: [35.4, 0.05, 0.08] as [number, number, number] },
          { pos: [0, -0.4, 13.9] as [number, number, number], size: [35.4, 0.05, 0.08] as [number, number, number] },
          { pos: [-18.4, -0.4, 0] as [number, number, number], size: [0.08, 0.05, 26.6] as [number, number, number] },
          { pos: [18.4, -0.4, 0] as [number, number, number], size: [0.08, 0.05, 26.6] as [number, number, number] },
        ].map((glow, idx) => (
          <mesh key={`edgeglow-${idx}`} position={glow.pos}>
            <boxGeometry args={glow.size} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={isStudio ? 0.3 : 1.25}
            />
          </mesh>
        ))}
      </group>

      {/* ========================================================================== */}
      {/* 2. SOLID STACKED MULTI-STORY OBSERVATORY TOWER RISING FROM CLIFF ROCK      */}
      {/* ========================================================================== */}
      <group position={[0, 0, 1.0]}>
        {/* Main Glazed Curtain-Wall Lower Tower Core running straight down into the granite cliff! */}
        <mesh position={[0, towerCenterY, 0]} receiveShadow>
          <boxGeometry args={[34.0, towerHeight, 25.0]} />
          <meshPhysicalMaterial
            color={isStudio ? '#64748b' : '#132036'}
            roughness={0.22}
            metalness={0.42}
            clearcoat={0.7}
          />
        </mesh>

        {/* Continuous Vertical Corner Mega-Columns & Facade Mullion Ribs plunging into the cliff! */}
        {[
          [-17.1, -12.6],
          [17.1, -12.6],
          [-17.1, 12.6],
          [17.1, 12.6],
          [-8.5, -12.6],
          [0, -12.6],
          [8.5, -12.6],
          [-8.5, 12.6],
          [0, 12.6],
          [8.5, 12.6],
          [-17.1, -4.2],
          [-17.1, 4.2],
          [17.1, -4.2],
          [17.1, 4.2],
        ].map(([cx, cz], idx) => (
          <mesh key={`megacol-${idx}`} position={[cx, towerCenterY - 1.2, cz]}>
            <boxGeometry args={[0.56, towerHeight + 2.8, 0.56]} />
            <meshStandardMaterial color={darkSteelCol} metalness={0.68} roughness={0.3} />
          </mesh>
        ))}

        {/* Individual Stacked Lower Floor Slab Bands & Warm Illuminated Office Window Strips! */}
        {lowerStories.map((sy, idx) => (
          <group key={`lstory-${idx}`} position={[0, sy, 0]}>
            {/* Solid Architectural Concrete Floor-Plate Band */}
            <mesh>
              <boxGeometry args={[35.0, 0.52, 26.0]} />
              <meshStandardMaterial color={concreteCol} roughness={0.48} metalness={0.2} />
            </mesh>
            {/* Warm Softly Lit Interior Floor Glow Visible Through Lower Curtain-Wall Glass! */}
            <mesh position={[0, 2.35, 0]}>
              <boxGeometry args={[34.18, 1.35, 25.18]} />
              <meshStandardMaterial
                color={isStudio ? '#94a3b8' : '#fef3c7'}
                emissive={idx % 2 === 0 ? '#f59e0b' : '#38bdf8'}
                emissiveIntensity={isStudio ? 0.08 : 0.42}
                roughness={0.35}
                transparent
                opacity={isStudio ? 0.25 : 0.48}
              />
            </mesh>
          </group>
        ))}

        {/* Dramatic Diagonal Scandinavian Steel Cantilever V-Struts bracing the tower into the granite base! */}
        {[
          { pos: [-14.2, cliffTopY - 2.2, -9.8] as [number, number, number], rot: [0.32, 0, -0.45] as [number, number, number] },
          { pos: [14.2, cliffTopY - 2.2, -9.8] as [number, number, number], rot: [0.32, 0, 0.45] as [number, number, number] },
          { pos: [-14.2, cliffTopY - 2.2, 9.8] as [number, number, number], rot: [-0.32, 0, -0.45] as [number, number, number] },
          { pos: [14.2, cliffTopY - 2.2, 9.8] as [number, number, number], rot: [-0.32, 0, 0.45] as [number, number, number] },
        ].map((strut, idx) => (
          <mesh key={`vstrut-${idx}`} position={strut.pos} rotation={strut.rot}>
            <boxGeometry args={[0.95, 11.5, 0.95]} />
            <meshStandardMaterial color={darkSteelCol} metalness={0.75} roughness={0.28} />
          </mesh>
        ))}

        {/* Massive Reinforced Concrete & Stone Foundation Podium Base sitting squarely on the Cliff Island */}
        <mesh position={[0, cliffTopY - 2.2, 0]} receiveShadow>
          <boxGeometry args={[28.5, 4.8, 21.5]} />
          <meshStandardMaterial color={isStudio ? '#525b66' : '#1b2434'} roughness={0.72} />
        </mesh>
        {/* Central Vertical Reinforced Concrete Shaft plunging deep into the granite core */}
        <mesh position={[0, cliffTopY - 6.8, 0]}>
          <cylinderGeometry args={[11.5, 14.5, 11.5, 16]} />
          <meshStandardMaterial color={isStudio ? '#475569' : '#162030'} roughness={0.78} />
        </mesh>
      </group>

      {/* ========================================================================== */}
      {/* 3. MASSIVE SCULPTED BASALT CLIFF ISLAND RISING OUT OF THE FJORD WATER      */}
      {/* ========================================================================== */}
      <group position={[0, FJORD_WATER_Y, 1.0]}>
        {/* Primary Craggy Granite Promontory Massif */}
        <mesh position={[0, 7.2, 0]} scale={[1.55, 0.82, 1.25]}>
          <dodecahedronGeometry args={[18.5, 1]} />
          <meshStandardMaterial color={rockMainCol} roughness={0.92} />
        </mesh>
        {/* Flanking Rugged Basalt Ledges & Wet Waterline Outcrops */}
        <mesh position={[-15, 3.6, 5.5]} scale={[1.25, 0.56, 1.05]}>
          <dodecahedronGeometry args={[12.5, 1]} />
          <meshStandardMaterial color={rockWetCol} roughness={0.94} />
        </mesh>
        <mesh position={[16, 3.4, -4.5]} scale={[1.2, 0.54, 1.05]}>
          <dodecahedronGeometry args={[12.2, 1]} />
          <meshStandardMaterial color={rockWetCol} roughness={0.94} />
        </mesh>
        <mesh position={[-4, 3.0, -13.5]} scale={[1.35, 0.48, 0.9]}>
          <dodecahedronGeometry args={[11.8, 1]} />
          <meshStandardMaterial color={rockWetCol} roughness={0.94} />
        </mesh>
        <mesh position={[6, 3.0, 13.5]} scale={[1.3, 0.5, 0.95]}>
          <dodecahedronGeometry args={[11.5, 1]} />
          <meshStandardMaterial color={rockWetCol} roughness={0.94} />
        </mesh>
        {/* Subtle White Glacial Sea-Foam Waterline Collar hugging the Island Base */}
        <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 1.1, 1]}>
          <ringGeometry args={[21.5, 24.5, 40]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={isStudio ? 0.24 : 0.13} depthWrite={false} />
        </mesh>
        {/* Hardy Coastal Nordic Spruces Clinging to the Rocky Cliff Ledges */}
        {[
          [-18.5, 6.2, -5.5, 0.95],
          [-16.0, 6.8, 9.2, 0.85],
          [18.2, 6.4, 6.8, 1.0],
          [17.5, 5.8, -9.2, 0.88],
          [8.5, 6.0, -14.8, 0.82],
          [-9.5, 5.9, -14.2, 0.9],
        ].map(([tx, ty, tz, ts], i) => (
          <group key={`c-pine-${i}`} position={[tx, ty, tz]} scale={ts}>
            <mesh position={[0, 1.5, 0]}>
              <coneGeometry args={[1.45, 3.2, 6]} />
              <meshStandardMaterial color={isStudio ? '#1b4330' : '#0f281d'} roughness={0.88} />
            </mesh>
            <mesh position={[0, 2.9, 0]}>
              <coneGeometry args={[1.05, 2.5, 6]} />
              <meshStandardMaterial color={isStudio ? '#23523a' : '#143426'} roughness={0.86} />
            </mesh>
          </group>
        ))}

        {/* ======================================================================== */}
        {/* 4. ILLUMINATED NORDIC TIMBER & CABLE FOOTBRIDGE TO WATERFRONT VILLAGE!   */}
        {/* Connects Watchtower Cliff Island Landing (-14.5) -> Village Pier (-26.2) */}
        {/* ======================================================================== */}
        <group position={[-20.5, 1.55, 1.0]}>
          {/* Planked Timber Footbridge Deck spanning smoothly into the Rorbuer Village Pier */}
          <mesh position={[0, 0, 0]} receiveShadow>
            <boxGeometry args={[12.8, 0.34, 3.4]} />
            <meshStandardMaterial color={isStudio ? '#75533a' : '#3d2a1c'} roughness={0.86} />
          </mesh>
          {/* Left & Right Timber Guardrails */}
          {[-1.55, 1.55].map((rz) => (
            <mesh key={`br-${rz}`} position={[0, 0.72, rz]}>
              <boxGeometry args={[12.6, 0.12, 0.12]} />
              <meshStandardMaterial color={timberSoffitCol} roughness={0.7} />
            </mesh>
          ))}
          {/* Twin Scandinavian Bridge Suspension Portal Pylons + Glowing Warm Lanterns */}
          {[-4.2, 4.2].map((px) => (
            <group key={`bpylon-${px}`} position={[px, 0, 0]}>
              {[-1.55, 1.55].map((pz) => (
                <group key={`bp-${pz}`} position={[0, 0, pz]}>
                  <mesh position={[0, 2.1, 0]}>
                    <boxGeometry args={[0.38, 4.6, 0.38]} />
                    <meshStandardMaterial color={darkSteelCol} metalness={0.65} roughness={0.35} />
                  </mesh>
                  <mesh position={[0, 4.55, 0]}>
                    <sphereGeometry args={[0.24, 10, 10]} />
                    <meshStandardMaterial
                      color="#fef3c7"
                      emissive="#fbbf24"
                      emissiveIntensity={isStudio ? 0.35 : 2.5}
                    />
                  </mesh>
                </group>
              ))}
              {/* Overhead Bridge Portal Crossbeam */}
              <mesh position={[0, 4.1, 0]}>
                <boxGeometry args={[0.34, 0.32, 3.5]} />
                <meshStandardMaterial color={timberSoffitCol} roughness={0.65} />
              </mesh>
            </group>
          ))}
          {/* Diagonal Steel Suspension Cables tying the Pylons to the Bridge Deck */}
          {[-1.55, 1.55].map((cz) => (
            <group key={`bcables-${cz}`}>
              <mesh position={[0, 2.75, cz]} rotation={[0, 0, 0.38]}>
                <cylinderGeometry args={[0.035, 0.035, 8.6, 6]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.85} />
              </mesh>
              <mesh position={[0, 2.75, cz]} rotation={[0, 0, -0.38]}>
                <cylinderGeometry args={[0.035, 0.035, 8.6, 6]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.85} />
              </mesh>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

export function NordicFjordWorld() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const weather = useWatchtowerStore((s) => s.weather);
  const isStudio = atmosphere === 'studio';
  const isNight = !isStudio;
  const isSnow = weather === 'snow';

  return (
    <group>
      <FjordMountainLandscape isStudio={isStudio} isSnow={isSnow} />
      <ShorelineBoulders isStudio={isStudio} />
      <FjordWaterSurface isNight={isNight} weather={weather} />
      <FjordValleyMist isNight={isNight} />
      <AuroraBorealis isNight={isNight} weather={weather} />
      <FjordWaterfalls isStudio={isStudio} />
      <SanctuaryCliffBase isStudio={isStudio} />
    </group>
  );
}
