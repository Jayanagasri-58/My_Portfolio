"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import { Atom } from "lucide-react";

function PythonLogoIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path
        d="M11.9 2C8.7 2 8.9 3.4 8.9 3.4v1.5h3.1v.5H7.6S5.5 5.1 5.5 8.4c0 3.3 1.8 3.2 1.8 3.2h1.1v-1.6s-.1-1.8 1.8-1.8h3.1s1.7 0 1.7-1.7V3.7S15.3 2 11.9 2Zm-1.7 1a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2Z"
        fill="#38BDF8"
      />
      <path
        d="M12.1 22c3.2 0 3-1.4 3-1.4v-1.5H12v-.5h4.4s2.1.3 2.1-3c0-3.3-1.8-3.2-1.8-3.2h-1.1V14s.1 1.8-1.8 1.8h-3.1S9 15.8 9 17.5v2.8S8.7 22 12.1 22Zm1.7-1a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2Z"
        fill="#FACC15"
      />
    </svg>
  );
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.22, "rgba(165, 243, 252, 0.85)");
  grad.addColorStop(0.5, "rgba(139, 92, 246, 0.32)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createAiLabelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.clearRect(0, 0, 512, 256);

  // Subtle ambient halo behind "AI"
  const halo = ctx.createRadialGradient(256, 128, 12, 256, 128, 150);
  halo.addColorStop(0, "rgba(139, 92, 246, 0.55)");
  halo.addColorStop(0.5, "rgba(34, 211, 238, 0.2)");
  halo.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, 512, 256);

  ctx.font = '800 154px "Plus Jakarta Sans", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Multi-pass neon bloom
  ctx.shadowColor = "rgba(34, 211, 238, 0.95)";
  ctx.shadowBlur = 32;

  const textGrad = ctx.createLinearGradient(160, 60, 352, 196);
  textGrad.addColorStop(0, "#ffffff");
  textGrad.addColorStop(0.45, "#a5f3fc");
  textGrad.addColorStop(0.78, "#d8b4fe");
  textGrad.addColorStop(1, "#f0abfc");

  ctx.fillStyle = textGrad;
  ctx.fillText("AI", 256, 132);

  ctx.shadowColor = "rgba(168, 85, 247, 0.85)";
  ctx.shadowBlur = 14;
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.strokeText("AI", 256, 132);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createPlatformGlowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(103, 232, 249, 0.65)");
  grad.addColorStop(0.28, "rgba(59, 130, 246, 0.35)");
  grad.addColorStop(0.6, "rgba(139, 92, 246, 0.16)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function HeroAiGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.setAttribute("role", "img");
    canvas.setAttribute(
      "aria-label",
      "Continuously rotating 3D glowing AI globe with interconnected neural nodes, orbital rings, and circular holographic platform"
    );
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.28, 5.75);
    camera.lookAt(0, -0.22, 0);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(260, rect.height);
      renderer!.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const glowTexture = createGlowSpriteTexture();
    const aiLabelTexture = createAiLabelTexture();
    const platformTexture = createPlatformGlowTexture();

    // Main rotating globe group (Y-axis continuous 360° rotation)
    const globeGroup = new THREE.Group();
    globeGroup.position.set(0, 0.12, 0);
    globeGroup.rotation.x = 0.14;
    scene.add(globeGroup);

    const sphereRadius = 1.08;

    // 1. Fresnel 3D glass sphere core with deep navy-purple lighting & cyan/purple rim
    const sphereCoreGeo = new THREE.SphereGeometry(sphereRadius, 48, 48);
    const sphereCoreMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uInnerColor: { value: new THREE.Color("#130e36") },
        uMidColor: { value: new THREE.Color("#4c1d95") },
        uRimBlue: { value: new THREE.Color("#3b82f6") },
        uRimCyan: { value: new THREE.Color("#22d3ee") },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vLocalPos = position;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewPos = -mvPosition.xyz;
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uInnerColor;
        uniform vec3 uMidColor;
        uniform vec3 uRimBlue;
        uniform vec3 uRimCyan;
        varying vec3 vNormal;
        varying vec3 vViewPos;
        varying vec3 vLocalPos;
        void main() {
          vec3 normal = normalize(vNormal);
          vec3 viewDir = normalize(vViewPos);
          float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.35);
          // Subtle top-left 3D specular highlight
          vec3 lightDir = normalize(vec3(-0.6, 0.7, 0.8));
          float spec = pow(max(dot(normal, lightDir), 0.0), 8.0) * 0.45;
          vec3 base = mix(uInnerColor, uMidColor, clamp(vLocalPos.y * 0.4 + 0.5, 0.0, 1.0));
          vec3 rim = mix(uRimBlue, uRimCyan, clamp(vLocalPos.x * 0.4 + 0.5, 0.0, 1.0));
          vec3 color = mix(base, rim, fresnel) + vec3(0.45, 0.88, 1.0) * spec;
          float alpha = 0.42 + fresnel * 0.52 + spec * 0.25;
          gl_FragColor = vec4(color, clamp(alpha, 0.0, 0.94));
        }
      `,
    });
    const sphereCoreMesh = new THREE.Mesh(sphereCoreGeo, sphereCoreMat);
    globeGroup.add(sphereCoreMesh);

    // 2. Geodesic icosahedron wireframe mesh
    const icoGeo = new THREE.IcosahedronGeometry(sphereRadius * 1.015, 2);
    const wireframeGeo = new THREE.WireframeGeometry(icoGeo);
    const wireframeMat = new THREE.LineBasicMaterial({
      color: new THREE.Color("#60a5fa"),
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
    });
    const wireframeMesh = new THREE.LineSegments(wireframeGeo, wireframeMat);
    globeGroup.add(wireframeMesh);

    // 3. Outer subtle glowing purple/cyan meridian & parallel rings on the sphere
    const gridLinesGroup = new THREE.Group();
    const meridians = 8;
    for (let m = 0; m < meridians; m++) {
      const pts: THREE.Vector3[] = [];
      const angle = (m / meridians) * Math.PI * 2;
      for (let s = 0; s <= 48; s++) {
        const phi = (s / 48) * Math.PI - Math.PI / 2;
        pts.push(
          new THREE.Vector3(
            Math.cos(phi) * Math.cos(angle) * sphereRadius * 1.02,
            Math.sin(phi) * sphereRadius * 1.02,
            Math.cos(phi) * Math.sin(angle) * sphereRadius * 1.02
          )
        );
      }
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const lineMat = new THREE.LineBasicMaterial({
        color: m % 2 === 0 ? "#38bdf8" : "#a855f7",
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
      });
      gridLinesGroup.add(new THREE.Line(lineGeo, lineMat));
    }
    globeGroup.add(gridLinesGroup);

    // 4. Fibonacci 3D Neural Network Nodes + Interconnected Filaments
    const nodeCount = 72;
    const nodePositions: THREE.Vector3[] = [];
    const nodeColors: number[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const palette = [
      new THREE.Color("#22d3ee"),
      new THREE.Color("#60a5fa"),
      new THREE.Color("#c084fc"),
      new THREE.Color("#f472b6"),
    ];

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const rad = sphereRadius * 1.03;
      nodePositions.push(new THREE.Vector3(Math.cos(theta) * r * rad, y * rad, Math.sin(theta) * r * rad));
      const c = palette[i % palette.length];
      nodeColors.push(c.r, c.g, c.b);
    }

    const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodePositions);
    nodeGeo.setAttribute("color", new THREE.Float32BufferAttribute(nodeColors, 3));
    const nodeMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const neuralNodes = new THREE.Points(nodeGeo, nodeMat);
    globeGroup.add(neuralNodes);

    const edgeVertices: number[] = [];
    const edgeColors: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = nodePositions[i].distanceTo(nodePositions[j]);
        if (d < 0.64) {
          edgeVertices.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
          const ci = palette[i % palette.length];
          const cj = palette[j % palette.length];
          edgeColors.push(ci.r, ci.g, ci.b, cj.r, cj.g, cj.b);
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.Float32BufferAttribute(edgeVertices, 3));
    edgeGeo.setAttribute("color", new THREE.Float32BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
    });
    const neuralEdges = new THREE.LineSegments(edgeGeo, edgeMat);
    globeGroup.add(neuralEdges);

    // 5. Internal & Outer Floating Digital Particles
    const particleCount = 96;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const isInner = i < 44;
      const rad = isInner
        ? 0.35 + ((i * 29) % 62) / 100
        : 1.24 + ((i * 37) % 58) / 100;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      pPositions[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = rad * Math.cos(phi);
      pPositions[i * 3 + 2] = rad * Math.sin(phi) * Math.sin(theta);
      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    particlesGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));
    const particlesMat = new THREE.PointsMaterial({
      size: 0.095,
      map: glowTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const digitalParticles = new THREE.Points(particlesGeo, particlesMat);
    globeGroup.add(digitalParticles);

    // 6. Glowing "AI" Centerpiece Sprite inside the 3D sphere
    const aiSpriteMat = new THREE.SpriteMaterial({
      map: aiLabelTexture,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });
    const aiSprite = new THREE.Sprite(aiSpriteMat);
    aiSprite.position.set(0, 0.12, 0.08);
    aiSprite.scale.set(1.62, 0.81, 1);
    scene.add(aiSprite);

    // 7. Three Independent 3D Elliptical Orbit Rings
    interface RingItem {
      group: THREE.Group;
      spinSpeed: number;
      wobbleSpeed: number;
      baseTiltX: number;
      baseTiltZ: number;
    }
    const orbitRings: RingItem[] = [];
    const ringConfigs = [
      {
        radius: 1.5,
        tube: 0.017,
        color: "#e879f9",
        tiltX: 1.24,
        tiltY: 0.16,
        tiltZ: -0.34,
        spinSpeed: 0.9,
        wobbleSpeed: 0.4,
        cometColor: "#f0abfc",
      },
      {
        radius: 1.62,
        tube: 0.015,
        color: "#22d3ee",
        tiltX: 1.28,
        tiltY: -0.2,
        tiltZ: 0.36,
        spinSpeed: -1.15,
        wobbleSpeed: -0.35,
        cometColor: "#a5f3fc",
      },
      {
        radius: 1.36,
        tube: 0.012,
        color: "#818cf8",
        tiltX: 0.72,
        tiltY: 0.35,
        tiltZ: 0.48,
        spinSpeed: 0.65,
        wobbleSpeed: 0.25,
        cometColor: "#c4b5fd",
      },
    ];

    ringConfigs.forEach((cfg) => {
      const rGroup = new THREE.Group();
      rGroup.position.set(0, 0.12, 0);
      rGroup.rotation.set(cfg.tiltX, cfg.tiltY, cfg.tiltZ);

      const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 14, 128);
      const torusMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.82,
        blending: THREE.AdditiveBlending,
      });
      rGroup.add(new THREE.Mesh(torusGeo, torusMat));

      // Soft outer halo on ring
      const haloGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube * 2.8, 12, 128);
      const haloMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      rGroup.add(new THREE.Mesh(haloGeo, haloMat));

      // Orbiting bright energy comet nodes on the ring
      for (let c = 0; c < 2; c++) {
        const angle = c * Math.PI;
        const cometSprite = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color: cfg.cometColor,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          })
        );
        cometSprite.position.set(Math.cos(angle) * cfg.radius, Math.sin(angle) * cfg.radius, 0);
        cometSprite.scale.set(0.26, 0.26, 1);
        rGroup.add(cometSprite);
      }

      scene.add(rGroup);
      orbitRings.push({
        group: rGroup,
        spinSpeed: cfg.spinSpeed,
        wobbleSpeed: cfg.wobbleSpeed,
        baseTiltX: cfg.tiltX,
        baseTiltZ: cfg.tiltZ,
      });
    });

    // 8. Glowing Circular Holographic Platform Underneath + Volumetric Light Beam
    const platformGroup = new THREE.Group();
    platformGroup.position.set(0, -1.46, 0);
    scene.add(platformGroup);

    const floorGlowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({
        map: platformTexture,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    floorGlowMesh.rotation.x = -Math.PI / 2;
    platformGroup.add(floorGlowMesh);

    const platformRingDefs = [
      { radius: 1.32, tube: 0.014, color: "#a855f7", opacity: 0.72 },
      { radius: 1.06, tube: 0.017, color: "#3b82f6", opacity: 0.85 },
      { radius: 0.78, tube: 0.015, color: "#22d3ee", opacity: 0.95 },
      { radius: 0.44, tube: 0.012, color: "#a5f3fc", opacity: 0.95 },
    ];
    platformRingDefs.forEach((pr) => {
      const mesh = new THREE.Mesh(
        new THREE.TorusGeometry(pr.radius, pr.tube, 12, 96),
        new THREE.MeshBasicMaterial({
          color: pr.color,
          transparent: true,
          opacity: pr.opacity,
          blending: THREE.AdditiveBlending,
        })
      );
      mesh.rotation.x = Math.PI / 2;
      platformGroup.add(mesh);
    });

    // Rotating segmented energy ticks on the outer platform ring
    const ticksGroup = new THREE.Group();
    for (let t = 0; t < 12; t++) {
      const segGeo = new THREE.TorusGeometry(1.19, 0.011, 8, 12, Math.PI / 14);
      const segMat = new THREE.MeshBasicMaterial({
        color: "#67e8f9",
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
      });
      const seg = new THREE.Mesh(segGeo, segMat);
      seg.rotation.x = Math.PI / 2;
      seg.rotation.z = (t * Math.PI * 2) / 12;
      ticksGroup.add(seg);
    }
    platformGroup.add(ticksGroup);

    // Vertical volumetric light beam connecting platform to bottom of the sphere
    const beamGeo = new THREE.CylinderGeometry(0.24, 0.56, 0.88, 40, 1, true);
    const beamMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColorBottom: { value: new THREE.Color("#22d3ee") },
        uColorTop: { value: new THREE.Color("#8b5cf6") },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorBottom;
        uniform vec3 uColorTop;
        varying vec2 vUv;
        void main() {
          float fade = pow(1.0 - vUv.y, 1.35) * smoothstep(0.0, 0.14, vUv.y);
          vec3 col = mix(uColorBottom, uColorTop, vUv.y);
          gl_FragColor = vec4(col, fade * 0.58);
        }
      `,
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.set(0, -1.04, 0);
    scene.add(beamMesh);

    // Bright inner core beam
    const coreBeamMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.22, 0.94, 24, 1, true),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        vertexShader: `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          varying vec2 vUv;
          void main() {
            float fade = pow(1.0 - vUv.y, 1.6) * smoothstep(0.0, 0.1, vUv.y);
            gl_FragColor = vec4(0.65, 0.95, 1.0, fade * 0.65);
          }
        `,
      })
    );
    coreBeamMesh.position.set(0, -1.02, 0);
    scene.add(coreBeamMesh);

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now / 1000;

      if (!shouldReduceMotion) {
        // Continuous 360-degree vertical rotation of the AI globe
        globeGroup.rotation.y += delta * 0.5;
        digitalParticles.rotation.y -= delta * 0.18;

        // Independent multi-direction orbital ring rotation
        orbitRings.forEach((ring, idx) => {
          ring.group.rotation.z += delta * ring.spinSpeed;
          ring.group.rotation.x = ring.baseTiltX + Math.sin(elapsed * 0.7 + idx) * 0.05;
        });

        ticksGroup.rotation.y += delta * 0.45;
      }

      renderer!.render(scene, camera);
      if (!shouldReduceMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    animate(performance.now());

    return () => {
      resizeObserver.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      glowTexture.dispose();
      aiLabelTexture.dispose();
      platformTexture.dispose();
      renderer?.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <div
      className="relative mx-auto flex h-[320px] w-full max-w-[345px] items-center justify-center sm:h-[355px] sm:max-w-[375px]"
      data-globe-rotating={shouldReduceMotion ? "reduced" : "true"}
    >
      {/* Ambient electric purple + neon blue aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.34),rgba(59,130,246,0.22)_46%,transparent_75%)] blur-2xl"
      />

      {/* WebGL Three.js 3D AI Sphere mount */}
      <div ref={containerRef} className="relative z-10 h-full w-full" />

      {/* Decorative floating micro-cubes matching reference */}
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -6, 0], rotate: [12, 28, 12] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[22%] top-[7%] z-20 h-2.5 w-2.5 rounded-[3px] border border-fuchsia-400/75 bg-fuchsia-500/35 shadow-[0_0_12px_rgba(232,121,249,0.65)]"
      />
      <motion.span
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 7, 0], rotate: [-14, -30, -14] }}
        transition={{ duration: 5.1, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute right-[20%] top-[6%] z-20 h-2.5 w-2.5 rounded-[3px] border border-cyan-300/75 bg-cyan-400/35 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
      />

      {/* Floating Python, React, and </> icons around the globe */}
      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, -8, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
        className="glass-panel absolute left-0 top-[11%] z-20 flex h-11 w-11 items-center justify-center rounded-xl border-purple-400/35 shadow-[0_0_24px_rgba(168,85,247,0.32)]"
      >
        <PythonLogoIcon className="h-6 w-6" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 8, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
        className="glass-panel absolute right-0 top-[23%] z-20 flex h-11 w-11 items-center justify-center rounded-xl border-cyan-400/35 text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.28)]"
      >
        <Atom className="h-5 w-5" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={shouldReduceMotion ? undefined : { y: [0, 7, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="glass-panel absolute bottom-[22%] left-0 z-20 flex h-11 w-11 items-center justify-center rounded-xl border-blue-400/35 text-sky-300 shadow-[0_0_24px_rgba(59,130,246,0.28)]"
      >
        <span className="font-mono text-sm font-bold">&lt;/&gt;</span>
      </motion.div>
    </div>
  );
}
