import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { FJORD_WATER_Y, sampleFjordHeight } from './NordicFjordWorld';

interface CabinSpec {
  x: number;
  z: number;
  rotY: number;
  wallColor: string;
  scale: number;
  onStilts?: boolean;
}

/** Shared Pitched Norwegian Gable Roof Geometry (authentic Scandinavian slate gable with overhang!) */
function createGableRoofGeo(width: number, height: number, length: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(0, height);
  shape.lineTo(width / 2, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: length,
    bevelEnabled: false,
  });
  geo.translate(0, 0, -length / 2);
  geo.computeVertexNormals();
  return geo;
}

/** Shared Pointed-Bow Classic Nordic Wooden Boat Hull Geometry */
function createBoatHullGeo(width: number, height: number, length: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hl = length / 2;
  shape.moveTo(0, hl); // sharp pointed bow (+Z)
  shape.quadraticCurveTo(hw * 1.05, hl * 0.2, hw * 0.86, -hl * 0.85);
  shape.lineTo(-hw * 0.86, -hl * 0.85); // transom stern (-Z)
  shape.quadraticCurveTo(-hw * 1.05, hl * 0.2, 0, hl);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  geo.translate(0, height * 0.5, 0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * ICONIC NORWEGIAN COASTAL LIGHTHOUSE ON OPEN-WATER GRANITE SKERRY
 * - Properly oriented OUTWARD-FLARING custom GLSL volumetric golden searchlight beam!
 * - Zero backwards cones, zero terrain clipping, authentic iron gallery railing & keeper's gable cottage.
 */
function NordicLighthouse({ isStudio }: { isStudio: boolean }) {
  const beamRef = useRef<THREE.Group>(null);
  const keeperRoofGeo = useMemo(() => createGableRoofGeo(3.6, 1.45, 2.9), []);

  // Open-ended truncated cone: apex (rTop=0.32) at z=0 inside lantern bulb -> flares OUTWARD to rBottom=6.8 at z=+58!
  const beamGeo = useMemo(() => {
    const g = new THREE.CylinderGeometry(0.32, 6.8, 58, 20, 1, true);
    // Cylinder top is at +Y (r=0.32), bottom at -Y (r=6.8).
    // Translate so top (narrow bulb end) is at y=0, bottom (wide end) is at y=-58, then rotateX(-PI/2) -> wide end points to +Z!
    g.translate(0, -29, 0);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);

  const beamMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uIntensity: { value: isStudio ? 0.14 : 0.42 },
        },
        vertexShader: `
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            vUv = uv;
            vec4 wp = modelMatrix * vec4(position, 1.0);
            vNormal = normalize(mat3(modelMatrix) * normal);
            vViewDir = normalize(cameraPosition - wp.xyz);
            gl_Position = projectionMatrix * viewMatrix * wp;
          }
        `,
        fragmentShader: `
          uniform float uIntensity;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vViewDir;
          void main() {
            // vUv.y = 1.0 right at the lantern bulb -> 0.0 at the far 58m end of the light beam
            float distFade = pow(smoothstep(0.0, 0.98, vUv.y), 1.65);
            // Soft feathered edges so the searchlight looks atmospheric, never hard-edged
            float edgeSoft = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 0.85);
            vec3 col = mix(vec3(1.0, 0.86, 0.42), vec3(1.0, 0.98, 0.86), vUv.y);
            float alpha = distFade * edgeSoft * uIntensity;
            gl_FragColor = vec4(col, alpha);
          }
        `,
      }),
    []
  );

  useEffect(() => {
    beamMat.uniforms.uIntensity.value = isStudio ? 0.12 : 0.4;
  }, [isStudio, beamMat]);

  useEffect(() => {
    return () => {
      keeperRoofGeo.dispose();
      beamGeo.dispose();
      beamMat.dispose();
    };
  }, [keeperRoofGeo, beamGeo, beamMat]);

  useFrame((_, delta) => {
    if (beamRef.current) {
      // Majestic calm coastal rotation sweeping smoothly across the open fjord
      beamRef.current.rotation.y += Math.min(delta, 0.05) * 0.34;
    }
  });

  return (
    <group position={[28, FJORD_WATER_Y, -56]}>
      {/* Natural Stepped Dark-Basalt Skerry Island surrounded cleanly by open fjord water */}
      <mesh position={[0, 0.4, 0]} scale={[1.35, 0.42, 1.18]}>
        <dodecahedronGeometry args={[8.8, 1]} />
        <meshStandardMaterial color={isStudio ? '#3f4a56' : '#1b2433'} roughness={0.92} />
      </mesh>
      <mesh position={[4.2, -0.2, -3.0]} scale={[1.0, 0.34, 0.85]}>
        <dodecahedronGeometry args={[5.5, 1]} />
        <meshStandardMaterial color={isStudio ? '#333d48' : '#151d2a'} roughness={0.94} />
      </mesh>
      {/* Subtle White Sea-Foam Collar around the Skerry Waterline */}
      <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[8.6, 10.2, 28]} />
        <meshBasicMaterial color="#e0f2fe" transparent opacity={isStudio ? 0.25 : 0.14} depthWrite={false} />
      </mesh>

      {/* Stone Lighthouse Foundation Plinth */}
      <mesh position={[0, 3.8, 0]}>
        <cylinderGeometry args={[2.3, 2.9, 2.6, 16]} />
        <meshStandardMaterial color={isStudio ? '#94a3b8' : '#334155'} roughness={0.78} />
      </mesh>
      {/* Classic White Lower Lighthouse Tower */}
      <mesh position={[0, 8.2, 0]}>
        <cylinderGeometry args={[1.58, 2.1, 6.2, 18]} />
        <meshStandardMaterial color={isStudio ? '#f8fafc' : '#cbd5e1'} roughness={0.46} />
      </mesh>
      {/* Iconic Norwegian Crimson Red Center Band */}
      <mesh position={[0, 12.4, 0]}>
        <cylinderGeometry args={[1.36, 1.58, 3.2, 18]} />
        <meshStandardMaterial color="#b91c1c" roughness={0.48} />
      </mesh>
      {/* Upper White Gallery Deck & Dark Iron Catwalk Railing */}
      <mesh position={[0, 14.3, 0]}>
        <cylinderGeometry args={[1.95, 1.48, 0.55, 18]} />
        <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.35} />
      </mesh>
      <mesh position={[0, 14.95, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.88, 0.05, 8, 24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.7} />
      </mesh>

      {/* Warm Glowing Glass Fresnel Lantern Room with Vertical Black Mullion Bars */}
      <mesh position={[0, 15.65, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 1.9, 16]} />
        <meshStandardMaterial
          color="#fffbeb"
          emissive="#fbbf24"
          emissiveIntensity={isStudio ? 0.85 : 3.2}
        />
      </mesh>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return (
          <mesh key={`lm-${i}`} position={[Math.cos(a) * 1.21, 15.65, Math.sin(a) * 1.21]}>
            <cylinderGeometry args={[0.04, 0.04, 1.95, 6]} />
            <meshStandardMaterial color="#0f172a" metalness={0.7} />
          </mesh>
        );
      })}
      {/* Crimson Red Domed Lighthouse Roof & Weathervane Finial */}
      <mesh position={[0, 17.25, 0]}>
        <coneGeometry args={[1.55, 1.45, 16]} />
        <meshStandardMaterial color="#991b1b" roughness={0.42} />
      </mesh>
      <mesh position={[0, 18.25, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.8, 6]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} />
      </mesh>

      {/* PROPERLY ORIENTED OUTWARD-FLARING ROTATING VOLUMETRIC GOLDEN SEARCHLIGHT BEAMS! */}
      <group ref={beamRef} position={[0, 15.65, 0]}>
        <mesh geometry={beamGeo} material={beamMat} />
        <mesh geometry={beamGeo} material={beamMat} rotation={[0, Math.PI, 0]} />
        <pointLight color="#fde68a" intensity={isStudio ? 0.5 : 3.4} distance={42} decay={2} />
      </group>

      {/* Keeper's Authentic Red Timber Gable Cottage beside the Lighthouse */}
      <group position={[-4.5, 2.2, 2.2]} rotation={[0, 0.45, 0]}>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[3.2, 2.1, 2.5]} />
          <meshStandardMaterial color="#a32222" roughness={0.72} />
        </mesh>
        <mesh geometry={keeperRoofGeo} position={[0, 2.1, 0]}>
          <meshStandardMaterial color={isStudio ? '#334155' : '#1e293b'} roughness={0.74} />
        </mesh>
        <mesh position={[0.9, 3.0, -0.4]}>
          <boxGeometry args={[0.42, 1.1, 0.42]} />
          <meshStandardMaterial color="#475569" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.1, 1.28]}>
          <planeGeometry args={[1.05, 0.68]} />
          <meshStandardMaterial color="#fef08a" emissive="#f59e0b" emissiveIntensity={isStudio ? 0.25 : 2.1} />
        </mesh>
      </group>
    </group>
  );
}

