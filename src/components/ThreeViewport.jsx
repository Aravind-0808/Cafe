import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * ThreeViewport Component
 * An ultra-premium, full-viewport procedural WebGL engine.
 * Renders a hyper-realistic transparent glass mug, customizable coffee liquid,
 * procedurally creased coffee beans, warm golden studio lighting, steam particle flows,
 * and high-inertia scroll/mouse parallax camera sweeps.
 */
export default function ThreeViewport({ scrollPercent }) {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  
  // Keep refs of meshes we want to animate
  const mugGroupRef = useRef(null);
  const liquidRef = useRef(null);
  const beansRef = useRef([]);
  const steamParticlesRef = useRef(null);
  
  // Track mouse coordinates for subtle parallax tilt
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  // Telemetry HUD state
  const [telemetry, setTelemetry] = useState({
    camX: '0.00',
    camY: '1.50',
    camZ: '6.50',
    rotY: '0.00',
    temp: '22.0°C',
    pressure: '0.0 Bar',
    lightIntensity: '3.0'
  });

  // State to control light intensity from HUD
  const [userLightIntensity, setUserLightIntensity] = useState(1.2);
  const dirLightRef = useRef(null);

  // Setup Mouse Move listeners
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize mouse coordinates (-0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Sync HUD slider light intensity
  useEffect(() => {
    if (dirLightRef.current) {
      dirLightRef.current.intensity = userLightIntensity * 3.5;
    }
  }, [userLightIntensity]);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- 1. INITIALIZE THREE.JS SCENE ---
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#060504', 0.08); // Matte dark background fog
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 6.5);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    
    // Clear old canvases
    containerRef.current.innerHTML = '';
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- 2. LIGHTING RIG (Cinematic Luxury Studio) ---
    // Warm Gold Ambient Light
    const ambLight = new THREE.AmbientLight('#2c1a0c', 0.8);
    scene.add(ambLight);

    // Warm Key Light (Directional studio panel)
    const dirLight = new THREE.DirectionalLight('#e5c158', 3.0);
    dirLight.position.set(5, 8, 4);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.bias = -0.001;
    scene.add(dirLight);
    dirLightRef.current = dirLight;

    // Cool Ice-Blue Rim Backlight (Creates the high-end glass edge contrast)
    const rimLight = new THREE.SpotLight('#3498db', 8, 15, Math.PI / 4, 0.5, 1);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    // Subtle copper underlight
    const bounceLight = new THREE.PointLight('#b87333', 1.5, 8);
    bounceLight.position.set(0, -3, 2);
    scene.add(bounceLight);

    // --- 3. PROCEDURAL GEOMETRY: LUXURY DOUBLE-WALLED GLASS MUG ---
    const mugGroup = new THREE.Group();
    scene.add(mugGroup);
    mugGroupRef.current = mugGroup;

    // Outer Glass Body
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.95, // Transparent glass feeling
      thickness: 0.4,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.6
    });

    const outerGlassGeom = new THREE.CylinderGeometry(1.2, 0.9, 2.2, 32, 1);
    const outerMug = new THREE.Mesh(outerGlassGeom, glassMaterial);
    outerMug.castShadow = true;
    outerMug.receiveShadow = true;
    mugGroup.add(outerMug);

    // Inner Glass Wall
    const innerGlassGeom = new THREE.CylinderGeometry(1.05, 0.8, 2.0, 32, 1);
    const innerMug = new THREE.Mesh(innerGlassGeom, glassMaterial);
    innerMug.position.y = 0.05;
    mugGroup.add(innerMug);

    // Sleek Curved Handle (Torus Geometry cut in half)
    const handleGeom = new THREE.TorusGeometry(0.6, 0.12, 16, 64, Math.PI);
    const handle = new THREE.Mesh(handleGeom, glassMaterial);
    handle.position.set(1.15, 0, 0);
    handle.rotation.z = -Math.PI / 2;
    mugGroup.add(handle);

    // Shiny metallic coaster ring at bottom
    const ringGeom = new THREE.RingGeometry(0.85, 0.95, 32);
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: '#d4af37',
      metalness: 0.9,
      roughness: 0.15
    });
    const baseRing = new THREE.Mesh(ringGeom, metalMaterial);
    baseRing.rotation.x = -Math.PI / 2;
    baseRing.position.y = -1.09;
    mugGroup.add(baseRing);

    // --- 4. PROCEDURAL LIQUID ESPRESSO ---
    const liquidMaterial = new THREE.MeshStandardMaterial({
      color: '#3d1c06',
      emissive: '#1c0b02',
      roughness: 0.1,
      metalness: 0.1
    });
    // Starts with a flat layer and scales up on scroll
    const liquidGeom = new THREE.CylinderGeometry(1.0, 0.78, 1.8, 32, 1);
    const liquid = new THREE.Mesh(liquidGeom, liquidMaterial);
    liquid.position.set(0, -0.05, 0);
    liquid.scale.set(1, 0.01, 1); // Animate scale on scroll
    mugGroup.add(liquid);
    liquidRef.current = liquid;

    // Sweet Crema foam top surface (Thin disc with warm gold-brown gradient)
    const foamMaterial = new THREE.MeshStandardMaterial({
      color: '#b58e43',
      roughness: 0.6,
      metalness: 0.0
    });
    const foamGeom = new THREE.CylinderGeometry(1.01, 1.01, 0.04, 32);
    const foamTop = new THREE.Mesh(foamGeom, foamMaterial);
    foamTop.position.y = 0.9;
    foamTop.name = "foamTop";
    liquid.add(foamTop);

    // --- 5. PROCEDURAL 3D COFFEE BEANS WITH REAL CREASE GEOMETRY ---
    const createCoffeeBeanGeometry = () => {
      const geom = new THREE.SphereGeometry(0.24, 24, 24);
      const pos = geom.attributes.position;
      
      // Morph sphere into an ellipsoidal coffee bean with a central crease
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i);
        let y = pos.getY(i);
        let z = pos.getZ(i);

        // Stretch shape to elongate bean
        y *= 1.45;
        x *= 1.05;

        // Create the crease indent in the center where x is near 0
        if (Math.abs(x) < 0.08) {
          const depthMultiplier = 1.0 - Math.abs(x) / 0.08;
          z -= 0.075 * depthMultiplier * Math.cos((y / 0.35) * Math.PI / 2);
        }
        
        pos.setX(i, x);
        pos.setY(i, y);
        pos.setZ(i, z);
      }
      geom.computeVertexNormals();
      return geom;
    };

    const beanMaterial = new THREE.MeshStandardMaterial({
      color: '#4e2810',
      roughness: 0.42,
      metalness: 0.08
    });

    const beanGeom = createCoffeeBeanGeometry();
    const beansList = [];

    // Generate 6 beans scattered around the mug in 3D
    const beanConfigs = [
      { pos: [-1.8, 1.2, 0.8], rot: [0.5, 1.2, 0.3], scale: 1.0, speed: 0.8 },
      { pos: [1.9, 0.8, -1.0], rot: [-0.6, 0.4, 1.5], scale: 0.9, speed: -0.6 },
      { pos: [-1.4, -0.6, -1.5], rot: [1.2, -0.8, -0.5], scale: 1.15, speed: 0.5 },
      { pos: [1.6, -1.0, 1.2], rot: [-0.3, 2.1, 0.8], scale: 0.85, speed: -1.0 },
      { pos: [-0.5, 2.0, -1.2], rot: [0.8, 0.2, 1.9], scale: 1.05, speed: 1.2 },
      { pos: [0.8, 1.8, 1.5], rot: [1.8, -1.2, 0.4], scale: 0.95, speed: 0.9 }
    ];

    beanConfigs.forEach((cfg) => {
      const beanMesh = new THREE.Mesh(beanGeom, beanMaterial);
      beanMesh.position.set(...cfg.pos);
      beanMesh.rotation.set(...cfg.rot);
      beanMesh.scale.set(cfg.scale, cfg.scale, cfg.scale);
      beanMesh.castShadow = true;
      scene.add(beanMesh);
      
      // Store original configuration for scroll parallax calculations
      beansList.push({
        mesh: beanMesh,
        origPos: [...cfg.pos],
        origRot: [...cfg.rot],
        speed: cfg.speed
      });
    });
    beansRef.current = beansList;

    // --- 6. FLOATING STEAM / AROMATIC PARTICLES ---
    const particleCount = 80;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const particleData = [];

    for (let i = 0; i < particleCount; i++) {
      // Random coordinates inside and above the mug
      const r = Math.random() * 0.9;
      const theta = Math.random() * Math.PI * 2;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const y = -0.5 + Math.random() * 3.5;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      particleData.push({
        x: x,
        y: y,
        z: z,
        speed: 0.015 + Math.random() * 0.02,
        wobbleSpeed: 1 + Math.random() * 3,
        wobbleRadius: 0.05 + Math.random() * 0.1,
        angle: Math.random() * Math.PI * 2
      });
    }

    particleGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    // Glowing soft particle material
    const particleMat = new THREE.PointsMaterial({
      color: '#e5c158',
      size: 0.08,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    const steamParticles = new THREE.Points(particleGeom, particleMat);
    mugGroup.add(steamParticles);
    steamParticlesRef.current = { mesh: steamParticles, data: particleData };

    // --- 7. ANIMATION AND INTERTIA LERP LOOP ---
    // Target camera positions to LERP towards
    let targetCam = { x: 0, y: 1.5, z: 6.5, rx: 0, ry: 0, targetScale: 0.01 };
    let currentCam = { x: 0, y: 1.5, z: 6.5 };

    const animate = () => {
      requestAnimationFrame(animate);

      // A. Interpolate Mouse coordinates with smooth inertia (LERP)
      const mouse = mouseRef.current;
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      // B. Apple-style Scroll Progression Camera Keyframes
      // We map the global scroll percentage to beautiful camera trajectories
      const p = scrollPercent;

      if (p < 0.15) {
        // Section 1: Hero (Focus on rotating mug front)
        targetCam.x = 0;
        targetCam.y = 1.3 - p * 2.0;
        targetCam.z = 6.2 - p * 3.0;
        targetCam.targetScale = 0.05;
        
        // Spin the mug group slowly
        mugGroup.rotation.y = p * Math.PI * 2;
        mugGroup.rotation.x = mouse.y * 0.3;
      } 
      else if (p < 0.30) {
        // Section 2: Origin Story (Pull back, beans float upward)
        const localP = (p - 0.15) / 0.15;
        targetCam.x = -1.8 * localP;
        targetCam.y = 0.5 + localP * 0.8;
        targetCam.z = 4.8 + localP * 1.5;
        targetCam.targetScale = 0.12;

        mugGroup.rotation.y = 0.3 + localP * 0.4;
      }
      else if (p < 0.45) {
        // Section 3: Bean Selection (Close-up of orbiting coffee beans)
        const localP = (p - 0.30) / 0.15;
        targetCam.x = -1.8 + localP * 3.6;
        targetCam.y = 1.3 - localP * 1.1;
        targetCam.z = 6.3 - localP * 2.2;
        targetCam.targetScale = 0.28;

        mugGroup.rotation.y = 0.7 - localP * 1.5;
      }
      else if (p < 0.60) {
        // Section 4: Roasting Telemetry (Top-down thermal blueprint view)
        const localP = (p - 0.45) / 0.15;
        targetCam.x = 1.8 - localP * 1.8;
        targetCam.y = 0.2 + localP * 2.4;
        targetCam.z = 4.1 - localP * 1.0;
        targetCam.targetScale = 0.45;

        mugGroup.rotation.y = -0.8 - localP * 0.8;
      }
      else if (p < 0.75) {
        // Section 5: Brewing Precision (Liquid rises dynamically inside cup)
        const localP = (p - 0.60) / 0.15;
        targetCam.x = 0;
        targetCam.y = 2.6 - localP * 2.1;
        targetCam.z = 3.1 + localP * 1.8;
        targetCam.targetScale = 0.45 + localP * 0.52; // Major rise

        mugGroup.rotation.y = -1.6 + localP * 2.2;
      }
      else if (p < 0.90) {
        // Section 6: Flavor & Sustainability (Floating beans orbit rapidly)
        const localP = (p - 0.75) / 0.15;
        targetCam.x = localP * 1.5;
        targetCam.y = 0.5 + localP * 0.6;
        targetCam.z = 4.9 + localP * 0.8;
        targetCam.targetScale = 0.97 - localP * 0.05;

        mugGroup.rotation.y = 0.6 + localP * Math.PI;
      }
      else {
        // Section 7: Final Showcase (Angled luxury commercial catalog shot)
        const localP = (p - 0.90) / 0.10;
        targetCam.x = 1.5 - localP * 1.5;
        targetCam.y = 1.1 + localP * 0.2;
        targetCam.z = 5.7 - localP * 0.2;
        targetCam.targetScale = 0.92 + localP * 0.06;

        mugGroup.rotation.y = 0.6 + Math.PI + localP * 1.2;
      }

      // C. LERP Camera movement for high-inertia fluid physics
      // Incorporate subtle mouse displacement into targets
      currentCam.x += (targetCam.x + mouse.x * 2.2 - currentCam.x) * 0.04;
      currentCam.y += (targetCam.y - mouse.y * 1.8 - currentCam.y) * 0.04;
      currentCam.z += (targetCam.z - currentCam.z) * 0.04;
      camera.position.set(currentCam.x, currentCam.y, currentCam.z);

      // Make camera lock onto mug group center
      camera.lookAt(0, 0, 0);

      // D. Animate Liquid Scale (Espresso draft expansion)
      if (liquidRef.current) {
        // Target scale LERP
        const currentScaleY = liquidRef.current.scale.y;
        liquidRef.current.scale.y += (targetCam.targetScale - currentScaleY) * 0.05;
        // Shift liquid up slightly as it scales to remain anchored at bottom of cup
        liquidRef.current.position.y = -1.09 + (liquidRef.current.scale.y * 0.9);
      }

      // E. Animate Scattered 3D Coffee Beans (Floating/Tumbling Parallax)
      if (beansRef.current.length > 0) {
        beansRef.current.forEach((bean, idx) => {
          // Orbit beans slightly based on scroll and time
          const time = Date.now() * 0.0006;
          const wobble = Math.sin(time + idx) * 0.08;

          // Parallax displacement relative to scroll
          bean.mesh.position.y = bean.origPos[1] + wobble + (p * bean.speed * 2.0);
          bean.mesh.position.x = bean.origPos[0] + Math.cos(time * bean.speed) * 0.1;
          
          // Continuous tumbling
          bean.mesh.rotation.y += 0.004 * bean.speed;
          bean.mesh.rotation.x += 0.002 * bean.speed;
        });
      }

      // F. Animate Steam Particles rising up from coffee
      if (steamParticlesRef.current) {
        const { mesh, data } = steamParticlesRef.current;
        const posAttr = mesh.geometry.attributes.position;
        const currentLiquidHeight = liquidRef.current ? liquidRef.current.scale.y : 0.01;
        const topOfLiquid = -1.09 + (currentLiquidHeight * 1.8);

        for (let i = 0; i < particleCount; i++) {
          const pt = data[i];
          pt.angle += pt.wobbleSpeed * 0.015;

          // Float upward
          let y = posAttr.getY(i);
          y += pt.speed;

          // Subtle horizontal drift
          const x = pt.x + Math.sin(pt.angle) * pt.wobbleRadius;
          const z = pt.z + Math.cos(pt.angle) * pt.wobbleRadius;

          // Reset particle if it drifts too high, placing it back on top of the coffee surface
          if (y > 3.0) {
            y = topOfLiquid;
          }

          posAttr.setX(i, x);
          posAttr.setY(i, y);
          posAttr.setZ(i, z);
        }
        posAttr.needsUpdate = true;
      }

      // G. Update Telemetry HUD readouts
      setTelemetry({
        camX: currentCam.x.toFixed(2),
        camY: currentCam.y.toFixed(2),
        camZ: currentCam.z.toFixed(2),
        rotY: mugGroup.rotation.y.toFixed(2),
        temp: (20.0 + p * 75.0 + Math.sin(Date.now() * 0.002) * 0.3).toFixed(1) + '°C',
        pressure: p > 0.45 && p < 0.75 ? (9.0 + Math.cos(Date.now() * 0.01) * 0.4).toFixed(1) + ' Bar' : '0.0 Bar',
        lightIntensity: (userLightIntensity * 3.5).toFixed(1)
      });

      renderer.render(scene, camera);
    };

    animate();

    // Handle Window Resizing
    const handleResize = () => {
      if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;

      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);

  }, [scrollPercent]);

  return (
    <div className="three-viewport-container">
      {/* Target canvas container */}
      <div ref={containerRef} className="three-canvas-frame"></div>

      {/* Futuristic Cinematic telemetry HUD overlay */}
      <div className="luxury-telemetry-hud glass-panel">
        <div className="hud-header">
          <div className="hud-badge">
            <span className="hud-pulse"></span>
            <span>SENSORY ROASTING CORE</span>
          </div>
          <div className="hud-ver">ORGANIC PROFILE</div>
        </div>

        <div className="hud-grid">
          <div className="hud-item">
            <span className="hud-label">PARALLAX DEPTH</span>
            <span className="hud-val">{telemetry.camX}, {telemetry.camY}, {telemetry.camZ}</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">EXTRACTION ANGLE</span>
            <span className="hud-val">{(parseFloat(telemetry.rotY) * (180 / Math.PI)).toFixed(0)}° Y</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">ROASTING TEMPERATURE</span>
            <span className="hud-val highlight-gold">{telemetry.temp}</span>
          </div>
          <div className="hud-item">
            <span className="hud-label">EXTRACTION PRESSURE</span>
            <span className="hud-val">{telemetry.pressure}</span>
          </div>
        </div>

        {/* Dynamic Telemetry controller */}
        <div className="hud-slider-group">
          <div className="slider-label-row">
            <span className="hud-label">SOLAR INTENSITY</span>
            <span className="hud-val highlight-gold">{telemetry.lightIntensity} LM</span>
          </div>
          <input 
            type="range" 
            min="0.3" 
            max="2.5" 
            step="0.05"
            value={userLightIntensity} 
            onChange={(e) => setUserLightIntensity(parseFloat(e.target.value))}
            className="hud-slider-input"
          />
        </div>
      </div>
    </div>
  );
}
