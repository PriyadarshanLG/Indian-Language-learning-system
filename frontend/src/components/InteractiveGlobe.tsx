/**
 * Interactive Globe Component
 * Displays a 3D rotating Earth that zooms into India with state information
 */

import { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Helper to interpolate between two angles using the shortest path.
const lerpAngle = (start: number, end: number, alpha: number) => {
  const normalized = THREE.MathUtils.euclideanModulo(end - start + Math.PI, Math.PI * 2) - Math.PI;
  return start + normalized * alpha;
};

// Create starfield background
function createStarfield(): THREE.Points {
  const starsGeometry = new THREE.BufferGeometry();
  const starCount = 10000;
  
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const baseColors = new Float32Array(starCount * 3);
  const twinklePhase = new Float32Array(starCount);
  const twinkleAmp = new Float32Array(starCount);
  
  for (let i = 0; i < starCount * 3; i += 3) {
    // Random positions in a large sphere
    const radius = 50 + Math.random() * 50;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    
    positions[i] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i + 2] = radius * Math.cos(phi);
    
    // Star colors (white with slight variations)
    const brightness = 0.8 + Math.random() * 0.2;
    const r = brightness;
    const g = brightness;
    const b = brightness * (0.9 + Math.random() * 0.1);
    colors[i] = r;
    colors[i + 1] = g;
    colors[i + 2] = b;
    baseColors[i] = r;
    baseColors[i + 1] = g;
    baseColors[i + 2] = b;
    
    // Per-star twinkle parameters
    const starIndex = i / 3;
    twinklePhase[starIndex] = Math.random() * Math.PI * 2;
    twinkleAmp[starIndex] = 0.6 + Math.random() * 0.4; // 0.6..1.0 intensity
  }
  
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  // Store base/twinkle data for animation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.baseColors = baseColors;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.twinklePhase = twinklePhase;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.twinkleAmp = twinkleAmp;
  
  const starsMaterial = new THREE.PointsMaterial({
    size: 0.25,
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  
  return new THREE.Points(starsGeometry, starsMaterial);
}

// Soft radial particle sprite for points (smoke-like)
function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Component for stars
function Starfield() {
  const stars = useMemo(() => createStarfield(), []);
  const starsRef = useRef<THREE.Points>(null);
  const frameBucketRef = useRef(0);
  
  useFrame((state) => {
    if (!starsRef.current) return;
    const mat = starsRef.current.material as THREE.PointsMaterial;
    const geom = starsRef.current.geometry as THREE.BufferGeometry & {
      userData: {
        baseColors: Float32Array;
        twinklePhase: Float32Array;
        twinkleAmp: Float32Array;
      }
    };
    const colorAttr = geom.getAttribute('color') as THREE.BufferAttribute;
    const base = geom.userData.baseColors;
    const phase = geom.userData.twinklePhase;
    const amp = geom.userData.twinkleAmp;
    const t = state.clock.elapsedTime;
    
    // Global subtle pulse for cohesive feel
    mat.size = 0.22 + 0.05 * Math.sin(t * 1.1);
    mat.needsUpdate = true;
    
    // Per-star twinkle in buckets to keep performance smooth
    const starCount = phase.length;
    const buckets = 8; // update 1/8 of stars per frame
    const bucketSize = Math.ceil(starCount / buckets);
    const bucket = frameBucketRef.current % buckets;
    const start = bucket * bucketSize;
    const end = Math.min(start + bucketSize, starCount);
    
    for (let s = start; s < end; s++) {
      const idx3 = s * 3;
      const local = 0.75 + (amp[s] * 0.25) * (0.5 + 0.5 * Math.sin(t * (1.0 + amp[s]) + phase[s]));
      colorAttr.array[idx3] = base[idx3] * local;
      colorAttr.array[idx3 + 1] = base[idx3 + 1] * local;
      colorAttr.array[idx3 + 2] = base[idx3 + 2] * local;
    }
    colorAttr.needsUpdate = true;
    frameBucketRef.current++;
  });
  
  return <primitive ref={starsRef} object={stars} />;
}

// Create a second layer of brighter, larger stars
function createBrightStars(): THREE.Points {
  const starsGeometry = new THREE.BufferGeometry();
  const starCount = 350; // few, but prominent
  
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const baseColors = new Float32Array(starCount * 3);
  const twinklePhase = new Float32Array(starCount);
  const twinkleAmp = new Float32Array(starCount);
  
  for (let i = 0; i < starCount; i++) {
    // Spread in a larger sphere to reduce clustering
    const radius = 70 + Math.random() * 60;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    
    const idx3 = i * 3;
    positions[idx3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[idx3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[idx3 + 2] = radius * Math.cos(phi);
    
    // Near white with subtle warm/cool shift
    const hueShift = (Math.random() - 0.5) * 0.06; // -0.03..0.03
    const base = 0.95 + Math.random() * 0.05;
    const r = Math.min(1, base + hueShift);
    const g = Math.min(1, base);
    const b = Math.min(1, base - hueShift);
    colors[idx3] = r;
    colors[idx3 + 1] = g;
    colors[idx3 + 2] = b;
    baseColors[idx3] = r;
    baseColors[idx3 + 1] = g;
    baseColors[idx3 + 2] = b;
    
    // Larger twinkle amplitude for prominent stars
    twinklePhase[i] = Math.random() * Math.PI * 2;
    twinkleAmp[i] = 0.9 + Math.random() * 0.8; // 0.9..1.7
  }
  
  starsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starsGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.baseColors = baseColors;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.twinklePhase = twinklePhase;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (starsGeometry as any).userData.twinkleAmp = twinkleAmp;
  
  const starsMaterial = new THREE.PointsMaterial({
    size: 0.8,
    vertexColors: true,
    transparent: true,
    opacity: 1.0,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  
  return new THREE.Points(starsGeometry, starsMaterial);
}

function BrightStars() {
  const stars = useMemo(() => createBrightStars(), []);
  const starsRef = useRef<THREE.Points>(null);
  const frameBucketRef = useRef(0);
  
  useFrame((state) => {
    if (!starsRef.current) return;
    const mat = starsRef.current.material as THREE.PointsMaterial;
    const geom = starsRef.current.geometry as THREE.BufferGeometry & {
      userData: {
        baseColors: Float32Array;
        twinklePhase: Float32Array;
        twinkleAmp: Float32Array;
      }
    };
    const colorAttr = geom.getAttribute('color') as THREE.BufferAttribute;
    const base = geom.userData.baseColors;
    const phase = geom.userData.twinklePhase;
    const amp = geom.userData.twinkleAmp;
    const t = state.clock.elapsedTime;
    
    // Slight size pulse
    mat.size = 0.75 + 0.15 * Math.sin(t * 0.9);
    mat.needsUpdate = true;
    
    // Per-star twinkle (bigger amplitude than background stars)
    const starCount = phase.length;
    const buckets = 6;
    const bucketSize = Math.ceil(starCount / buckets);
    const bucket = frameBucketRef.current % buckets;
    const start = bucket * bucketSize;
    const end = Math.min(start + bucketSize, starCount);
    
    for (let s = start; s < end; s++) {
      const idx3 = s * 3;
      const local = 0.8 + (amp[s] * 0.35) * (0.5 + 0.5 * Math.sin(t * (0.8 + amp[s] * 0.6) + phase[s]));
      colorAttr.array[idx3] = base[idx3] * local;
      colorAttr.array[idx3 + 1] = base[idx3 + 1] * local;
      colorAttr.array[idx3 + 2] = base[idx3 + 2] * local;
    }
    colorAttr.needsUpdate = true;
    frameBucketRef.current++;
  });
  
  return <primitive ref={starsRef} object={stars} />;
}
// Create cloud texture
function createCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Transparent background
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Create cloud patterns using noise-like circles
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  
  // Generate random cloud clusters
  for (let i = 0; i < 150; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const size = 30 + Math.random() * 80;
    const opacity = 0.3 + Math.random() * 0.5;
    
    // Create cloud cluster with multiple overlapping circles
    const numCircles = 3 + Math.floor(Math.random() * 5);
    for (let j = 0; j < numCircles; j++) {
      const offsetX = (Math.random() - 0.5) * size;
      const offsetY = (Math.random() - 0.5) * size * 0.5;
      const circleSize = size * (0.5 + Math.random() * 0.5);
      
      const gradient = ctx.createRadialGradient(
        x + offsetX, y + offsetY, 0,
        x + offsetX, y + offsetY, circleSize
      );
      gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
      gradient.addColorStop(0.5, `rgba(255, 255, 255, ${opacity * 0.5})`);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x + offsetX, y + offsetY, circleSize, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Cloud layer component
function CloudLayer({ parentRotation }: { parentRotation: THREE.Mesh | null }) {
  const cloudRef = useRef<THREE.Mesh>(null);
  const [cloudTexture, setCloudTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    // Try to load real cloud texture first
    const loader = new THREE.TextureLoader();
    
    loader.load(
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_clouds_1024.png',
      (loadedTexture) => {
        loadedTexture.needsUpdate = true;
        setCloudTexture(loadedTexture);
        console.log('Loaded real cloud texture');
      },
      undefined,
      () => {
        // Fallback to procedural clouds
        console.log('Using procedural cloud texture');
        const proceduralClouds = createCloudTexture();
        setCloudTexture(proceduralClouds);
      }
    );
  }, []);

  useFrame((state, delta) => {
    if (cloudRef.current) {
      // Rotate clouds slightly slower than Earth for dynamic effect
      cloudRef.current.rotation.y += delta * 0.02;
    }
  });

  if (!cloudTexture) {
    return null;
  }

  return (
    <Sphere ref={cloudRef} args={[2.02, 64, 64]}>
      <meshStandardMaterial
        map={cloudTexture}
        transparent
        opacity={0.5}
        depthWrite={false}
        roughness={1}
        emissive="#ffffff"
        emissiveIntensity={0.1}
      />
    </Sphere>
  );
}

// Atmosphere glow around Earth
function AtmosphereGlow() {
  return (
    <Sphere args={[2.18, 64, 64]}>
      <meshBasicMaterial
        color="#87ceeb"
        transparent
        opacity={0.3}
        side={THREE.BackSide}
      />
    </Sphere>
  );
}

// Component for individual asteroid
function Asteroid({ position, rotationSpeed, moveSpeed, size }: { 
  position: [number, number, number]; 
  rotationSpeed: number;
  moveSpeed: [number, number, number];
  size: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const positionRef = useRef<THREE.Vector3>(new THREE.Vector3(...position));
  const moveDirection = useRef<THREE.Vector3>(new THREE.Vector3(...moveSpeed).normalize());

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Rotate asteroid
      meshRef.current.rotation.x += delta * rotationSpeed;
      meshRef.current.rotation.y += delta * rotationSpeed * 0.7;
      meshRef.current.rotation.z += delta * rotationSpeed * 0.5;
      
      // Move asteroid
      const speed = 0.3;
      positionRef.current.add(moveDirection.current.clone().multiplyScalar(speed * delta));
      
      // Wrap around if too far from center
      const maxDistance = 15;
      if (positionRef.current.length() > maxDistance) {
        positionRef.current.normalize().multiplyScalar(-maxDistance);
      }
      
      meshRef.current.position.copy(positionRef.current);
    }
  });

  // Create random asteroid shape using BoxGeometry with random scale
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(size, size * (0.7 + Math.random() * 0.6), size * (0.7 + Math.random() * 0.6));
    // Add some randomness to vertices for irregular shape
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const noise = (Math.random() - 0.5) * 0.2;
      positions.setXYZ(i, x + noise, y + noise, z + noise);
    }
    positions.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, [size]);

  return (
    <mesh ref={meshRef} geometry={geometry} position={position}>
      <meshStandardMaterial
        color="#5a5a5a"
        roughness={0.8}
        metalness={0.1}
        emissive="#2a2a2a"
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

// Component for a single falling asteroid with glowing tail
function FallingAsteroid() {
  const asteroidRef = useRef<THREE.Mesh>(null);
  const tailRef = useRef<THREE.Points>(null);
  const fireRef = useRef<THREE.Points>(null);
  const smokeRef = useRef<THREE.Points>(null);
  // Start from upper right corner (visible, clearly in front of Earth)
  // Camera is at [0, 0, 5], Earth at [0, 0, 0], so z > 0 keeps it in front
  const positionRef = useRef<THREE.Vector3>(new THREE.Vector3(4.5, 2.8, -2.0));
  // Move to lower left corner, but keep z positive to stay in front of Earth
  const velocityRef = useRef<THREE.Vector3>(new THREE.Vector3(-0.8, -0.7, 0).normalize());
  const tailPositions = useRef<THREE.Vector3[]>([]);
  const firePositions = useRef<THREE.Vector3[]>([]);
  const smokePositions = useRef<THREE.Vector3[]>([]);
  const fireVelocities = useRef<THREE.Vector3[]>([]);
  const smokeVelocities = useRef<THREE.Vector3[]>([]);
  const [asteroidTexture, setAsteroidTexture] = useState<THREE.Texture | null>(null);

  // Create procedural asteroid texture immediately (always available)
  const proceduralAsteroidTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d')!;
    
    // Realistic rock base colors (dark gray-brown stone)
    const baseR = 40 + Math.random() * 15;
    const baseG = 35 + Math.random() * 12;
    const baseB = 30 + Math.random() * 10;
    
    // Fill with base rock color
    ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Create realistic rock grain structure
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Multi-scale rock texture generation
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const idx = (y * canvas.width + x) * 4;
        
        // Large scale rock formations (layers)
        const layerNoise = Math.sin(x * 0.008 + y * 0.006) * Math.cos(x * 0.005 - y * 0.007) * 12;
        
        // Medium scale rock grain
        const grainNoise = (Math.sin(x * 0.04) * Math.cos(y * 0.04) + Math.sin(x * 0.06) * Math.cos(y * 0.08)) * 8;
        
        // Small scale surface texture
        const surfaceNoise = (Math.random() - 0.5) * 15;
        
        // Mineral variation (iron, quartz flecks)
        const mineralVariation = Math.random() > 0.95 ? (Math.random() - 0.5) * 25 : 0;
        
        // Rust/oxidation patches
        const rustFactor = (Math.sin(x * 0.02 + y * 0.015) + 1) * 0.5;
        const rustR = rustFactor * 12;
        const rustG = rustFactor * 6;
        
        const totalVariation = layerNoise + grainNoise + surfaceNoise + mineralVariation;
        
        // Rock color with natural variation
        data[idx] = Math.max(30, Math.min(90, baseR + totalVariation + rustR));     // R
        data[idx + 1] = Math.max(28, Math.min(85, baseG + totalVariation + rustG)); // G
        data[idx + 2] = Math.max(25, Math.min(80, baseB + totalVariation * 0.8)); // B (less blue)
        data[idx + 3] = 255;
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    // Add rock layers and stratification
    for (let i = 0; i < 20; i++) {
      const y = Math.random() * canvas.height;
      const thickness = 3 + Math.random() * 8;
      const variation = 20 + Math.random() * 40;
      
      ctx.fillStyle = `rgba(${baseR - variation}, ${baseG - variation}, ${baseB - variation}, ${0.3 + Math.random() * 0.4})`;
      ctx.fillRect(0, y, canvas.width, thickness);
      
      // Add layer texture
      for (let j = 0; j < 50; j++) {
        const x = Math.random() * canvas.width;
        const size = 1 + Math.random() * 3;
        ctx.fillRect(x, y + Math.random() * thickness, size, size * 0.5);
      }
    }
    
    // Add deep rock fissures and cracks
    for (let i = 0; i < 40; i++) {
      const x1 = Math.random() * canvas.width;
      const y1 = Math.random() * canvas.height;
      const segments = 4 + Math.floor(Math.random() * 6);
      const depth = 30 + Math.random() * 25;
      
      ctx.strokeStyle = `rgba(${baseR - depth}, ${baseG - depth}, ${baseB - depth}, ${0.8 + Math.random() * 0.2})`;
      ctx.lineWidth = 2 + Math.random() * 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      
      let currentX = x1;
      let currentY = y1;
      for (let j = 0; j < segments; j++) {
        const angle = (Math.random() - 0.5) * Math.PI * 0.8;
        const length = 40 + Math.random() * 100;
        currentX += Math.cos(angle) * length;
        currentY += Math.sin(angle) * length;
        ctx.lineTo(currentX, currentY);
      }
      ctx.stroke();
      
      // Add shadow inside crack
      ctx.strokeStyle = `rgba(10, 10, 10, ${0.5 + Math.random() * 0.3})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    
    // Add realistic impact craters with proper depth
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 10 + Math.random() * 50;
      const depth = 25 + Math.random() * 40;
      
      // Crater rim (raised, lighter)
      const rimGradient = ctx.createRadialGradient(x, y, radius * 0.75, x, y, radius * 1.2);
      rimGradient.addColorStop(0, `rgba(${baseR + 8}, ${baseG + 8}, ${baseB + 8}, 0)`);
      rimGradient.addColorStop(0.5, `rgba(${baseR + 12}, ${baseG + 12}, ${baseB + 12}, 0.4)`);
      rimGradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      ctx.fillStyle = rimGradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 1.2, 0, Math.PI * 2);
      ctx.fill();
      
      // Deep crater center
      const craterGradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 0.75);
      craterGradient.addColorStop(0, `rgba(${Math.max(5, baseR - depth)}, ${Math.max(5, baseG - depth)}, ${Math.max(5, baseB - depth)}, 1)`);
      craterGradient.addColorStop(0.4, `rgba(${Math.max(10, baseR - depth * 0.8)}, ${Math.max(10, baseG - depth * 0.8)}, ${Math.max(10, baseB - depth * 0.8)}, 0.95)`);
      craterGradient.addColorStop(0.8, `rgba(${baseR - depth * 0.4}, ${baseG - depth * 0.4}, ${baseB - depth * 0.4}, 0.6)`);
      craterGradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      ctx.fillStyle = craterGradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add surface pitting and micro-impacts
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 1.5 + Math.random() * 6;
      const depth = 10 + Math.random() * 20;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${Math.max(15, baseR - depth)}, ${Math.max(15, baseG - depth)}, ${Math.max(15, baseB - depth)}, 0.9)`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add mineral veins and crystal formations
    for (let i = 0; i < 35; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const length = 60 + Math.random() * 180;
      const angle = Math.random() * Math.PI * 2;
      const width = 3 + Math.random() * 6;
      const brightness = Math.random() > 0.5 ? 1.3 : 0.7;
      
      ctx.strokeStyle = `rgba(${(baseR * brightness)}, ${(baseG * brightness)}, ${(baseB * brightness)}, ${0.5 + Math.random() * 0.3})`;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
      ctx.stroke();
    }
    
    // Add rock grain texture (crystalline structure)
    for (let i = 0; i < 800; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 0.5 + Math.random() * 2.5;
      const brightness = 0.7 + Math.random() * 0.6;
      const gray = (baseR + baseG + baseB) / 3 * brightness;
      ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${0.25 + Math.random() * 0.35})`;
      ctx.fillRect(x, y, size, size);
    }
    
    // Add oxidation and rust patches
    for (let i = 0; i < 25; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 20 + Math.random() * 50;
      const opacity = 0.15 + Math.random() * 0.25;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${baseR + 15}, ${baseG + 8}, ${baseB - 5}, ${opacity})`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add weathering and erosion patterns
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 40 + Math.random() * 80;
      const opacity = 0.12 + Math.random() * 0.18;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${baseR - 8}, ${baseG - 8}, ${baseB - 8}, ${opacity})`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  }, []);

  // Create ultra-realistic solid rock/stone texture (fallback function)
  const createAsteroidTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 2048;
    const ctx = canvas.getContext('2d')!;
    
    // Realistic rock base colors (dark gray-brown stone)
    const baseR = 40 + Math.random() * 15;
    const baseG = 35 + Math.random() * 12;
    const baseB = 30 + Math.random() * 10;
    
    // Fill with base rock color
    ctx.fillStyle = `rgb(${baseR}, ${baseG}, ${baseB})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Create realistic rock grain structure
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    // Multi-scale rock texture generation
    for (let y = 0; y < canvas.height; y++) {
      for (let x = 0; x < canvas.width; x++) {
        const idx = (y * canvas.width + x) * 4;
        
        // Large scale rock formations (layers)
        const layerNoise = Math.sin(x * 0.008 + y * 0.006) * Math.cos(x * 0.005 - y * 0.007) * 12;
        
        // Medium scale rock grain
        const grainNoise = (Math.sin(x * 0.04) * Math.cos(y * 0.04) + Math.sin(x * 0.06) * Math.cos(y * 0.08)) * 8;
        
        // Small scale surface texture
        const surfaceNoise = (Math.random() - 0.5) * 15;
        
        // Mineral variation (iron, quartz flecks)
        const mineralVariation = Math.random() > 0.95 ? (Math.random() - 0.5) * 25 : 0;
        
        // Rust/oxidation patches
        const rustFactor = (Math.sin(x * 0.02 + y * 0.015) + 1) * 0.5;
        const rustR = rustFactor * 12;
        const rustG = rustFactor * 6;
        
        const totalVariation = layerNoise + grainNoise + surfaceNoise + mineralVariation;
        
        // Rock color with natural variation
        data[idx] = Math.max(30, Math.min(90, baseR + totalVariation + rustR));     // R
        data[idx + 1] = Math.max(28, Math.min(85, baseG + totalVariation + rustG)); // G
        data[idx + 2] = Math.max(25, Math.min(80, baseB + totalVariation * 0.8)); // B (less blue)
        data[idx + 3] = 255;
      }
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    // Add rock layers and stratification
    for (let i = 0; i < 20; i++) {
      const y = Math.random() * canvas.height;
      const thickness = 3 + Math.random() * 8;
      const variation = 20 + Math.random() * 40;
      
      ctx.fillStyle = `rgba(${baseR - variation}, ${baseG - variation}, ${baseB - variation}, ${0.3 + Math.random() * 0.4})`;
      ctx.fillRect(0, y, canvas.width, thickness);
      
      // Add layer texture
      for (let j = 0; j < 50; j++) {
        const x = Math.random() * canvas.width;
        const size = 1 + Math.random() * 3;
        ctx.fillRect(x, y + Math.random() * thickness, size, size * 0.5);
      }
    }
    
    // Add deep rock fissures and cracks
    for (let i = 0; i < 40; i++) {
      const x1 = Math.random() * canvas.width;
      const y1 = Math.random() * canvas.height;
      const segments = 4 + Math.floor(Math.random() * 6);
      const depth = 30 + Math.random() * 25;
      
      ctx.strokeStyle = `rgba(${baseR - depth}, ${baseG - depth}, ${baseB - depth}, ${0.8 + Math.random() * 0.2})`;
      ctx.lineWidth = 2 + Math.random() * 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      
      let currentX = x1;
      let currentY = y1;
      for (let j = 0; j < segments; j++) {
        const angle = (Math.random() - 0.5) * Math.PI * 0.8;
        const length = 40 + Math.random() * 100;
        currentX += Math.cos(angle) * length;
        currentY += Math.sin(angle) * length;
        ctx.lineTo(currentX, currentY);
      }
      ctx.stroke();
      
      // Add shadow inside crack
      ctx.strokeStyle = `rgba(10, 10, 10, ${0.5 + Math.random() * 0.3})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    
    // Add realistic impact craters with proper depth
    for (let i = 0; i < 120; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 10 + Math.random() * 50;
      const depth = 25 + Math.random() * 40;
      
      // Crater rim (raised, lighter)
      const rimGradient = ctx.createRadialGradient(x, y, radius * 0.75, x, y, radius * 1.2);
      rimGradient.addColorStop(0, `rgba(${baseR + 8}, ${baseG + 8}, ${baseB + 8}, 0)`);
      rimGradient.addColorStop(0.5, `rgba(${baseR + 12}, ${baseG + 12}, ${baseB + 12}, 0.4)`);
      rimGradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      ctx.fillStyle = rimGradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 1.2, 0, Math.PI * 2);
      ctx.fill();
      
      // Deep crater center
      const craterGradient = ctx.createRadialGradient(x, y, 0, x, y, radius * 0.75);
      craterGradient.addColorStop(0, `rgba(${Math.max(5, baseR - depth)}, ${Math.max(5, baseG - depth)}, ${Math.max(5, baseB - depth)}, 1)`);
      craterGradient.addColorStop(0.4, `rgba(${Math.max(10, baseR - depth * 0.8)}, ${Math.max(10, baseG - depth * 0.8)}, ${Math.max(10, baseB - depth * 0.8)}, 0.95)`);
      craterGradient.addColorStop(0.8, `rgba(${baseR - depth * 0.4}, ${baseG - depth * 0.4}, ${baseB - depth * 0.4}, 0.6)`);
      craterGradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      ctx.fillStyle = craterGradient;
      ctx.beginPath();
      ctx.arc(x, y, radius * 0.75, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add surface pitting and micro-impacts
    for (let i = 0; i < 300; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const radius = 1.5 + Math.random() * 6;
      const depth = 10 + Math.random() * 20;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${Math.max(15, baseR - depth)}, ${Math.max(15, baseG - depth)}, ${Math.max(15, baseB - depth)}, 0.9)`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add mineral veins and crystal formations
    for (let i = 0; i < 35; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const length = 60 + Math.random() * 180;
      const angle = Math.random() * Math.PI * 2;
      const width = 3 + Math.random() * 6;
      const brightness = Math.random() > 0.5 ? 1.3 : 0.7;
      
      ctx.strokeStyle = `rgba(${(baseR * brightness)}, ${(baseG * brightness)}, ${(baseB * brightness)}, ${0.5 + Math.random() * 0.3})`;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
      ctx.stroke();
    }
    
    // Add rock grain texture (crystalline structure)
    for (let i = 0; i < 800; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 0.5 + Math.random() * 2.5;
      const brightness = 0.7 + Math.random() * 0.6;
      const gray = (baseR + baseG + baseB) / 3 * brightness;
      ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${0.25 + Math.random() * 0.35})`;
      ctx.fillRect(x, y, size, size);
    }
    
    // Add oxidation and rust patches
    for (let i = 0; i < 25; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 20 + Math.random() * 50;
      const opacity = 0.15 + Math.random() * 0.25;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${baseR + 15}, ${baseG + 8}, ${baseB - 5}, ${opacity})`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    // Add weathering and erosion patterns
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = 40 + Math.random() * 80;
      const opacity = 0.12 + Math.random() * 0.18;
      
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, `rgba(${baseR - 8}, ${baseG - 8}, ${baseB - 8}, ${opacity})`);
      gradient.addColorStop(1, `rgba(${baseR}, ${baseG}, ${baseB}, 0)`);
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.needsUpdate = true;
    return tex;
  };

  // Load realistic asteroid texture
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    
    // Try to load real asteroid/rock textures
    const asteroidTextureUrls = [
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/terrain/rock.jpg',
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/terrain/rock.jpg',
      'https://threejs.org/examples/textures/terrain/rock.jpg',
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/terrain/grasslight-big.jpg',
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/terrain/grasslight-big.jpg'
    ];
    
    const tryLoadAsteroidTexture = (index: number) => {
      if (index >= asteroidTextureUrls.length) {
        // Fallback to procedural asteroid texture (already created)
        setAsteroidTexture(proceduralAsteroidTexture);
        return;
      }
      
      loader.load(
        asteroidTextureUrls[index],
        (loadedTexture) => {
          loadedTexture.colorSpace = THREE.SRGBColorSpace;
          loadedTexture.wrapS = THREE.RepeatWrapping;
          loadedTexture.wrapT = THREE.RepeatWrapping;
          loadedTexture.repeat.set(2, 2); // Tile the texture for better coverage
          loadedTexture.needsUpdate = true;
          setAsteroidTexture(loadedTexture);
        },
        undefined,
        () => {
          tryLoadAsteroidTexture(index + 1);
        }
      );
    };
    
    tryLoadAsteroidTexture(0);
  }, [proceduralAsteroidTexture]);

  // Create tail particles with smoke-like trail
  const tailGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const particleCount = 25;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      
      // Smoke-gray gradient (darker as it gets older)
      const t = i / particleCount;
      const gray = 0.75 - t * 0.45; // 0.75 -> 0.30
      colors[i * 3] = gray;
      colors[i * 3 + 1] = gray;
      colors[i * 3 + 2] = gray;
      
      // Size decreases along tail (shorter, softer)
      sizes[i] = 0.09 * (1 - t * 0.95);
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, []);

  // Create fire particles geometry with opacity
  const fireGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const particleCount = 60;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 4); // RGBA for opacity
    const sizes = new Float32Array(particleCount);
    
    // Initialize fire velocities
    fireVelocities.current = [];
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      
      // Fire colors with opacity: white/yellow/orange/red
      const rand = Math.random();
      if (rand < 0.25) {
        // White hot center
        colors[i * 4] = 1.0;
        colors[i * 4 + 1] = 1.0;
        colors[i * 4 + 2] = 0.9;
        colors[i * 4 + 3] = 1.0; // Alpha
      } else if (rand < 0.5) {
        // Yellow
        colors[i * 4] = 1.0;
        colors[i * 4 + 1] = 0.95;
        colors[i * 4 + 2] = 0.3;
        colors[i * 4 + 3] = 0.95;
      } else if (rand < 0.75) {
        // Orange
        colors[i * 4] = 1.0;
        colors[i * 4 + 1] = 0.6;
        colors[i * 4 + 2] = 0.15;
        colors[i * 4 + 3] = 0.9;
      } else {
        // Red
        colors[i * 4] = 0.95;
        colors[i * 4 + 1] = 0.3;
        colors[i * 4 + 2] = 0.1;
        colors[i * 4 + 3] = 0.85;
      }
      
      sizes[i] = 0.05 + Math.random() * 0.06;
      
      // Initialize per-particle velocity for smooth movement
      fireVelocities.current.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.08,
        (Math.random() - 0.5) * 0.08,
        (Math.random() - 0.5) * 0.08
      ));
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, []);

  // Create smoke particles geometry with opacity
  const smokeGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const particleCount = 40;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 4); // RGBA for opacity
    const sizes = new Float32Array(particleCount);
    
    // Initialize smoke velocities
    smokeVelocities.current = [];
    
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 0;
      
      // Smoke colors: dark gray to lighter gray with opacity
      const gray = 0.08 + Math.random() * 0.25;
      colors[i * 4] = gray;
      colors[i * 4 + 1] = gray;
      colors[i * 4 + 2] = gray;
      colors[i * 4 + 3] = 0.4 + Math.random() * 0.4; // Varying opacity
      
      sizes[i] = 0.10 + Math.random() * 0.14;
      
      // Initialize per-particle velocity for smooth movement
      smokeVelocities.current.push(new THREE.Vector3(
        (Math.random() - 0.5) * 0.04,
        Math.random() * 0.06 + 0.03, // Upward bias
        (Math.random() - 0.5) * 0.04
      ));
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    return geometry;
  }, []);

  // Create solid, realistic rock structure with proper volume
  const asteroidGeometry = useMemo(() => {
    // Use higher subdivision for detailed solid rock structure
    const geo = new THREE.IcosahedronGeometry(0.12, 4);
    const positions = geo.attributes.position;
    
    // Create realistic solid rock deformation with proper structure
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      
      // Calculate distance from center to maintain solid volume
      const dist = Math.sqrt(x * x + y * y + z * z);
      const normalizedDist = dist / 0.18;
      
      // Large scale rock formations (major structural features)
      const largeFormation = Math.sin(x * 10) * Math.cos(y * 10) * Math.sin(z * 10) * 0.18;
      const largeFormation2 = Math.sin(x * 7 + y * 5) * Math.cos(y * 8 - z * 6) * 0.12;
      
      // Medium scale rocky protrusions and indentations
      const mediumProtrusion = (Math.random() - 0.5) * 0.28;
      const mediumIndentation = (Math.random() - 0.5) * 0.22;
      
      // Small scale surface detail (rock grain and roughness)
      const smallDetail = (Math.random() - 0.5) * 0.15;
      
      // Directional rock structure (like layered sedimentary rock)
      const layerX = Math.sin(y * 12 + z * 8) * 0.1;
      const layerY = Math.sin(x * 12 + z * 8) * 0.1;
      const layerZ = Math.sin(x * 12 + y * 8) * 0.1;
      
      // Combine all structural elements for realistic solid rock
      const totalDeformX = largeFormation + largeFormation2 * 0.6 + 
                          (mediumProtrusion + mediumIndentation) * 0.4 + 
                          smallDetail * 0.3 + layerX;
      const totalDeformY = largeFormation + largeFormation2 * 0.6 + 
                          (mediumProtrusion + mediumIndentation) * 0.4 + 
                          smallDetail * 0.3 + layerY;
      const totalDeformZ = largeFormation + largeFormation2 * 0.6 + 
                          (mediumProtrusion + mediumIndentation) * 0.4 + 
                          smallDetail * 0.3 + layerZ;
      
      // Apply deformation to create solid rock structure
      // Scale factor ensures volume is maintained (solid, not hollow)
      const baseRadius = 0.12; // Smaller asteroid size
      const deformationFactor = 0.6; // Controls how much deformation
      const newX = x + totalDeformX * deformationFactor;
      const newY = y + totalDeformY * deformationFactor;
      const newZ = z + totalDeformZ * deformationFactor;
      
      // Normalize to maintain approximate size while keeping solid structure
      const newDist = Math.sqrt(newX * newX + newY * newY + newZ * newZ);
      const scaleFactor = baseRadius / Math.max(newDist, baseRadius * 0.7);
      
      positions.setXYZ(
        i, 
        newX * scaleFactor, 
        newY * scaleFactor, 
        newZ * scaleFactor
      );
    }
    
    positions.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  }, []);

  const coreRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const tailSprite = useMemo(() => createSoftParticleTexture(), []);

  useFrame((state, delta) => {
    // Only require the main asteroid ref to be ready
    if (asteroidRef.current) {
      // Update asteroid position
      const speed = 1.5;
      positionRef.current.add(velocityRef.current.clone().multiplyScalar(speed * delta));
      
      // Keep z fixed behind Earth (ensure it stays behind the globe)
      positionRef.current.z = -2.0;
      velocityRef.current.z = 0;
      
      // Update main asteroid position
      asteroidRef.current.position.copy(positionRef.current);
      
      // Update other refs if they exist
      if (coreRef.current) {
        coreRef.current.position.copy(positionRef.current);
      }
      if (glowRef.current) {
        glowRef.current.position.copy(positionRef.current);
      }
      
      // Update tail positions (shorter trail with slight spread)
      tailPositions.current.unshift(positionRef.current.clone());
      if (tailPositions.current.length > 25) {
        tailPositions.current.pop();
      }
      
      // Update fire positions (around leading edge and sides) - smooth physics-based
      const forward = velocityRef.current.clone().normalize();
      const perp = new THREE.Vector3(-forward.y, forward.x, 0).normalize();
      const fireHead = positionRef.current.clone().add(forward.clone().multiplyScalar(0.1));
      const sideOffset = 0.05;
      const fireLeft = fireHead.clone().add(perp.clone().multiplyScalar(sideOffset));
      const fireRight = fireHead.clone().add(perp.clone().multiplyScalar(-sideOffset));
      firePositions.current.unshift(fireHead, fireLeft, fireRight);
      if (firePositions.current.length > 90) {
        firePositions.current.pop();
        fireVelocities.current.pop();
      }
      // Add new velocity for new particle
      while (fireVelocities.current.length < firePositions.current.length) {
        const base = new THREE.Vector3(
          (Math.random() - 0.5) * 0.08,
          (Math.random() - 0.5) * 0.08,
          (Math.random() - 0.5) * 0.08
        );
        fireVelocities.current.unshift(base);
      }
      
      // Update smoke positions (behind asteroid) and on sides near stone - shorter trail
      const back = positionRef.current.clone().add(forward.clone().multiplyScalar(-0.16));
      const sideSmokeLeft = positionRef.current.clone().add(perp.clone().multiplyScalar(0.06));
      const sideSmokeRight = positionRef.current.clone().add(perp.clone().multiplyScalar(-0.06));
      smokePositions.current.unshift(back, sideSmokeLeft, sideSmokeRight);
      if (smokePositions.current.length > 60) {
        smokePositions.current.pop();
        smokeVelocities.current.pop();
      }
      // Add new velocity for new particle
      while (smokeVelocities.current.length < smokePositions.current.length) {
        smokeVelocities.current.unshift(new THREE.Vector3(
          (Math.random() - 0.5) * 0.04,
          Math.random() * 0.06 + 0.03,
          (Math.random() - 0.5) * 0.04
        ));
      }
      
      // Update tail geometry
      if (tailRef.current) {
        const tailPos = tailRef.current.geometry.attributes.position;
        const tailSizes = tailRef.current.geometry.attributes.size;
        
        for (let i = 0; i < tailPositions.current.length && i < tailPos.count; i++) {
          const pos = tailPositions.current[i];
          const spread = i * 0.015;
          const offset = velocityRef.current.clone().multiplyScalar(-spread);
          // add a slight perpendicular jitter to break up a straight line (smoke thickness)
          const perp = new THREE.Vector3(-velocityRef.current.y, velocityRef.current.x, 0).normalize();
          const thickness = 0.015 * (i / tailPositions.current.length);
          const side = (i % 2 === 0 ? 1 : -1);
          const jitter = perp.multiplyScalar(thickness * side);
          tailPos.setXYZ(i, pos.x + offset.x + jitter.x, pos.y + offset.y + jitter.y, pos.z + offset.z + jitter.z);
          
          if (tailSizes) {
            tailSizes.setX(i, 0.12 * (1 - (i / tailPositions.current.length) * 0.95));
          }
        }
        tailPos.needsUpdate = true;
        if (tailSizes) tailSizes.needsUpdate = true;
      }
      
      // Update fire geometry - smooth physics-based movement (shorter fade)
      if (fireRef.current) {
        const firePos = fireRef.current.geometry.attributes.position;
        const fireSizes = fireRef.current.geometry.attributes.size;
        const fireColors = fireRef.current.geometry.attributes.color;
        
        for (let i = 0; i < firePositions.current.length && i < fireVelocities.current.length && i < firePos.count; i++) {
          const basePos = firePositions.current[i];
          const vel = fireVelocities.current[i];
          
          // Update velocity with realistic turbulence (smooth, physics-based)
          const turbulence = 0.004;
          vel.x += (Math.random() - 0.5) * turbulence * delta * 60;
          vel.y += (Math.random() - 0.5) * turbulence * delta * 60;
          vel.z += (Math.random() - 0.5) * turbulence * delta * 60;
          
          // Dampen velocity for stability (smoother decay)
          vel.multiplyScalar(0.987);
          
          // Update position based on velocity with smooth time-based accumulation
          const age = i / firePositions.current.length;
          const timeOffset = age * 0.35;
          const offset = vel.clone().multiplyScalar(timeOffset);
          const finalPos = basePos.clone().add(offset);
          
          firePos.setXYZ(i, finalPos.x, finalPos.y, finalPos.z);
          
          // Update size with smooth fade (smaller)
          if (fireSizes) {
            const age = i / firePositions.current.length;
            const fade = Math.max(0, 1 - age * 1.0);
            const baseSize = 0.06 + (i % 4) * 0.018;
            fireSizes.setX(i, baseSize * fade);
          }
          
          // Update opacity for smooth fade-out (faster)
          if (fireColors) {
            const age = i / firePositions.current.length;
            const opacity = Math.max(0, 1 - age * 1.2);
            const idx = i * 4;
            fireColors.array[idx + 3] = opacity;
          }
        }
        firePos.needsUpdate = true;
        if (fireSizes) fireSizes.needsUpdate = true;
        if (fireColors) fireColors.needsUpdate = true;
      }
      
      // Update smoke geometry - smooth physics-based movement (shorter fade)
      if (smokeRef.current) {
        const smokePos = smokeRef.current.geometry.attributes.position;
        const smokeSizes = smokeRef.current.geometry.attributes.size;
        const smokeColors = smokeRef.current.geometry.attributes.color;
        
        for (let i = 0; i < smokePositions.current.length && i < smokeVelocities.current.length && i < smokePos.count; i++) {
          const basePos = smokePositions.current[i];
          const vel = smokeVelocities.current[i];
          
          // Update velocity with realistic turbulence and upward drift
          const turbulence = 0.003;
          vel.x += (Math.random() - 0.5) * turbulence * delta * 60;
          vel.y += (Math.random() - 0.5) * turbulence * delta * 60 + 0.015 * delta; // Upward bias
          vel.z += (Math.random() - 0.5) * turbulence * delta * 60;
          
          // Dampen velocity for stability (smoke moves slower, more stable)
          vel.multiplyScalar(0.994);
          
          // Update position based on velocity with smooth time-based accumulation
          const age = i / smokePositions.current.length;
        const timeOffset = age * 0.5;
          const offset = vel.clone().multiplyScalar(timeOffset);
          const finalPos = basePos.clone().add(offset);
          
          smokePos.setXYZ(i, finalPos.x, finalPos.y, finalPos.z);
          
        // Update size with smooth expansion (smaller)
          if (smokeSizes) {
            const age = i / smokePositions.current.length;
          const expand = 1 + age * 0.7;
          const baseSize = 0.09 + (i % 5) * 0.025;
            smokeSizes.setX(i, baseSize * expand);
          }
          
        // Update opacity for smooth fade-out (faster dispersion)
          if (smokeColors) {
            const age = i / smokePositions.current.length;
          const opacity = Math.max(0, (0.5 - age * 0.8));
            const idx = i * 4;
            smokeColors.array[idx + 3] = opacity;
          }
        }
        smokePos.needsUpdate = true;
        if (smokeSizes) smokeSizes.needsUpdate = true;
        if (smokeColors) smokeColors.needsUpdate = true;
      }
      
      // Rotate asteroid (tumbling motion)
      asteroidRef.current.rotation.x += delta * 1.8;
      asteroidRef.current.rotation.y += delta * 1.3;
      asteroidRef.current.rotation.z += delta * 0.9;
      
      // Reset when it exits view bounds (offscreen), then respawn at a new random angle
      const boundsX = 9.0;
      const boundsY = 6.0;
      if (Math.abs(positionRef.current.x) > boundsX || Math.abs(positionRef.current.y) > boundsY) {
        // Spawn at a random angle around Earth (360°), fixed z behind Earth
        const spawnRadius = 9.0;
        const angle = Math.random() * Math.PI * 2;
        const sx = Math.cos(angle) * spawnRadius;
        const sy = Math.sin(angle) * spawnRadius;
        positionRef.current.set(sx, sy, -2.0);
        // Velocity aimed toward center with slight tangential bias for variety
        const toCenter = new THREE.Vector3(-sx, -sy, 0).normalize();
        const tangent = new THREE.Vector3(-Math.sin(angle), Math.cos(angle), 0).normalize();
        const mix = 0.8; // mostly toward center
        const bias = (Math.random() - 0.5) * 0.4; // small tangential component
        const vx = toCenter.x * mix + tangent.x * bias;
        const vy = toCenter.y * mix + tangent.y * bias;
        velocityRef.current.set(vx, vy, 0).normalize();
        tailPositions.current = [];
        firePositions.current = [];
        smokePositions.current = [];
        fireVelocities.current = [];
        smokeVelocities.current = [];
      }
    }
  });

  // Always render asteroid, use procedural texture if real texture hasn't loaded
  const textureToUse = asteroidTexture || proceduralAsteroidTexture;

  // Set initial position when component mounts
  useEffect(() => {
    // Randomize initial start each mount (360° around Earth), fixed z behind Earth
    const spawnRadius = 9.0;
    const angle = Math.random() * Math.PI * 2;
    const sx = Math.cos(angle) * spawnRadius;
    const sy = Math.sin(angle) * spawnRadius;
    positionRef.current.set(sx, sy, -2.0);
    // Velocity toward center with slight tangential component
    const toCenter = new THREE.Vector3(-sx, -sy, 0).normalize();
    const tangent = new THREE.Vector3(-Math.sin(angle), Math.cos(angle), 0).normalize();
    const mix = 0.8;
    const bias = (Math.random() - 0.5) * 0.4;
    const vx = toCenter.x * mix + tangent.x * bias;
    const vy = toCenter.y * mix + tangent.y * bias;
    velocityRef.current.set(vx, vy, 0).normalize();
    
    if (asteroidRef.current) {
      asteroidRef.current.position.copy(positionRef.current);
    }
    if (coreRef.current) {
      coreRef.current.position.copy(positionRef.current);
    }
    if (glowRef.current) {
      glowRef.current.position.copy(positionRef.current);
    }
  }, []);

  return (
    <group>
      {/* Main asteroid body - solid realistic rock structure */}
      <mesh ref={asteroidRef} geometry={asteroidGeometry}>
        <meshStandardMaterial
          map={textureToUse}
          color="#4a4a4a"
          roughness={0.98}
          metalness={0.0}
          emissive="#1a1a1a"
          emissiveIntensity={0.1}
          flatShading={false}
        />
      </mesh>
      {/* Heated leading edge glow (from atmospheric friction) */}
      <mesh ref={glowRef} geometry={new THREE.SphereGeometry(0.14, 16, 16)}>
        <meshBasicMaterial
          color="#ff6600"
          transparent
          opacity={0.4}
          side={THREE.BackSide}
        />
      </mesh>
      {/* Intense white-hot core at leading edge */}
      <mesh ref={coreRef} geometry={new THREE.SphereGeometry(0.07, 16, 16)}>
        <meshBasicMaterial
          color="#ffffff"
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Fire particles around leading edge */}
      <points ref={fireRef} geometry={fireGeometry}>
        <pointsMaterial
          size={0.18}
          vertexColors={true}
          transparent
          opacity={1.0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </points>
      {/* Smoke particles trailing behind */}
      <points ref={smokeRef} geometry={smokeGeometry}>
        <pointsMaterial
          size={0.3}
          vertexColors={true}
          transparent
          opacity={1.0}
          blending={THREE.NormalBlending}
          depthWrite={false}
          sizeAttenuation={true}
        />
      </points>
      {/* Smoke-like meteor trail */}
      <points ref={tailRef} geometry={tailGeometry}>
        <pointsMaterial
          size={0.12}
          vertexColors={true}
          transparent
          opacity={0.25}
          blending={THREE.NormalBlending}
          depthWrite={false}
          sizeAttenuation={true}
          map={tailSprite}
          alphaTest={0.01}
        />
      </points>
    </group>
  );
}