/** Authentic Norwegian Lofoten Waterfront Village (Gable-Roof Rorbuer Cabins, Lantern Pier, Smoke & Pointed Skiffs) */
function NordicWaterfrontVillage({ isStudio, isSnow }: { isStudio: boolean; isSnow: boolean }) {
  const smokeRef = useRef<THREE.Group>(null);
  const boatsRef = useRef<THREE.Group>(null);

  const cabinRoofGeo = useMemo(() => createGableRoofGeo(5.0, 1.95, 4.0), []);
  const snowCapRoofGeo = useMemo(() => createGableRoofGeo(5.06, 1.98, 4.04), []);
  const skiffHullGeo = useMemo(() => createBoatHullGeo(1.55, 0.52, 4.5), []);

  useEffect(() => {
    return () => {
      cabinRoofGeo.dispose();
      snowCapRoofGeo.dispose();
      skiffHullGeo.dispose();
    };
  }, [cabinRoofGeo, snowCapRoofGeo, skiffHullGeo]);

  const cabins = useMemo<CabinSpec[]>(
    () => [
      // Waterfront stilt Rorbuer cottages right along the wooden pier (muted authentic Lofoten Nordic pigment palette!)
      { x: -42.5, z: -14.5, rotY: Math.PI * 0.48, wallColor: '#9e2a2b', scale: 1.05, onStilts: true },
      { x: -41.5, z: -7.5, rotY: Math.PI * 0.5, wallColor: '#c88a2b', scale: 0.96, onStilts: true },
      { x: -41.2, z: 0.5, rotY: Math.PI * 0.52, wallColor: '#9e2a2b', scale: 1.1, onStilts: true },
      { x: -42.0, z: 8.5, rotY: Math.PI * 0.46, wallColor: '#2b4c7e', scale: 0.95, onStilts: true },
      { x: -43.5, z: 16.0, rotY: Math.PI * 0.42, wallColor: '#e8e2d5', scale: 1.0, onStilts: true },
      // Second cozy row slightly up the village terrace
      { x: -51.5, z: -17.5, rotY: Math.PI * 0.38, wallColor: '#c88a2b', scale: 1.12 },
      { x: -52.5, z: -9.5, rotY: Math.PI * 0.52, wallColor: '#e8e2d5', scale: 1.05 },
      { x: -51.8, z: -1.5, rotY: Math.PI * 0.46, wallColor: '#3a5332', scale: 1.15 },
      { x: -52.2, z: 7.2, rotY: Math.PI * 0.55, wallColor: '#9e2a2b', scale: 1.08 },
      { x: -53.0, z: 15.8, rotY: Math.PI * 0.4, wallColor: '#2b4c7e', scale: 1.02 },
      // Cozy Southern Cove Boathouse
      { x: -46.5, z: 24.5, rotY: Math.PI * 0.35, wallColor: '#9e2a2b', scale: 1.04, onStilts: true },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (smokeRef.current) {
      smokeRef.current.children.forEach((p, idx) => {
        const cycle = (t * 0.32 + idx * 0.43) % 1;
        p.position.y = 5.4 + cycle * 6.5;
        p.position.x = Math.sin(t * 0.75 + idx) * (0.4 + cycle * 1.4);
        const s = 0.35 + cycle * 1.15;
        p.scale.setScalar(s);
        const mat = (p as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = (1 - cycle) * (isStudio ? 0.24 : 0.14);
      });
    }
    if (boatsRef.current) {
      boatsRef.current.children.forEach((b, idx) => {
        b.position.y = Math.sin(t * 1.4 + idx * 1.9) * 0.12;
        b.rotation.z = Math.sin(t * 1.15 + idx * 1.4) * 0.04;
      });
    }
  });

  const slateRoofColor = isStudio ? '#334155' : '#1b2434';
  const snowRoofColor = isStudio ? '#f1f5f9' : '#b8cee6';

  return (
    <group position={[0, FJORD_WATER_Y, 0]}>
      {/* Main Weathered Timber Waterfront Promenade Deck & Extending Wooden Jetty Pier */}
      <mesh position={[-39.2, 1.35, 1.0]}>
        <boxGeometry args={[5.8, 0.35, 39.0]} />
        <meshStandardMaterial color={isStudio ? '#75533a' : '#3d2a1c'} roughness={0.88} />
      </mesh>
      <mesh position={[-31.5, 1.25, 2.0]}>
        <boxGeometry args={[11.0, 0.3, 3.8]} />
        <meshStandardMaterial color={isStudio ? '#75533a' : '#3d2a1c'} roughness={0.88} />
      </mesh>
      {/* Pier Wooden Support Pilings & Mooring Bollards */}
      {[-36, -32, -28, -26.5].map((px) =>
        [-0.3, 3.7].map((pz) => (
          <group key={`pile-${px}-${pz}`} position={[px, 0.2, pz]}>
            <mesh>
              <cylinderGeometry args={[0.18, 0.22, 2.7, 8]} />
              <meshStandardMaterial color="#332216" roughness={0.92} />
            </mesh>
          </group>
        ))
      )}

      {/* Warm Glowing Scandinavian Pier & Village Post Lanterns */}
      {[
        [-36.8, -14],
        [-36.8, -6],
        [-36.8, 2],
        [-36.8, 10],
        [-36.8, 17],
        [-27.0, 0.5],
        [-27.0, 3.5],
        [-47.5, -12],
        [-47.5, 3],
        [-47.5, 13],
      ].map(([lx, lz], idx) => (
        <group key={`v-lamp-${idx}`} position={[lx, 1.45, lz]}>
          <mesh position={[0, 1.25, 0]}>
            <cylinderGeometry args={[0.06, 0.08, 2.5, 6]} />
            <meshStandardMaterial color="#1e293b" metalness={0.55} />
          </mesh>
          <mesh position={[0, 2.6, 0]}>
            <sphereGeometry args={[0.25, 10, 10]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={isStudio ? 0.3 : 2.6}
            />
          </mesh>
        </group>
      ))}

      {!isStudio && (
        <pointLight position={[-42, 7.5, 1]} color="#fbbf24" intensity={3.8} distance={42} decay={2} />
      )}

      {/* Cozy Glowing Waterfront Stone Firepit & Log Benches at North End of Village */}
      <group position={[-38.5, 1.48, -18.8]}>
        <mesh position={[0, 0.22, 0]}>
          <torusGeometry args={[1.05, 0.24, 8, 14]} />
          <meshStandardMaterial color="#475569" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <coneGeometry args={[0.62, 1.05, 7]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#f59e0b"
            emissiveIntensity={isStudio ? 1.0 : 2.6}
            transparent
            opacity={0.88}
          />
        </mesh>
        {[-1.9, 1.9].map((bx) => (
          <mesh key={bx} position={[bx, 0.32, 0]} rotation={[0, Math.PI / 2, 0]}>
            <boxGeometry args={[1.6, 0.28, 0.42]} />
            <meshStandardMaterial color="#6b3e20" roughness={0.86} />
          </mesh>
        ))}
        {!isStudio && <pointLight position={[0, 1.4, 0]} color="#fb923c" intensity={2.4} distance={20} decay={2} />}
      </group>

      {/* Cozy Gable-Roof Lantern Boathouse Perched on the Southern Cove Rocky Islet */}
      <group position={[-15.5, 6.4, 74.5]} rotation={[0, 2.75, 0]}>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[3.8, 2.4, 3.0]} />
          <meshStandardMaterial color="#9e2a2b" roughness={0.74} />
        </mesh>
        <mesh geometry={cabinRoofGeo} position={[0, 2.4, 0]} scale={[0.88, 0.85, 0.88]}>
          <meshStandardMaterial color={isSnow ? snowRoofColor : slateRoofColor} roughness={0.74} />
        </mesh>
        <mesh position={[0, 1.25, 1.53]}>
          <planeGeometry args={[1.25, 0.8]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={isStudio ? 0.25 : 2.2} />
        </mesh>
      </group>

      {/* Authentic Norwegian Gable-Roof Rorbuer Timber Cabins */}
      {cabins.map((c, idx) => {
        const groundH = c.onStilts ? 1.45 : Math.max(1.45, sampleFjordHeight(c.x, c.z));
        return (
          <group key={`cabin-${idx}`} position={[c.x, groundH, c.z]} rotation={[0, c.rotY, 0]} scale={c.scale}>
            {/* Waterside Timber Stilt Pilings */}
            {c.onStilts && (
              <group>
                {[-1.7, 0, 1.7].map((sx) =>
                  [-1.2, 1.2].map((sz) => (
                    <mesh key={`stilt-${sx}-${sz}`} position={[sx, -0.85, sz]}>
                      <cylinderGeometry args={[0.16, 0.18, 1.8, 6]} />
                      <meshStandardMaterial color="#332216" roughness={0.92} />
                    </mesh>
                  ))
                )}
                <mesh position={[0, -0.08, 0]}>
                  <boxGeometry args={[4.6, 0.2, 3.7]} />
                  <meshStandardMaterial color="#4a3220" roughness={0.88} />
                </mesh>
              </group>
            )}
            {/* Painted Nordic Timber Walls */}
            <mesh position={[0, 1.45, 0]}>
              <boxGeometry args={[4.4, 2.9, 3.4]} />
              <meshStandardMaterial color={c.wallColor} roughness={0.76} />
            </mesh>
            {/* Authentic Dark-Slate Pitched Gable Roof with Overhanging Eaves */}
            <mesh geometry={cabinRoofGeo} position={[0, 2.86, 0]}>
              <meshStandardMaterial color={slateRoofColor} roughness={0.74} />
            </mesh>
            {/* Optional Fresh Snow Mantle on Roofs in Snow Mode */}
            {isSnow && (
              <mesh geometry={snowCapRoofGeo} position={[0, 2.94, 0]}>
                <meshStandardMaterial color={snowRoofColor} roughness={0.8} />
              </mesh>
            )}
            {/* Stone Hearth Chimney */}
            <mesh position={[1.1, 4.15, -0.6]}>
              <boxGeometry args={[0.52, 1.5, 0.52]} />
              <meshStandardMaterial color="#475569" roughness={0.88} />
            </mesh>
            {/* Warm Glowing Mullioned Hearth Windows (with Crisp White Scandinavian Frames!) */}
            {[-1.15, 1.15].map((wx) => (
              <group key={`fw-${wx}`} position={[wx, 1.55, 1.72]}>
                <mesh>
                  <boxGeometry args={[1.08, 0.96, 0.04]} />
                  <meshStandardMaterial color="#f1f5f9" roughness={0.6} />
                </mesh>
                <mesh position={[0, 0, 0.025]}>
                  <planeGeometry args={[0.88, 0.78]} />
                  <meshStandardMaterial
                    color="#fef3c7"
                    emissive="#f59e0b"
                    emissiveIntensity={isStudio ? 0.28 : 2.25}
                  />
                </mesh>
              </group>
            ))}
            <group position={[2.22, 1.55, 0]} rotation={[0, Math.PI / 2, 0]}>
              <mesh>
                <boxGeometry args={[1.12, 0.96, 0.04]} />
                <meshStandardMaterial color="#f1f5f9" roughness={0.6} />
              </mesh>
              <mesh position={[0, 0, 0.025]}>
                <planeGeometry args={[0.92, 0.78]} />
                <meshStandardMaterial
                  color="#fef3c7"
                  emissive="#fbbf24"
                  emissiveIntensity={isStudio ? 0.24 : 1.95}
                />
              </mesh>
            </group>
            {/* Crisp White Scandinavian Timber Door */}
            <mesh position={[0, 0.95, 1.72]}>
              <boxGeometry args={[0.86, 1.88, 0.06]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.6} />
            </mesh>
          </group>
        );
      })}

      {/* Soft Rising Chimney Hearth Woodsmoke Wisps */}
      <group ref={smokeRef} position={[-42, 1.4, -2]}>
        {[
          [0, 0, -12],
          [0, 0, -5],
          [0, 0, 2],
          [0, 0, 10],
          [-9, 0, -8],
          [-9, 0, 8],
        ].map(([sx, sy, sz], idx) => (
          <mesh key={`smk-${idx}`} position={[sx, sy + 5.4, sz]}>
            <sphereGeometry args={[0.62, 8, 8]} />
            <meshBasicMaterial color="#e2e8f0" transparent opacity={0.2} depthWrite={false} />
          </mesh>
        ))}
      </group>

      {/* Gently Bobbing Pointed-Bow Wooden Norwegian Fishing Skiffs moored by the jetty */}
      <group ref={boatsRef} position={[-28.5, 0.15, 0]}>
        <group position={[0, 0, -3.5]} rotation={[0, 0.25, 0]}>
          <mesh geometry={skiffHullGeo}>
            <meshStandardMaterial color="#9e2a2b" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.62, -0.45]}>
            <boxGeometry args={[0.95, 0.56, 1.35]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={isStudio ? 0.22 : 1.65}
            />
          </mesh>
        </group>
        <group position={[1.4, 0, 7.2]} rotation={[0, -0.35, 0]} scale={0.9}>
          <mesh geometry={skiffHullGeo}>
            <meshStandardMaterial color="#2b4c7e" roughness={0.55} />
          </mesh>
          <mesh position={[0, 0.58, -0.3]}>
            <boxGeometry args={[0.88, 0.48, 1.2]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.48} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/** Strolling Cozy Nordic Villagers along the Lantern Pier & Village Paths */
function NordicVillagers({ isStudio }: { isStudio: boolean }) {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const headRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const count = 42;

  const seeds = useMemo(() => {
    const coats = ['#9e2a2b', '#2b4c7e', '#b87a24', '#1b5e54', '#e8e2d5', '#4c3575', '#334155', '#882b3a'];
    return Array.from({ length: count }, (_, i) => {
      const onPier = i < 12;
      const onPromenade = i >= 12 && i < 30;
      return {
        mode: onPier ? 'pier' : onPromenade ? 'promenade' : 'village',
        lane: onPier
          ? 0.9 + (i % 3) * 1.05
          : onPromenade
          ? -40.8 + (i % 3) * 1.55
          : -47.2 + (i % 4) * 1.4,
        base: onPier ? -32 : 1.0,
        range: onPier ? 4.8 : 16.5,
        speed: 0.55 + (i % 5) * 0.12,
        dir: i % 2 === 0 ? 1 : -1,
        phase: i * 0.97,
        color: coats[i % coats.length],
      };
    });
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    const head = headRef.current;
    if (!body || !head) return;
    const c = new THREE.Color();
    const headCol = new THREE.Color(isStudio ? '#fde6d2' : '#e6c5a8');
    for (let i = 0; i < count; i++) {
      c.set(seeds[i].color);
      body.setColorAt(i, c);
      head.setColorAt(i, headCol);
    }
    if (body.instanceColor) body.instanceColor.needsUpdate = true;
    if (head.instanceColor) head.instanceColor.needsUpdate = true;
  }, [seeds, isStudio]);

  useFrame((state) => {
    const body = bodyRef.current;
    const head = headRef.current;
    if (!body || !head) return;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const travel = Math.sin(t * 0.1 * s.speed + s.phase) * s.range * s.dir;
      const x = s.mode === 'pier' ? s.base + travel : s.lane;
      const z = s.mode === 'pier' ? s.lane : s.base + travel;
      const bob = Math.abs(Math.sin(t * 3.8 * s.speed + s.phase)) * 0.055;
      const baseY = FJORD_WATER_Y + (s.mode === 'pier' ? 1.45 : 1.58);

      dummy.position.set(x, baseY + 0.45 + bob, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.36, 0.82, 0.36);
      dummy.updateMatrix();
      body.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, baseY + 1.02 + bob, z);
      dummy.scale.set(0.26, 0.26, 0.26);
      dummy.updateMatrix();
      head.setMatrixAt(i, dummy.matrix);
    }
    body.instanceMatrix.needsUpdate = true;
    head.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[undefined, undefined, count]} frustumCulled={false}>
        <cylinderGeometry args={[0.42, 0.5, 1, 8]} />
        <meshStandardMaterial roughness={0.72} />
      </instancedMesh>
      <instancedMesh ref={headRef} args={[undefined, undefined, count]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  );
}

/**
 * 520 ORGANIC 4-TIER DROOPING NORWEGIAN SPRUCE TREES (Replacing Simple Toy Cones!)
 * Natural varied lean, rotated asymmetric bough tiers, deep authentic Nordic pine tones,
 * and subtle organic frost-dusted crowns (bright snow-laden only in Snow mode!).
 */
function NordicPineForest({ isStudio, isSnow }: { isStudio: boolean; isSnow: boolean }) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const tier1Ref = useRef<THREE.InstancedMesh>(null);
  const tier2Ref = useRef<THREE.InstancedMesh>(null);
  const tier3Ref = useRef<THREE.InstancedMesh>(null);
  const capRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const trees = useMemo(() => {
    const list: {
      x: number;
      y: number;
      z: number;
      scale: number;
      rotY: number;
      leanX: number;
      leanZ: number;
      tone: string;
      midTone: string;
    }[] = [];

    const tones = isStudio
      ? ['#163827', '#1e4a34', '#122e20', '#23523a', '#1a3f2c']
      : ['#0c2119', '#112c22', '#0a1b14', '#153528', '#0f271e'];
    const midTones = isStudio
      ? ['#1e4833', '#275c42', '#1a3c2b', '#2d6347', '#214f38']
      : ['#112b21', '#16382b', '#0f241b', '#1b4232', '#133126'];

    const hash = (n: number, salt: number) => {
      const v = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453123;
      return v - Math.floor(v);
    };

    let idx = 0;
    let attempts = 0;
    while (list.length < 520 && attempts < 4800) {
      attempts++;
      const angle = hash(attempts, 1) * Math.PI * 2;
      const dist = 34 + hash(attempts, 2) * 150;
      const x = Math.cos(angle) * dist;
      const z = Math.sin(angle) * dist;

      // Keep clear of village cabins, pier & lighthouse skerry
      if (x > -55 && x < -35 && z > -20 && z < 23) continue;
      if (Math.hypot(x - 28, z + 56) < 15) continue;

      const h = sampleFjordHeight(x, z);
      if (h > 1.4 && h < 20.0) {
        list.push({
          x,
          y: FJORD_WATER_Y + h,
          z,
          scale: 0.72 + hash(attempts, 3) * 1.05,
          rotY: hash(attempts, 4) * Math.PI * 2,
          leanX: (hash(attempts, 5) - 0.5) * 0.08,
          leanZ: (hash(attempts, 6) - 0.5) * 0.08,
          tone: tones[idx % tones.length],
          midTone: midTones[idx % midTones.length],
        });
        idx++;
      }
    }
    return list;
  }, [isStudio]);

  useEffect(() => {
    const trunk = trunkRef.current;
    const t1 = tier1Ref.current;
    const t2 = tier2Ref.current;
    const t3 = tier3Ref.current;
    const cap = capRef.current;
    if (!trunk || !t1 || !t2 || !t3 || !cap) return;
    const c1 = new THREE.Color();
    const c2 = new THREE.Color();

    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      const s = tr.scale;

      dummy.rotation.set(tr.leanX, tr.rotY, tr.leanZ);

      // Woody Tapered Trunk
      dummy.position.set(tr.x, tr.y + 0.85 * s, tr.z);
      dummy.scale.set(0.24 * s, 1.8 * s, 0.24 * s);
      dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);

      // Lower Wide Bough Skirt
      dummy.position.set(tr.x, tr.y + 2.15 * s, tr.z);
      dummy.scale.set(1.72 * s, 2.35 * s, 1.62 * s);
      dummy.updateMatrix();
      t1.setMatrixAt(i, dummy.matrix);

      // Mid-Lower Bough Tier (twisted 35° for organic silhouette!)
      dummy.rotation.set(tr.leanX, tr.rotY + 0.62, tr.leanZ);
      dummy.position.set(tr.x, tr.y + 3.45 * s, tr.z);
      dummy.scale.set(1.38 * s, 2.15 * s, 1.44 * s);
      dummy.updateMatrix();
      t2.setMatrixAt(i, dummy.matrix);

      // Upper Bough Tier
      dummy.rotation.set(tr.leanX, tr.rotY + 1.24, tr.leanZ);
      dummy.position.set(tr.x, tr.y + 4.65 * s, tr.z);
      dummy.scale.set(0.98 * s, 1.85 * s, 0.94 * s);
      dummy.updateMatrix();
      t3.setMatrixAt(i, dummy.matrix);

      // Delicate Natural Spruce Spire Crown
      dummy.rotation.set(tr.leanX, tr.rotY + 1.85, tr.leanZ);
      dummy.position.set(tr.x, tr.y + 5.65 * s, tr.z);
      dummy.scale.set(0.56 * s, 1.35 * s, 0.56 * s);
      dummy.updateMatrix();
      cap.setMatrixAt(i, dummy.matrix);

      c1.set(tr.tone);
      c2.set(tr.midTone);
      t1.setColorAt(i, c1);
      t2.setColorAt(i, c2);
      t3.setColorAt(i, c2);
    }

    trunk.instanceMatrix.needsUpdate = true;
    t1.instanceMatrix.needsUpdate = true;
    t2.instanceMatrix.needsUpdate = true;
    t3.instanceMatrix.needsUpdate = true;
    cap.instanceMatrix.needsUpdate = true;
    if (t1.instanceColor) t1.instanceColor.needsUpdate = true;
    if (t2.instanceColor) t2.instanceColor.needsUpdate = true;
    if (t3.instanceColor) t3.instanceColor.needsUpdate = true;
  }, [trees, dummy]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, trees.length]}>
        <cylinderGeometry args={[0.32, 0.56, 1, 6]} />
        <meshStandardMaterial color="#3d2618" roughness={0.94} />
      </instancedMesh>
      <instancedMesh ref={tier1Ref} args={[undefined, undefined, trees.length]}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial roughness={0.88} />
      </instancedMesh>
      <instancedMesh ref={tier2Ref} args={[undefined, undefined, trees.length]}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial roughness={0.86} />
      </instancedMesh>
      <instancedMesh ref={tier3Ref} args={[undefined, undefined, trees.length]}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial roughness={0.86} />
      </instancedMesh>
      {/* Subtle organic spruce spire crown (snow-laden in Snow mode, deep frosted evergreen otherwise!) */}
      <instancedMesh ref={capRef} args={[undefined, undefined, trees.length]}>
        <coneGeometry args={[1, 1, 6]} />
        <meshStandardMaterial
          color={isSnow ? (isStudio ? '#e2e8f0' : '#94a3b8') : isStudio ? '#2b5941' : '#193d2d'}
          roughness={0.82}
        />
      </instancedMesh>
    </group>
  );
}

