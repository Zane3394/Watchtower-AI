import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { LAW_BOOKS, LawBookId } from '../../data/lawBooks';
import { makeWovenRugTexture } from '../../engine/proceduralTextures';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

export const DESK_BOOK_LAYOUT: {
  bookId: LawBookId;
  localPos: [number, number, number];
  rotation: [number, number, number];
  size: [number, number, number];
  flat: boolean;
  coverTitle: string;
  coverSub: string;
}[] = [
  {
    bookId: 'eu-ai-act',
    localPos: [-0.82, 1.18, -0.18],
    rotation: [0, 0.04, 0],
    size: [0.16, 0.54, 0.38],
    flat: false,
    coverTitle: 'EU AI ACT',
    coverSub: 'LAW · 2024',
  },
  {
    bookId: 'nist-rmf',
    localPos: [-0.58, 1.16, -0.18],
    rotation: [0, 0.02, 0],
    size: [0.15, 0.52, 0.36],
    flat: false,
    coverTitle: 'NIST RMF',
    coverSub: 'AI FRAMEWORK',
  },
  {
    bookId: 'aigp-bok',
    localPos: [-0.32, 1.15, -0.16],
    rotation: [0, 0.08, -0.18],
    size: [0.16, 0.52, 0.38],
    flat: false,
    coverTitle: 'AIGP BoK',
    coverSub: 'IAPP GUIDE',
  },
  {
    bookId: 'privacy-aedts',
    localPos: [0.18, 0.98, 0.1],
    rotation: [0, 0.14, 0],
    size: [0.5, 0.11, 0.38],
    flat: true,
    coverTitle: 'GDPR · HIPAA',
    coverSub: 'PRIVACY & NYC 144',
  },
  {
    bookId: 'iso-42001',
    localPos: [0.78, 0.98, 0.04],
    rotation: [0, -0.18, 0],
    size: [0.48, 0.11, 0.36],
    flat: true,
    coverTitle: 'ISO 42001',
    coverSub: 'AI MGMT SYSTEM',
  },
];

/** Computes exact world [x, z] for each book on the rotated walnut desk so Press E opens the exact book you are standing next to! */
export function getDeskBooksWorldPositions(): { bookId: LawBookId; x: number; z: number; title: string }[] {
  const deskX = 10.4;
  const deskZ = 4.2;
  const rotY = -0.58;
  const cos = Math.cos(rotY);
  const sin = Math.sin(rotY);
  return DESK_BOOK_LAYOUT.map((b) => {
    const lx = b.localPos[0];
    const lz = b.localPos[2];
    return {
      bookId: b.bookId,
      x: deskX + lx * cos + lz * sin,
      z: deskZ - lx * sin + lz * cos,
      title: LAW_BOOKS[b.bookId].shortTitle,
    };
  });
}

