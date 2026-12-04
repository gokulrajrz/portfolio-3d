'use client';

import { useFrame } from '@react-three/fiber';
import { useTheme } from 'next-themes';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { getTheme3DPalette } from '@/features/experience-3d/materials/ThemeMaterialManager';

interface HolographicPanel3DProps {
  title: string;
  subtitle: string;
  telemetryLines: string[];
  position: [number, number, number];
  rotation?: [number, number, number];
  width?: number;
  height?: number;
  selected?: boolean;
  onSelect?: () => void;
}

export function HolographicPanel3D({
  title,
  subtitle,
  telemetryLines,
  position,
  rotation = [0, 0, 0],
  width = 2.1,
  height = 1.25,
  selected = false,
  onSelect,
}: HolographicPanel3DProps) {
  const { resolvedTheme } = useTheme();
  const palette = useMemo(() => getTheme3DPalette(resolvedTheme), [resolvedTheme]);
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 300;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const isLight = resolvedTheme === 'light';
      ctx.fillStyle = isLight ? 'rgba(235, 242, 252, 0.88)' : 'rgba(12, 21, 38, 0.88)';
      ctx.fillRect(0, 0, 512, 300);

      ctx.strokeStyle = isLight ? '#1D6FE8' : '#6FD3FF';
      ctx.lineWidth = 3;
      ctx.strokeRect(8, 8, 496, 284);

      ctx.fillStyle = isLight ? '#1D6FE8' : '#6FD3FF';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(subtitle.toUpperCase(), 26, 44);

      ctx.fillStyle = isLight ? '#111722' : '#F2F5FA';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(title, 26, 86);

      ctx.fillStyle = isLight ? '#4A5568' : '#9AA6BC';
      ctx.font = '18px monospace';
      telemetryLines.slice(0, 4).forEach((line, idx) => {
        ctx.fillText(`• ${line}`, 26, 138 + idx * 36);
      });
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [resolvedTheme, title, subtitle, telemetryLines]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 1.4 + position[0]) * 0.05;
  });

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Back depth glass layer */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[width + 0.14, height + 0.14]} />
        <meshPhysicalMaterial
          color={palette.hologramGlass}
          transparent
          opacity={selected || hovered ? 0.55 : 0.34}
          roughness={0.18}
          metalness={0.15}
          transmission={0.25}
        />
      </mesh>

      {/* Front telemetry projection plane */}
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          transparent
          opacity={0.95}
          emissive={palette.hologramBorder}
          emissiveIntensity={selected || hovered ? 0.35 : 0.14}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}
