import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Activity, 
  CheckCircle2, 
  Sliders
} from 'lucide-react';

export const Hero3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [activeTheme, setActiveTheme] = useState<'violet' | 'cyan'>('violet');

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // SCENE SETUP
    const scene = new THREE.Scene();

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    container.appendChild(renderer.domElement);

    // LIGHTS
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 4, 15);
    violetLight.position.set(-3, 3, 3);
    scene.add(violetLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 4, 15);
    cyanLight.position.set(3, -2, 3);
    scene.add(cyanLight);

    // PROCEDURAL 3D LAPTOP GROUP
    const laptopGroup = new THREE.Group();
    scene.add(laptopGroup);

    // Laptop Base
    const baseGeo = new THREE.BoxGeometry(3.4, 0.12, 2.3);
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x181e2e,
      roughness: 0.35,
      metalness: 0.85
    });
    const baseMesh = new THREE.Mesh(baseGeo, metalMat);
    baseMesh.position.set(0, -0.7, 0.3);
    laptopGroup.add(baseMesh);

    // Trackpad
    const trackpadGeo = new THREE.PlaneGeometry(1.1, 0.75);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x222a3d,
      roughness: 0.5,
      metalness: 0.5
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, -0.63, 0.9);
    laptopGroup.add(trackpad);

    // Laptop Screen Lid Group
    const screenGroup = new THREE.Group();
    screenGroup.position.set(0, -0.64, -0.8);
    screenGroup.rotation.x = 0.22; // angled display
    laptopGroup.add(screenGroup);

    // Lid Casing
    const lidGeo = new THREE.BoxGeometry(3.4, 2.2, 0.08);
    const lidMesh = new THREE.Mesh(lidGeo, metalMat);
    lidMesh.position.set(0, 1.1, 0);
    screenGroup.add(lidMesh);

    // High-Resolution Procedural SaaS Canvas Texture for Display
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    const updateDisplayTexture = () => {
      if (!ctx) return;

      const drawBox = (x: number, y: number, w: number, h: number, r: number = 12) => {
        if (typeof ctx.roundRect === 'function') {
          ctx.beginPath();
          ctx.roundRect(x, y, w, h, r);
          ctx.fill();
        } else {
          ctx.fillRect(x, y, w, h);
        }
      };

      // Background
      ctx.fillStyle = '#080A12';
      ctx.fillRect(0, 0, 1024, 680);

      // Header bar
      ctx.fillStyle = '#101424';
      ctx.fillRect(0, 0, 1024, 60);

      // Window controls
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(36, 30, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(62, 30, 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.arc(88, 30, 8, 0, Math.PI * 2);
      ctx.fill();

      // Title
      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('DEMANDBASE // UNISCHOLAR ARCHITECTURE DASHBOARD', 130, 37);

      // Metric Card 1: Core Web Vitals
      ctx.fillStyle = '#12172B';
      drawBox(40, 90, 290, 150, 16);
      ctx.fillStyle = '#8B5CF6';
      ctx.font = '16px monospace';
      ctx.fillText('CORE WEB VITALS', 60, 130);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText('99 / 100', 60, 185);
      ctx.fillStyle = '#10B981';
      ctx.font = '14px sans-serif';
      ctx.fillText('▲ INP < 38ms (Sub-frame reactive)', 60, 215);

      // Metric Card 2: Match Engine
      ctx.fillStyle = '#12172B';
      drawBox(365, 90, 290, 150, 16);
      ctx.fillStyle = '#06B6D4';
      ctx.font = '16px monospace';
      ctx.fillText('ELIGIBILITY PIPELINE', 385, 130);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText('94% MATCH', 385, 185);
      ctx.fillStyle = '#38BDF8';
      ctx.font = '14px sans-serif';
      ctx.fillText('★ 70% Manual Search Cut', 385, 215);

      // Metric Card 3: Stack Coverage
      ctx.fillStyle = '#12172B';
      drawBox(690, 90, 290, 150, 16);
      ctx.fillStyle = '#A78BFA';
      ctx.font = '16px monospace';
      ctx.fillText('TYPE-SAFE DOMAIN', 710, 130);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText('STRICT TS', 710, 185);
      ctx.fillStyle = '#10B981';
      ctx.font = '14px sans-serif';
      ctx.fillText('✓ 100% Component Contract', 710, 215);

      // Bottom Data Grid Visual
      ctx.fillStyle = '#101424';
      drawBox(40, 270, 940, 360, 16);

      // Data Grid Header
      ctx.fillStyle = '#8B5CF6';
      ctx.font = 'bold 18px monospace';
      ctx.fillText('REAL-TIME PIPELINE TELEMETRY // REST CLIENT & STATE', 70, 315);

      // Grid Rows
      const rows = [
        { label: 'UniScholar Rule Evaluation Worker', status: 'ACTIVE', time: '14ms', tier: 'P1' },
        { label: 'Axios JWT Interceptor & Transport Layer', status: 'VERIFIED', time: '26ms', tier: 'P0' },
        { label: 'Mongoose MongoDB Query Pipeline', status: 'INDEXED', time: '41ms', tier: 'P1' },
        { label: 'Demandbase UI System Token Synchronizer', status: 'HEALTHY', time: '12ms', tier: 'P0' },
      ];

      rows.forEach((r, idx) => {
        const y = 370 + idx * 60;
        ctx.fillStyle = idx % 2 === 0 ? '#141A2D' : '#111726';
        drawBox(60, y - 25, 900, 48, 8);

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '16px sans-serif';
        ctx.fillText(r.label, 80, y + 6);

        ctx.fillStyle = '#10B981';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(r.status, 600, y + 6);

        ctx.fillStyle = '#94A3B8';
        ctx.font = '14px monospace';
        ctx.fillText(r.time, 760, y + 6);

        ctx.fillStyle = '#C4B5FD';
        ctx.font = 'bold 14px monospace';
        ctx.fillText(r.tier, 890, y + 6);
      });
    };

    updateDisplayTexture();

    const screenTexture = new THREE.CanvasTexture(canvas);
    screenTexture.generateMipmaps = true;

    const screenMat = new THREE.MeshBasicMaterial({
      map: screenTexture,
      toneMapped: false
    });
    const screenGeo = new THREE.PlaneGeometry(3.18, 2.0);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 1.1, 0.045);
    screenGroup.add(screenMesh);

    // 3D FLOATING HOLOGRAPHIC RINGS (React Atom Metaphor)
    const ringGeo = new THREE.TorusGeometry(2.4, 0.02, 16, 100);
    const ringMatViolet = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.4
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMatViolet);
    ring1.rotation.x = Math.PI / 3;
    scene.add(ring1);

    const ringMatCyan = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.35
    });
    const ring2 = new THREE.Mesh(ringGeo, ringMatCyan);
    ring2.rotation.y = Math.PI / 2.5;
    scene.add(ring2);

    // FLOATING 3D PARTICLES
    const particlesCount = isMobile ? 40 : 90;
    const particlePositions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = (Math.random() - 0.5) * 6;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xa78bfa,
      size: 0.06,
      transparent: true,
      opacity: 0.6
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    scene.add(particleSystem);

    // MOUSE PARALLAX TARGETS
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      targetRotationY = x * 0.35;
      targetRotationX = -y * 0.2;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // RESIZE LISTENER
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // ANIMATION LOOP
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Gentle floating animation
      laptopGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.08;

      // Mouse damping
      laptopGroup.rotation.y += (targetRotationY - laptopGroup.rotation.y) * 0.06;
      laptopGroup.rotation.x += (targetRotationX - laptopGroup.rotation.x) * 0.06;

      // Rotate holographic rings
      ring1.rotation.z = elapsedTime * 0.2;
      ring2.rotation.x = elapsedTime * 0.25;

      // Float particles slowly
      particleSystem.rotation.y = elapsedTime * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      // Dispose Three.js objects
      baseGeo.dispose();
      metalMat.dispose();
      trackpadGeo.dispose();
      trackpadMat.dispose();
      lidGeo.dispose();
      screenGeo.dispose();
      screenMat.dispose();
      screenTexture.dispose();
      ringGeo.dispose();
      ringMatViolet.dispose();
      ringMatCyan.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isMobile]);

  return (
    <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] flex items-center justify-center select-none">
      {/* 3D WebGL Canvas Viewport */}
      <div 
        ref={containerRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating 3D Perspective Glass Card 1: TypeScript Contract (Top Left) */}
      <motion.div
        animate={{
          y: mousePos.y * -15,
          x: mousePos.x * 12,
        }}
        transition={{ type: 'spring', damping: 20 }}
        className="absolute top-4 -left-2 sm:left-4 z-20 hidden sm:block p-3.5 rounded-2xl bg-[#101424]/90 border border-violet-500/30 shadow-2xl backdrop-blur-xl max-w-[240px]"
      >
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/5">
          <div className="flex items-center gap-1.5 text-xs font-mono text-violet-300">
            <Terminal className="w-3.5 h-3.5 text-violet-400" />
            <span>ProductContract.ts</span>
          </div>
          <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-violet-500/20 text-violet-300 border border-violet-500/30">
            TS Strict
          </span>
        </div>
        <p className="text-[11px] font-mono text-slate-300 leading-tight">
          <span className="text-violet-400">interface</span> <span className="text-amber-300">UXExperience</span> {'{'}<br />
          &nbsp;&nbsp;<span className="text-slate-400">architecture</span>: <span className="text-cyan-400">'MERN'</span>;<br />
          &nbsp;&nbsp;<span className="text-slate-400">interaction</span>: <span className="text-emerald-400">'60fps'</span>;<br />
          {'}'}
        </p>
      </motion.div>

      {/* Floating 3D Perspective Glass Card 2: Interactive Design Token Switcher (Bottom Right) */}
      <motion.div
        animate={{
          y: mousePos.y * 18,
          x: mousePos.x * -14,
        }}
        transition={{ type: 'spring', damping: 20 }}
        className="absolute bottom-6 -right-2 sm:right-4 z-20 p-4 rounded-2xl bg-[#101424]/95 border border-cyan-500/30 shadow-2xl backdrop-blur-xl max-w-[270px] space-y-2.5"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-white">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>Design System Token</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTheme('violet')}
              className={`w-3.5 h-3.5 rounded-full bg-violet-500 transition-transform ${activeTheme === 'violet' ? 'ring-2 ring-white scale-110' : 'opacity-60'}`}
              aria-label="Violet Accent"
            />
            <button
              onClick={() => setActiveTheme('cyan')}
              className={`w-3.5 h-3.5 rounded-full bg-cyan-400 transition-transform ${activeTheme === 'cyan' ? 'ring-2 ring-white scale-110' : 'opacity-60'}`}
              aria-label="Cyan Accent"
            />
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#080A12] border border-white/5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400 font-mono">Target Role:</span>
            <span className="text-violet-300 font-semibold">Demandbase UI</span>
          </div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-400 font-mono">Micro-Latency:</span>
            <span className="text-emerald-400 font-mono font-bold">&lt; 38ms</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 font-mono">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>WebGL 3D Active</span>
          </span>
          <span className="text-cyan-400">Move cursor 3D tilt</span>
        </div>
      </motion.div>

      {/* Floating 3D Badge 3: Telemetry (Top Right) */}
      <motion.div
        animate={{
          y: mousePos.y * -10,
          x: mousePos.x * -10,
        }}
        transition={{ type: 'spring', damping: 20 }}
        className="absolute top-8 right-2 sm:right-8 z-20 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101424]/90 border border-white/10 shadow-lg text-[11px] font-mono text-slate-200"
      >
        <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
        <span>Demandbase SaaS Pipeline</span>
      </motion.div>
    </div>
  );
};