// Component for multiple asteroids
function Asteroids() {
  const asteroidCount = 15;
  
  const asteroids = useMemo(() => {
    return Array.from({ length: asteroidCount }, (_, i) => {
      // Random position in a sphere around origin
      const radius = 6 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      return {
        position: [x, y, z] as [number, number, number],
        rotationSpeed: 0.5 + Math.random() * 1.5,
        moveSpeed: [
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2
        ] as [number, number, number],
        size: 0.05 + Math.random() * 0.1
      };
    });
  }, []);

  return (
    <group>
      {asteroids.map((asteroid, index) => (
        <Asteroid
          key={index}
          position={asteroid.position}
          rotationSpeed={asteroid.rotationSpeed}
          moveSpeed={asteroid.moveSpeed}
          size={asteroid.size}
        />
      ))}
    </group>
  );
}

// Create realistic moon texture (fallback)
function createMoonTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  
  // Base gray color
  ctx.fillStyle = '#8a8a8a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  
  // Add noise for surface texture
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  
  for (let i = 0; i < data.length; i += 4) {
    const noise = Math.random() * 30 - 15;
    const gray = Math.max(100, Math.min(200, 138 + noise));
    data[i] = gray;     // R
    data[i + 1] = gray; // G
    data[i + 2] = gray; // B
  }
  
  ctx.putImageData(imageData, 0, 0);
  
  // Add craters and surface details
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height;
    const radius = 8 + Math.random() * 40;
    const gray = 80 + Math.random() * 120;
    
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgb(${gray}, ${gray}, ${gray})`);
    gradient.addColorStop(0.5, `rgb(${gray - 15}, ${gray - 15}, ${gray - 15})`);
    gradient.addColorStop(0.7, `rgb(${gray - 25}, ${gray - 25}, ${gray - 25})`);
    gradient.addColorStop(1, `rgb(${gray - 35}, ${gray - 35}, ${gray - 35})`);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }
  
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// Component for the Moon
function Moon() {
  const moonRef = useRef<THREE.Mesh>(null);
  const [moonTexture, setMoonTexture] = useState<THREE.Texture | null>(null);
  const orbitRef = useRef<THREE.Group>(null);

  // Create procedural moon texture immediately (always available)
  const proceduralMoonTexture = useMemo(() => createMoonTexture(), []);

  // Load realistic moon texture
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    
    // Try to load real moon texture
    const moonTextureUrls = [
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/moon_1024.jpg',
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/moon_1024.jpg',
      'https://threejs.org/examples/textures/planets/moon_1024.jpg'
    ];
    
    const tryLoadMoonTexture = (index: number) => {
      if (index >= moonTextureUrls.length) {
        // Fallback to procedural moon texture (already created)
        setMoonTexture(proceduralMoonTexture);
        return;
      }
      
      loader.load(
        moonTextureUrls[index],
        (loadedTexture) => {
          loadedTexture.colorSpace = THREE.SRGBColorSpace;
          loadedTexture.needsUpdate = true;
          setMoonTexture(loadedTexture);
        },
        undefined,
        () => {
          tryLoadMoonTexture(index + 1);
        }
      );
    };
    
    tryLoadMoonTexture(0);
  }, [proceduralMoonTexture]);

  // Rotate moon on its axis and orbit around Earth
  useFrame((state, delta) => {
    if (moonRef.current) {
      // Rotate moon on its own axis
      moonRef.current.rotation.y += delta * 0.1;
    }
    if (orbitRef.current) {
      // Orbit around Earth (slow rotation)
      orbitRef.current.rotation.y += delta * 0.05;
    }
  });

  // Always render moon, use procedural texture if real texture hasn't loaded
  const textureToUse = moonTexture || proceduralMoonTexture;

  return (
    <group ref={orbitRef}>
      <group position={[3.5, 0.6, 1.2]}>
        <Sphere ref={moonRef} args={[0.4, 32, 32]}>
          <meshStandardMaterial
            map={textureToUse}
            roughness={0.9}
            metalness={0.1}
            color="#c0c0c0"
            emissive="#bbbbbb"
            emissiveIntensity={0.5}
          />
        </Sphere>
        {/* subtle light to make moon pop even under bright scene lighting */}
        <pointLight position={[0.2, 0.2, 0.2]} intensity={0.6} color="#ffffff" />
      </group>
    </group>
  );
}

// Bright cloud layer component
function BrightCloudLayer() {
  const [cloudTexture, setCloudTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    // Try to load real cloud texture first
    const loader = new THREE.TextureLoader();
    
    const cloudTextureUrls = [
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_clouds_1024.png',
      'https://threejs.org/examples/textures/planets/earth_clouds_1024.png'
    ];
    
    const tryLoadCloudTexture = (index: number) => {
      if (index >= cloudTextureUrls.length) {
        // Fallback to bright procedural clouds
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d')!;
        
        // Transparent background
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Create bright white cloud patterns
        for (let i = 0; i < 200; i++) {
          const x = Math.random() * canvas.width;
          const y = Math.random() * canvas.height;
          const size = 40 + Math.random() * 100;
          const opacity = 0.6 + Math.random() * 0.4; // Brighter clouds
          
          // Create cloud cluster with multiple overlapping circles
          const numCircles = 4 + Math.floor(Math.random() * 6);
          for (let j = 0; j < numCircles; j++) {
            const offsetX = (Math.random() - 0.5) * size;
            const offsetY = (Math.random() - 0.5) * size * 0.5;
            const circleSize = size * (0.5 + Math.random() * 0.5);
            
            const gradient = ctx.createRadialGradient(
              x + offsetX, y + offsetY, 0,
              x + offsetX, y + offsetY, circleSize
            );
            gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
            gradient.addColorStop(0.5, `rgba(255, 255, 255, ${opacity * 0.7})`);
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x + offsetX, y + offsetY, circleSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        
        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        setCloudTexture(tex);
        return;
      }
      
      loader.load(
        cloudTextureUrls[index],
        (loadedTexture) => {
          loadedTexture.needsUpdate = true;
          setCloudTexture(loadedTexture);
        },
        undefined,
        () => {
          tryLoadCloudTexture(index + 1);
        }
      );
    };
    
    tryLoadCloudTexture(0);
  }, []);

  if (!cloudTexture) {
    return null;
  }

  return (
    <Sphere args={[2.01, 128, 128]}>
      <meshStandardMaterial
        map={cloudTexture}
        transparent
        opacity={0.7}
        depthWrite={false}
        roughness={1}
        emissive="#ffffff"
        emissiveIntensity={0.3}
      />
    </Sphere>
  );
}

// Component for the rotating Earth sphere
function Earth() {
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const isZoomedRef = useRef(false);
  const targetRotationRef = useRef<{ x: number; y: number } | null>(null);
  const indiaOrientation = useMemo(
    () => ({
      x: THREE.MathUtils.degToRad(-12), // slight downward tilt to match reference framing
      y: THREE.MathUtils.degToRad(102) // yaw so that India faces the camera
    }),
    []
  );

  // Load real Earth texture
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    
    // Try multiple high-quality Earth texture sources
    const textureUrls = [
      'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@dev/examples/textures/planets/earth_atmos_2048.jpg',
      'https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg',
      'https://cdn.glitch.global/341720a6-447b-4619-8a70-dfd32323d66f/earth_atmos_2048.jpg'
    ];
    
    const tryLoadTexture = (index: number) => {
      if (index >= textureUrls.length) {
        // If all URLs fail, create procedural texture
        console.log('Using procedural Earth texture');
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 1024;
        const ctx = canvas.getContext('2d')!;
        
        // Ocean gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#0c2d48');
        gradient.addColorStop(0.5, '#145da0');
        gradient.addColorStop(1, '#0c2d48');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Simplified continents
        ctx.fillStyle = '#2e7d32';
        // Americas
        ctx.fillRect(250, 200, 200, 500);
        // Europe/Africa
        ctx.fillRect(900, 150, 200, 600);
        // Asia
        ctx.fillRect(1200, 180, 400, 400);
        
        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        setTexture(tex);
        return;
      }
      
      loader.load(
        textureUrls[index],
        (loadedTexture) => {
          loadedTexture.colorSpace = THREE.SRGBColorSpace;
          loadedTexture.needsUpdate = true;
          setTexture(loadedTexture);
          console.log('Loaded Earth texture from:', textureUrls[index]);
        },
        undefined,
        () => {
          console.log('Failed to load from:', textureUrls[index]);
          tryLoadTexture(index + 1);
        }
      );
    };
    
    tryLoadTexture(0);
  }, []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const target = targetRotationRef.current;
    if (target) {
      const lerpFactor = Math.min(1, delta * 1.8);
      group.rotation.y = lerpAngle(group.rotation.y, target.y, lerpFactor);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, target.x, lerpFactor);

      const yawDiff = Math.abs(
        THREE.MathUtils.euclideanModulo(group.rotation.y - target.y + Math.PI, Math.PI * 2) - Math.PI
      );
      const closeEnough = yawDiff < 0.002 && Math.abs(group.rotation.x - target.x) < 0.002;
      if (closeEnough) {
        targetRotationRef.current = null;
      }
    } else {
      const spinSpeed = isZoomedRef.current ? 0 : 0.3; // Increased from 0.1 to 0.3 for faster rotation
      group.rotation.y += delta * spinSpeed;
    }

    if (!isZoomedRef.current && !targetRotationRef.current) {
      const tiltLerp = Math.min(1, delta * 1.5);
      group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, 0, tiltLerp);
    }
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleZoomIn = () => {
      isZoomedRef.current = true;
      targetRotationRef.current = { ...indiaOrientation };
    };

    const handleZoomOut = () => {
      isZoomedRef.current = false;
      const currentGroup = groupRef.current;
      targetRotationRef.current = currentGroup
        ? { x: 0, y: currentGroup.rotation.y }
        : { x: 0, y: 0 };
    };

    window.addEventListener('earth:zoom', handleZoomIn);
    window.addEventListener('earth:zoomOut', handleZoomOut);
    return () => {
      window.removeEventListener('earth:zoom', handleZoomIn);
      window.removeEventListener('earth:zoomOut', handleZoomOut);
    };
  }, [indiaOrientation]);

  if (!texture) {
    return null; // Wait for texture to load
  }

  return (
    <group ref={groupRef}>
      <Sphere args={[2, 128, 128]}>
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.1}
          emissive="#0a2d4a"
          emissiveIntensity={0.35}
          color="#a8d0e6"
        />
      </Sphere>
      {/* Ocean color enhancement layer for deeper blue */}
      <Sphere args={[2.005, 128, 128]}>
        <meshBasicMaterial
          color="#0d4a6b"
          transparent
          opacity={0.25}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </Sphere>
      {/* Bright clouds layer */}
      <BrightCloudLayer />
    </group>
  );
}

// Handles camera zoom in response to window events fired by IndiaMap visibility
function EarthZoomController() {
  const { camera } = useThree();
  const animRef = useRef<{
    start: number;
    duration: number;
    from: THREE.Vector3;
    to: THREE.Vector3;
    active: boolean;
  } | null>(null);
  const zoomedRef = useRef(false);
  // Much closer zoom - really dramatic!
  const indiaViewPosition = useMemo(() => new THREE.Vector3(-0.5, 0.2, 1.2), []);
  const defaultPosition = useMemo(() => new THREE.Vector3(0, 0, 5), []);

  const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const beginAnimation = (to: THREE.Vector3, duration: number) => {
    animRef.current = {
      start: performance.now(),
      duration,
      from: camera.position.clone(),
      to: to.clone(),
      active: true
    };
  };

  useEffect(() => {
    const onZoomIn = () => {
      console.log('🔍 ZOOM IN EVENT RECEIVED - Starting animation to India view');
      zoomedRef.current = true;
      beginAnimation(indiaViewPosition, 1800);
    };
    const onZoomOut = () => {
      console.log('🔍 ZOOM OUT EVENT RECEIVED - Returning to default view');
      zoomedRef.current = false;
      beginAnimation(defaultPosition, 1500);
    };
    window.addEventListener('earth:zoom', onZoomIn);
    window.addEventListener('earth:zoomOut', onZoomOut);
    return () => {
      window.removeEventListener('earth:zoom', onZoomIn);
      window.removeEventListener('earth:zoomOut', onZoomOut);
    };
  }, [camera, defaultPosition, indiaViewPosition]);

  useFrame(() => {
    if (animRef.current && animRef.current.active) {
      const { start, duration, from, to } = animRef.current;
      const t = Math.min(1, (performance.now() - start) / duration);
      const k = easeInOutCubic(t);
      camera.position.lerpVectors(from, to, k);
      if (t >= 1) {
        console.log('✅ Animation complete! Final position:', to);
        camera.position.copy(to);
        animRef.current.active = false;
        animRef.current = null;
        
        // Dispatch completion event so other components know zoom is done
        if (zoomedRef.current) {
          console.log('📢 Dispatching earth:zoomComplete event');
          window.dispatchEvent(new Event('earth:zoomComplete'));
        }
      }
    }

    if (!animRef.current) {
      const target = zoomedRef.current ? indiaViewPosition : defaultPosition;
      const distance = camera.position.distanceTo(target);
      if (distance > 0.01) {
        camera.position.lerp(target, 0.08);
      } else if (distance > 0.001) {
        camera.position.copy(target);
      }
    }

    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  });

  return null;
}

export default function InteractiveGlobe() {
  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        className="w-full h-full"
        gl={{ alpha: false }}
        onCreated={({ scene }) => {
          scene.background = new THREE.Color('#000000');
        }}
      >
        {/* Starfield background */}
        <Starfield />
        
        {/* Very high ambient light for full daytime illumination */}
        <ambientLight intensity={1.2} />
        
        {/* Main directional light simulating sunlight */}
        <directionalLight 
          position={[5, 3, 5]} 
          intensity={2.5} 
          color="#ffffff"
        />
        
        {/* Secondary sun light for complete illumination */}
        <directionalLight 
          position={[-5, 3, -5]} 
          intensity={2.0} 
          color="#ffffff"
        />
        
        {/* Fill lights from all sides for uniform daytime look */}
        <pointLight 
          position={[-10, 0, 0]} 
          intensity={1.5} 
          color="#ffffff"
        />
        
        <pointLight 
          position={[10, 0, 0]} 
          intensity={1.5} 
          color="#ffffff"
        />
        
        <pointLight 
          position={[0, 10, 0]} 
          intensity={1.2} 
          color="#ffffff"
        />
        
        <pointLight 
          position={[0, -10, 0]} 
          intensity={1.2} 
          color="#ffffff"
        />
        
        <Earth />
        <Moon />
        <FallingAsteroid />
        <EarthZoomController />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
        />
      </Canvas>
    </div>
  );
}