/** Generates a crisp leather-bound gold-embossed cover/spine CanvasTexture with the actual law book title */
function makeBookCoverTexture(
  title: string,
  subtitle: string,
  bgColor: string,
  accentColor: string,
  isSpine: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = isSpine ? 256 : 512;
  canvas.height = isSpine ? 512 : 384;
  const ctx = canvas.getContext('2d')!;

  // Rich leather gradient background
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, bgColor);
  grad.addColorStop(1, accentColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle embossed gold double frame border
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = isSpine ? 8 : 10;
  ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);
  ctx.strokeStyle = 'rgba(254, 243, 199, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 26, canvas.width - 52, canvas.height - 52);

  // Top & bottom gold bands
  ctx.fillStyle = '#fbbf24';
  if (isSpine) {
    ctx.fillRect(24, 52, canvas.width - 48, 10);
    ctx.fillRect(24, canvas.height - 62, canvas.width - 48, 10);

    // Draw bold readable vertical-stacked or rotated title across the upright spine
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fffbeb';
    ctx.font = '900 54px system-ui, -apple-system, sans-serif';
    ctx.fillText(title, 0, -24);
    ctx.fillStyle = '#fde68a';
    ctx.font = '700 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, 0, 34);
    ctx.restore();
  } else {
    // Flat hardcover top artwork (bold gold-embossed book title + emblem bar)
    ctx.fillRect(46, 70, canvas.width - 92, 8);
    ctx.fillRect(46, canvas.height - 78, canvas.width - 92, 8);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fde68a';
    ctx.font = '800 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('WATCHTOWER AI REFERENCE', canvas.width / 2, 114);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 62px system-ui, -apple-system, sans-serif';
    ctx.fillText(title, canvas.width / 2, 196);

    ctx.fillStyle = '#fef08a';
    ctx.font = '700 28px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, canvas.width / 2, 264);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

interface BookMeshProps {
  bookId: LawBookId;
  position: [number, number, number];
  rotation?: [number, number, number];
  size: [number, number, number];
  flat: boolean;
  coverTitle: string;
  coverSub: string;
}

function InteractiveBook({
  bookId,
  position,
  rotation = [0, 0, 0],
  size,
  flat,
  coverTitle,
  coverSub,
}: BookMeshProps) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<THREE.Group>(null);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const book = LAW_BOOKS[bookId];

  const coverTex = useMemo(
    () => makeBookCoverTexture(coverTitle, coverSub, book.spineColor, book.accentColor, !flat),
    [coverTitle, coverSub, book.spineColor, book.accentColor, flat]
  );

  useEffect(() => {
    return () => coverTex.dispose();
  }, [coverTex]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    const targetY = hovered ? position[1] + 0.14 : position[1];
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, Math.min(1, delta * 10));
  });

  return (
    <group
      ref={ref}
      position={position}
      rotation={rotation}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        setActiveBook(bookId);
      }}
    >
      {/* Main Hardcover Leather Binding */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={book.spineColor}
          emissive={book.accentColor}
          emissiveIntensity={hovered ? 0.55 : 0.12}
          roughness={0.38}
          metalness={0.14}
        />
      </mesh>

      {/* Cream Paper Pages Block */}
      <mesh position={[flat ? 0.01 : 0.015, 0, flat ? 0.01 : -0.01]}>
        <boxGeometry args={[size[0] * 0.9, size[1] * 0.88, size[2] * 0.9]} />
        <meshStandardMaterial color="#fef3c7" roughness={0.88} />
      </mesh>

      {/* REAL READABLE BOOK COVER / SPINE ARTWORK DIRECTLY ON THE 3D BOOK */}
      {flat ? (
        // Flat hardcover book: full gold-embossed cover printed right on the top face!
        <mesh position={[0, size[1] / 2 + 0.004, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[size[0] * 0.96, size[2] * 0.96]} />
          <meshStandardMaterial
            map={coverTex}
            emissiveMap={coverTex}
            emissive="#ffffff"
            emissiveIntensity={hovered ? 0.35 : 0.16}
            roughness={0.35}
          />
        </mesh>
      ) : (
        // Upright hardcover book: bold spine title facing the room (+Z) AND cover title on outer side
        <>
          <mesh position={[0, 0, size[2] / 2 + 0.004]}>
            <planeGeometry args={[size[0] * 0.94, size[1] * 0.94]} />
            <meshStandardMaterial
              map={coverTex}
              emissiveMap={coverTex}
              emissive="#ffffff"
              emissiveIntensity={hovered ? 0.42 : 0.18}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[-size[0] / 2 - 0.004, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[size[2] * 0.92, size[1] * 0.92]} />
            <meshStandardMaterial
              map={coverTex}
              emissiveMap={coverTex}
              emissive="#ffffff"
              emissiveIntensity={hovered ? 0.32 : 0.12}
              roughness={0.38}
            />
          </mesh>
        </>
      )}

      {hovered && (
        <Html position={[0, size[1] * 0.65 + 0.24, 0]} center zIndexRange={[6, 0]}>
          <div className="rounded-lg bg-slate-900/95 px-2.5 py-1 text-[10px] font-bold text-white shadow-lg whitespace-nowrap border border-amber-400/40">
            📖 {book.shortTitle} · Press E or Click
          </div>
        </Html>
      )}
    </group>
  );
}