/** Calmly Gliding Sculpted Norwegian Fjord Ferry & Graceful Triangular-Sail Sailboats */
function GlidingFjordVessels({ isStudio }: { isStudio: boolean }) {
  const ferryRef = useRef<THREE.Group>(null);
  const sailARef = useRef<THREE.Group>(null);
  const sailBRef = useRef<THREE.Group>(null);

  const ferryHullGeo = useMemo(() => createBoatHullGeo(3.3, 1.05, 10.6), []);
  const sailHullGeo = useMemo(() => createBoatHullGeo(1.5, 0.55, 4.9), []);

  // True triangular curved mainsail & jib sail geometry!
  const mainSailGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.lineTo(0, 4.8);
    s.quadraticCurveTo(0.25, 2.3, 2.45, 0.15);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);

  const jibSailGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0.25);
    s.lineTo(0, 4.1);
    s.lineTo(-1.65, 0.25);
    s.closePath();
    return new THREE.ShapeGeometry(s);
  }, []);

  useEffect(() => {
    return () => {
      ferryHullGeo.dispose();
      sailHullGeo.dispose();
      mainSailGeo.dispose();
      jibSailGeo.dispose();
    };
  }, [ferryHullGeo, sailHullGeo, mainSailGeo, jibSailGeo]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Norwegian fjord ferry cruising smoothly in wide deep mid-fjord channel (zero lighthouse/shore overlap!)
    if (ferryRef.current) {
      const a = t * 0.032;
      const x = -2 + Math.cos(a) * 14;
      const z = -76 + Math.sin(a) * 26;
      ferryRef.current.position.set(x, FJORD_WATER_Y + 0.15, z);
      const dx = -Math.sin(a) * 14;
      const dz = Math.cos(a) * 26;
      ferryRef.current.rotation.y = Math.atan2(dx, dz);
    }

    // Sailboat A gliding gracefully in the North-West Fjord Bay
    if (sailARef.current) {
      const a = t * 0.068;
      const x = -8 + Math.cos(a) * 16;
      const z = -46 + Math.sin(a) * 12;
      sailARef.current.position.set(x, FJORD_WATER_Y + 0.12, z);
      const dx = -Math.sin(a) * 16;
      const dz = Math.cos(a) * 12;
      sailARef.current.rotation.y = Math.atan2(dx, dz);
    }

    // Sailboat B tacking gently across the South-East bay
    if (sailBRef.current) {
      const a = -t * 0.055 + 1.4;
      const x = 18 + Math.cos(a) * 13;
      const z = 44 + Math.sin(a) * 11;
      sailBRef.current.position.set(x, FJORD_WATER_Y + 0.12, z);
      const dx = Math.sin(a) * 13;
      const dz = -Math.cos(a) * 11;
      sailBRef.current.rotation.y = Math.atan2(dx, dz);
    }
  });

  return (
    <group>
      {/* Sculpted Pointed-Bow Norwegian Coastal Ferry */}
      <group ref={ferryRef}>
        <mesh geometry={ferryHullGeo}>
          <meshStandardMaterial color="#1e3a8a" roughness={0.44} />
        </mesh>
        <mesh position={[0, 0.72, -0.3]}>
          <boxGeometry args={[2.9, 0.52, 7.6]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.38} />
        </mesh>
        <mesh position={[0, 1.38, -0.5]}>
          <boxGeometry args={[2.45, 0.85, 5.4]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={isStudio ? 0.25 : 1.85}
          />
        </mesh>
        <mesh position={[0, 2.02, 0.4]}>
          <boxGeometry args={[2.0, 0.5, 2.1]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
        </mesh>
        {/* Soft translucent foaming V-wake */}
        <mesh position={[0, 0.05, -7.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 7.2]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.26} depthWrite={false} />
        </mesh>
      </group>

      {/* Graceful Triangular-Sailed Nordic Wooden Sailboats */}
      {[sailARef, sailBRef].map((ref, idx) => (
        <group key={`sail-${idx}`} ref={ref}>
          <mesh geometry={sailHullGeo}>
            <meshStandardMaterial color={idx === 0 ? '#f8fafc' : '#7c2d12'} roughness={0.45} />
          </mesh>
          <mesh position={[0, 3.05, 0.25]}>
            <cylinderGeometry args={[0.05, 0.075, 5.8, 8]} />
            <meshStandardMaterial color="#b4845a" />
          </mesh>
          {/* True Triangular Mainsail & Jib */}
          <mesh
            geometry={mainSailGeo}
            position={[0.06, 0.85, 0.2]}
            rotation={[0, Math.PI / 2 + 0.14, 0]}
          >
            <meshStandardMaterial
              color="#fffbeb"
              emissive="#fef3c7"
              emissiveIntensity={isStudio ? 0.06 : 0.34}
              roughness={0.72}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh
            geometry={jibSailGeo}
            position={[-0.04, 0.72, 0.3]}
            rotation={[0, Math.PI / 2 - 0.12, 0]}
          >
            <meshStandardMaterial
              color="#f8fafc"
              emissive="#e0f2fe"
              emissiveIntensity={isStudio ? 0.04 : 0.26}
              roughness={0.72}
              side={THREE.DoubleSide}
            />
          </mesh>
          {/* Warm Stern Lantern */}
          <mesh position={[0, 0.75, -2.0]}>
            <sphereGeometry args={[0.15, 8, 8]} />
            <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={isStudio ? 0.2 : 2.1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function NordicVillageAndBoats() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const weather = useWatchtowerStore((s) => s.weather);
  const isStudio = atmosphere === 'studio';
  const isSnow = weather === 'snow';

  return (
    <group>
      <NordicLighthouse isStudio={isStudio} />
      <NordicWaterfrontVillage isStudio={isStudio} isSnow={isSnow} />
      <NordicVillagers isStudio={isStudio} />
      <NordicPineForest isStudio={isStudio} isSnow={isSnow} />
      <GlidingFjordVessels isStudio={isStudio} />
    </group>
  );
}
