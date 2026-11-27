import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, RotateCw, Sparkles, Zap, Shield, Gauge } from 'lucide-react';

interface CarShowroom3DProps {
  activeCarName?: string;
  onSelectCar?: (carId: string) => void;
}

export const CarShowroom3D: React.FC<CarShowroom3DProps> = ({
  activeCarName = 'DRIVE X - Cyber GT Concept',
  onSelectCar,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [paintColor, setPaintColor] = useState('#1677FF');
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [neonUnderglow, setNeonUnderglow] = useState(true);
  const [cameraMode, setCameraMode] = useState<'perspective' | 'front' | 'side' | 'top'>('perspective');

  const sceneRef = useRef<THREE.Scene | null>(null);
  const carGroupRef = useRef<THREE.Group | null>(null);
  const bodyMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const underglowLightRef = useRef<THREE.PointLight | null>(null);
  const headLightsGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x060913);
    scene.fog = new THREE.FogExp2(0x060913, 0.05);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(4.5, 2.2, 5.5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.2);
    scene.add(ambientLight);

    const blueSpot = new THREE.SpotLight(0x1677ff, 8);
    blueSpot.position.set(5, 6, 4);
    blueSpot.angle = Math.PI / 4;
    blueSpot.penumbra = 0.8;
    blueSpot.castShadow = true;
    scene.add(blueSpot);

    const cyanRim = new THREE.DirectionalLight(0x00d2ff, 4);
    cyanRim.position.set(-5, 4, -4);
    scene.add(cyanRim);

    const topWhite = new THREE.DirectionalLight(0xffffff, 2.5);
    topWhite.position.set(0, 8, 0);
    scene.add(topWhite);

    // Underglow Light
    const underglow = new THREE.PointLight(new THREE.Color(paintColor), 6, 4);
    underglow.position.set(0, 0.15, 0);
    scene.add(underglow);
    underglowLightRef.current = underglow;

    // Studio Floor Grid & Mirror-like ground
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x05070c,
      roughness: 0.15,
      metalness: 0.9,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Circular neon ring on the floor
    const ringGeo = new THREE.RingGeometry(3.2, 3.25, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x1677ff, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    scene.add(ring);

    const innerRingGeo = new THREE.RingGeometry(1.8, 1.83, 64);
    const innerRingMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff, side: THREE.DoubleSide });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.rotation.x = -Math.PI / 2;
    innerRing.position.y = 0.01;
    scene.add(innerRing);

    // BUILD PROCEDURAL LUXURY SUPERCAR MODEL
    const carGroup = new THREE.Group();
    carGroupRef.current = carGroup;
    scene.add(carGroup);

    // Materials
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(paintColor),
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    });
    bodyMaterialRef.current = bodyMat;

    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x111317,
      roughness: 0.4,
      metalness: 0.8,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0a101f,
      metalness: 0.1,
      roughness: 0.05,
      transmission: 0.75,
      transparent: true,
      opacity: 0.85,
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xdddddd,
      metalness: 0.95,
      roughness: 0.1,
    });

    const tireMat = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      roughness: 0.9,
      metalness: 0.1,
    });

    const neonLightMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const rearLightMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });

    // 1. Main Chassis & Lower Body
    const lowerBodyGeo = new THREE.BoxGeometry(1.8, 0.45, 4.4);
    const lowerBody = new THREE.Mesh(lowerBodyGeo, bodyMat);
    lowerBody.position.y = 0.42;
    lowerBody.castShadow = true;
    carGroup.add(lowerBody);

    // 2. Front Hood (sloped)
    const hoodGeo = new THREE.BoxGeometry(1.7, 0.22, 1.4);
    const hood = new THREE.Mesh(hoodGeo, bodyMat);
    hood.position.set(0, 0.58, 1.4);
    hood.rotation.x = 0.1;
    hood.castShadow = true;
    carGroup.add(hood);

    // Front Bumper & Splitter
    const splitterGeo = new THREE.BoxGeometry(1.9, 0.08, 0.5);
    const splitter = new THREE.Mesh(splitterGeo, carbonMat);
    splitter.position.set(0, 0.22, 2.2);
    splitter.castShadow = true;
    carGroup.add(splitter);

    // 3. Cabin & Roof (Aerodynamic Coupe)
    const cabinGeo = new THREE.BoxGeometry(1.4, 0.55, 2.1);
    const cabin = new THREE.Mesh(cabinGeo, glassMat);
    cabin.position.set(0, 0.88, -0.2);
    cabin.castShadow = true;
    carGroup.add(cabin);

    // Roof Top
    const roofGeo = new THREE.BoxGeometry(1.25, 0.06, 1.6);
    const roof = new THREE.Mesh(roofGeo, carbonMat);
    roof.position.set(0, 1.16, -0.25);
    carGroup.add(roof);

    // 4. Rear Spoiler
    const spoilerWingGeo = new THREE.BoxGeometry(1.8, 0.05, 0.35);
    const spoilerWing = new THREE.Mesh(spoilerWingGeo, carbonMat);
    spoilerWing.position.set(0, 1.05, -2.1);
    carGroup.add(spoilerWing);

    const spoilerStandL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.15), carbonMat);
    spoilerStandL.position.set(-0.6, 0.85, -2.05);
    carGroup.add(spoilerStandL);

    const spoilerStandR = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.3, 0.15), carbonMat);
    spoilerStandR.position.set(0.6, 0.85, -2.05);
    carGroup.add(spoilerStandR);

    // 5. Headlights
    const headLightsGroup = new THREE.Group();
    headLightsGroupRef.current = headLightsGroup;
    const headlightL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.07, 0.1), neonLightMat);
    headlightL.position.set(-0.65, 0.55, 2.18);
    const headlightR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.07, 0.1), neonLightMat);
    headlightR.position.set(0.65, 0.55, 2.18);
    headLightsGroup.add(headlightL, headlightR);
    carGroup.add(headLightsGroup);

    // Front Light Beams
    const frontBeamL = new THREE.SpotLight(0xa5f3fc, 5, 8, Math.PI / 6, 0.5);
    frontBeamL.position.set(-0.65, 0.55, 2.2);
    frontBeamL.target.position.set(-0.65, 0, 8);
    carGroup.add(frontBeamL);
    carGroup.add(frontBeamL.target);

    const frontBeamR = new THREE.SpotLight(0xa5f3fc, 5, 8, Math.PI / 6, 0.5);
    frontBeamR.position.set(0.65, 0.55, 2.2);
    frontBeamR.target.position.set(0.65, 0, 8);
    carGroup.add(frontBeamR);
    carGroup.add(frontBeamR.target);

    // 6. Rear Continuous LED Light Bar
    const rearBar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.06, 0.08), rearLightMat);
    rearBar.position.set(0, 0.65, -2.2);
    carGroup.add(rearBar);

    // 7. Wheels & Rims (4 wheels)
    const wheelPositions = [
      { x: -0.92, z: 1.35 },
      { x: 0.92, z: 1.35 },
      { x: -0.92, z: -1.35 },
      { x: 0.92, z: -1.35 },
    ];

    wheelPositions.forEach((pos) => {
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(pos.x, 0.38, pos.z);

      // Tire
      const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.28, 24);
      const tire = new THREE.Mesh(tireGeo, tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;
      wheelGroup.add(tire);

      // Rim
      const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.29, 12);
      const rim = new THREE.Mesh(rimGeo, chromeMat);
      rim.rotation.z = Math.PI / 2;
      wheelGroup.add(rim);

      // Blue caliper
      const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, 0.12), new THREE.MeshBasicMaterial({ color: 0x1677ff }));
      caliper.position.set(pos.x > 0 ? -0.1 : 0.1, 0.12, 0);
      wheelGroup.add(caliper);

      carGroup.add(wheelGroup);
    });

    // Mouse Interaction for smooth drag/rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging || !carGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      carGroupRef.current.rotation.y += deltaX * 0.008;
      
      // Slight tilt
      const targetX = camera.position.y + deltaY * 0.005;
      if (targetX > 0.8 && targetX < 4.5) {
        camera.position.y = targetX;
        camera.lookAt(0, 0.5, 0);
      }

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Touch support for mobile
    let touchStartX = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && carGroupRef.current) {
        const deltaX = e.touches[0].clientX - touchStartX;
        carGroupRef.current.rotation.y += deltaX * 0.008;
        touchStartX = e.touches[0].clientX;
      }
    };
    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const delta = clock.getDelta();

      if (isRotating && carGroupRef.current && !isDragging) {
        carGroupRef.current.rotation.y += 0.4 * delta;
      }

      // Gentle floating animation
      if (carGroupRef.current) {
        carGroupRef.current.position.y = Math.sin(clock.getElapsedTime() * 1.5) * 0.02;
      }

      // Slowly rotate floor ring
      ring.rotation.z += 0.1 * delta;
      innerRing.rotation.z -= 0.15 * delta;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      renderer.dispose();
    };
  }, [isRotating]);

  // Update Body Paint Color
  const handleColorChange = (hex: string) => {
    setPaintColor(hex);
    if (bodyMaterialRef.current) {
      bodyMaterialRef.current.color.set(hex);
    }
    if (underglowLightRef.current) {
      underglowLightRef.current.color.set(hex);
    }
  };

  // Toggle Underglow
  const toggleUnderglow = () => {
    setNeonUnderglow(!neonUnderglow);
    if (underglowLightRef.current) {
      underglowLightRef.current.intensity = !neonUnderglow ? 6 : 0;
    }
  };

  // Toggle Headlights
  const toggleHeadlights = () => {
    setHeadlightsOn(!headlightsOn);
    if (headLightsGroupRef.current) {
      headLightsGroupRef.current.visible = !headlightsOn;
    }
  };

  // Switch Camera Angles
  const setCamAngle = (mode: 'perspective' | 'front' | 'side' | 'top') => {
    setCameraMode(mode);
    if (!cameraRef.current) return;
    const cam = cameraRef.current;
    if (mode === 'perspective') {
      cam.position.set(4.5, 2.2, 5.5);
    } else if (mode === 'front') {
      cam.position.set(0, 1.2, 6.0);
    } else if (mode === 'side') {
      cam.position.set(6.2, 1.4, 0);
    } else if (mode === 'top') {
      cam.position.set(0, 7.5, 0.5);
    }
    cam.lookAt(0, 0.5, 0);
  };

  return (
    <div className="relative w-full h-[650px] lg:h-[750px] rounded-2xl overflow-hidden border border-blue-500/20 bg-gradient-to-b from-[#060913] via-[#081026] to-[#04060a] shadow-[0_0_50px_rgba(22,119,255,0.12)]">
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Floating Header UI */}
      <div className="absolute top-6 left-6 right-6 flex flex-wrap items-center justify-between pointer-events-none gap-4">
        <div className="glass-panel px-4 py-2 rounded-xl border border-blue-500/30 backdrop-blur-md pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping" />
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">Interaktiv 3D Shourum</span>
          </div>
          <h3 className="text-lg md:text-xl font-bold tracking-tight text-white mt-0.5">{activeCarName}</h3>
        </div>

        {/* Camera angle buttons */}
        <div className="flex items-center gap-1.5 glass-panel p-1.5 rounded-xl border border-blue-500/20 pointer-events-auto">
          {(['perspective', 'front', 'side', 'top'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setCamAngle(mode)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg uppercase tracking-wider transition-all ${
                cameraMode === mode
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(22,119,255,0.6)]'
                  : 'text-slate-400 hover:text-white hover:bg-blue-950/40'
              }`}
            >
              {mode === 'perspective' ? '3D Dinamik' : mode === 'front' ? 'Oldi' : mode === 'side' ? 'Yon' : 'Tepa'}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Control Panel (Bottom) */}
      <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 pointer-events-none">
        {/* Color Palette Switcher */}
        <div className="glass-panel p-3 rounded-2xl border border-blue-500/30 backdrop-blur-md pointer-events-auto flex items-center gap-3">
          <span className="text-xs font-mono uppercase text-slate-400">Kuzov Rangi:</span>
          <div className="flex items-center gap-2">
            {[
              { name: 'Electric Blue', hex: '#1677FF' },
              { name: 'Cyber Cyan', hex: '#00d2ff' },
              { name: 'Carbon Black', hex: '#111827' },
              { name: 'Hyper Red', hex: '#ef4444' },
              { name: 'Pure White', hex: '#f8fafc' },
              { name: 'Emerald', hex: '#10b981' },
            ].map((col) => (
              <button
                key={col.hex}
                onClick={() => handleColorChange(col.hex)}
                className={`w-7 h-7 rounded-full transition-all transform hover:scale-110 relative ${
                  paintColor === col.hex ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-105' : 'opacity-80'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
          </div>
        </div>

        {/* Feature Toggles */}
        <div className="flex flex-wrap items-center gap-2 glass-panel p-2 rounded-2xl border border-blue-500/30 backdrop-blur-md pointer-events-auto">
          <button
            onClick={() => setIsRotating(!isRotating)}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl transition-all ${
              isRotating ? 'bg-blue-600/40 border border-blue-500 text-blue-200' : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            <RotateCw className={`w-3.5 h-3.5 ${isRotating ? 'animate-spin' : ''}`} />
            {isRotating ? 'Aylanish: Faol' : 'Aylanish: To\'xtatilgan'}
          </button>

          <button
            onClick={toggleHeadlights}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl transition-all ${
              headlightsOn ? 'bg-blue-600/40 border border-blue-500 text-blue-200' : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Laser Faralar
          </button>

          <button
            onClick={toggleUnderglow}
            className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl transition-all ${
              neonUnderglow ? 'bg-blue-600/40 border border-blue-500 text-blue-200 shadow-[0_0_15px_rgba(22,119,255,0.4)]' : 'bg-slate-900/60 text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Neon Nechisi
          </button>
        </div>
      </div>

      {/* Floating Specs overlay badge */}
      <div className="absolute right-6 top-24 hidden md:flex flex-col gap-2.5 pointer-events-none">
        <div className="glass-panel p-3 rounded-xl border border-blue-500/20 backdrop-blur-md flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400">Quvvat</div>
            <div className="text-sm font-bold text-white">850 HP Hybrid</div>
          </div>
        </div>

        <div className="glass-panel p-3 rounded-xl border border-blue-500/20 backdrop-blur-md flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400">0–100 km/h</div>
            <div className="text-sm font-bold text-white">2.6 soniya</div>
          </div>
        </div>

        <div className="glass-panel p-3 rounded-xl border border-blue-500/20 backdrop-blur-md flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase font-mono text-slate-400">Aerodinamika</div>
            <div className="text-sm font-bold text-white">Cx 0.24 Active</div>
          </div>
        </div>
      </div>

      {/* Subtle Hint */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[11px] font-mono text-slate-500 pointer-events-none tracking-wider">
        * Sichqoncha yoki barmoq bilan ushlab istalgan burchakda aylantiring
      </div>
    </div>
  );
};