export function LegalLibraryDesk() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const isStudio = atmosphere === 'studio';

  const libraryRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'warm-sand'), [isStudio]);
  useEffect(() => () => libraryRugTex.dispose(), [libraryRugTex]);

  return (
    <group position={[10.4, -1.66, 4.2]} rotation={[0, -0.58, 0]}>
      {/* Plush Woven Scandinavian Wool Library Rug */}
      <mesh position={[0, 0.016, 0.2]} receiveShadow>
        <boxGeometry args={[5.4, 0.024, 4.0]} />
        <meshStandardMaterial map={libraryRugTex} roughness={0.95} />
      </mesh>

      {/* Grand Walnut Legal Reference Desk */}
      <mesh position={[0, 0.86, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.1, 0.11, 1.38]} />
        <meshStandardMaterial color={isStudio ? '#7c4a27' : '#451a03'} roughness={0.4} metalness={0.08} />
      </mesh>

      {/* Leather desk blotter */}
      <mesh position={[0.28, 0.92, 0.08]} receiveShadow>
        <boxGeometry args={[1.55, 0.016, 0.86]} />
        <meshStandardMaterial color={isStudio ? '#1e293b' : '#0f172a'} roughness={0.7} />
      </mesh>

      {/* Brass Bookend holding the 3 upright Law Books */}
      <mesh position={[-0.96, 1.06, -0.18]} castShadow>
        <boxGeometry args={[0.06, 0.28, 0.26]} />
        <meshStandardMaterial color="#d97706" metalness={0.82} roughness={0.22} />
      </mesh>

      {/* Steel desk legs */}
      {[-1.38, 1.38].map((x) => (
        <mesh key={x} position={[x, 0.43, 0]} castShadow>
          <boxGeometry args={[0.09, 0.86, 1.2]} />
          <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.28} />
        </mesh>
      ))}
      <mesh position={[0, 0.54, -0.55]}>
        <boxGeometry args={[2.7, 0.58, 0.06]} />
        <meshStandardMaterial color={isStudio ? '#5c3419' : '#291002'} roughness={0.55} />
      </mesh>

      {/* Classic Banker / Executive Brass Lamp */}
      <group position={[-1.22, 0.92, -0.28]}>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.16, 0.18, 0.08, 16]} />
          <meshStandardMaterial color="#d97706" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.5, 10]} />
          <meshStandardMaterial color="#d97706" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh position={[0.08, 0.54, 0.04]} rotation={[0.25, 0, -0.35]}>
          <cylinderGeometry args={[0.12, 0.2, 0.18, 16]} />
          <meshStandardMaterial color="#047857" emissive="#10b981" emissiveIntensity={0.45} roughness={0.25} />
        </mesh>
        <pointLight position={[0.1, 0.42, 0.12]} intensity={isStudio ? 0.65 : 1.45} distance={4.8} color="#fde68a" />
      </group>

      {/* Cozy Ceramic Mug & Brass Fountain Pen on Desk */}
      <mesh position={[1.22, 0.99, -0.24]} castShadow>
        <cylinderGeometry args={[0.055, 0.048, 0.13, 14]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      <mesh position={[1.18, 0.935, 0.28]} rotation={[0, 0.4, Math.PI / 2]}>
        <cylinderGeometry args={[0.01, 0.01, 0.22, 8]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Brass Nameplate */}
      <mesh position={[1.08, 0.96, 0.46]} rotation={[-0.35, -0.15, 0]}>
        <boxGeometry args={[0.56, 0.11, 0.06]} />
        <meshStandardMaterial color="#d97706" metalness={0.82} roughness={0.22} />
      </mesh>

      {/* 5 TITLED HARDCOVER AI GOVERNANCE LAW BOOKS (Click OR Press E Nearby!) */}
      {DESK_BOOK_LAYOUT.map((b) => (
        <InteractiveBook
          key={b.bookId}
          bookId={b.bookId}
          position={b.localPos}
          rotation={b.rotation}
          size={b.size}
          flat={b.flat}
          coverTitle={b.coverTitle}
          coverSub={b.coverSub}
        />
      ))}

      {/* Executive leather chair */}
      <group position={[0.1, 0, -1.08]}>
        <mesh position={[0, 0.48, 0]} castShadow>
          <boxGeometry args={[0.66, 0.1, 0.62]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.9, -0.27]} castShadow>
          <boxGeometry args={[0.62, 0.78, 0.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.65} />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.46, 10]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.32, 0.32, 0.05, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.6} />
        </mesh>
      </group>

      {/* Desk Signpost */}
      <Html position={[0, 1.88, 0]} center zIndexRange={[5, 0]}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setActiveBook('eu-ai-act');
          }}
          className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold tracking-tight whitespace-nowrap shadow-md border transition hover:scale-105 ${
            isStudio
              ? 'bg-amber-50/95 text-amber-950 border-amber-300 hover:bg-amber-900 hover:text-white'
              : 'bg-slate-900/95 text-amber-200 border-amber-500/45 hover:bg-amber-600 hover:text-white'
          }`}
        >
          📚 Law Books · Press E Nearby or Click Any Book
        </button>
      </Html>
    </group>
  );
}
