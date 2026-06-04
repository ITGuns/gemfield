import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeScene({ scrollRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // ── Renderer ──────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x020510, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020510, 0.022);

    // ── Camera ───────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 300);
    camera.position.set(0, 2, 28);

    // ── Lights ───────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x0a1040, 2));

    const coreLight = new THREE.PointLight(0x0066ff, 12, 50);
    coreLight.position.set(0, 0, 0);
    scene.add(coreLight);

    const blueKey = new THREE.DirectionalLight(0x0044ff, 4);
    blueKey.position.set(10, 15, 10);
    scene.add(blueKey);

    const cyanFill = new THREE.PointLight(0x00d4ff, 6, 60);
    cyanFill.position.set(-15, 5, 8);
    scene.add(cyanFill);

    const purpleRim = new THREE.PointLight(0x7c00ff, 5, 55);
    purpleRim.position.set(12, -8, -5);
    scene.add(purpleRim);

    // ════════════════════════════════════════════════
    // CENTRAL CRYSTAL STRUCTURE
    // ════════════════════════════════════════════════
    const crystalGroup = new THREE.Group();
    scene.add(crystalGroup);

    // Outer shell - large wireframe
    const shell1 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(8, 2),
      new THREE.MeshBasicMaterial({ color: 0x0044ff, wireframe: true, transparent: true, opacity: 0.07 })
    );
    crystalGroup.add(shell1);

    // Mid shell
    const shell2 = new THREE.Mesh(
      new THREE.IcosahedronGeometry(6, 1),
      new THREE.MeshBasicMaterial({ color: 0x00aaff, wireframe: true, transparent: true, opacity: 0.12 })
    );
    crystalGroup.add(shell2);

    // Inner solid crystal
    const crystal = new THREE.Mesh(
      new THREE.IcosahedronGeometry(4.5, 0),
      new THREE.MeshPhongMaterial({
        color: 0x001133,
        emissive: 0x0033aa,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.75,
        shininess: 600,
        specular: new THREE.Color(0x00aaff),
      })
    );
    crystalGroup.add(crystal);

    // Bright core
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(2, 0),
      new THREE.MeshPhongMaterial({
        color: 0x88ccff,
        emissive: 0x0088ff,
        emissiveIntensity: 1.2,
        transparent: true,
        opacity: 0.9,
        shininess: 1000,
        specular: new THREE.Color(0xffffff),
      })
    );
    crystalGroup.add(core);

    // Innermost gem
    const innerCore = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.9, 0),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 })
    );
    crystalGroup.add(innerCore);

    // ── Orbit Rings ──────────────────────────────────────────
    const ringGroup = new THREE.Group();
    crystalGroup.add(ringGroup);

    const ringDefs = [
      { r: 9.5,  tube: 0.04, color: 0x0066ff, opacity: 0.35, rx: 1.1, ry: 0 },
      { r: 11.5, tube: 0.03, color: 0x00ccff, opacity: 0.25, rx: 0.4, ry: 0.8 },
      { r: 13.5, tube: 0.025,color: 0x7700ff, opacity: 0.18, rx: 0.8, ry: 0.4 },
      { r: 15.5, tube: 0.02, color: 0x0033aa, opacity: 0.12, rx: 0.2, ry: 1.2 },
    ];
    const rings = ringDefs.map(d => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(d.r, d.tube, 6, 140),
        new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: d.opacity })
      );
      m.rotation.x = d.rx; m.rotation.y = d.ry;
      ringGroup.add(m);
      return m;
    });

    // ── Satellites ───────────────────────────────────────────
    const satColors = [0x0066ff, 0x00ccff, 0x7700ff, 0x00ffaa, 0xff6600, 0xff0066];
    const satellites = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const radius = 10 + Math.sin(i * 1.4) * 2;
      const mesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.35 + Math.random() * 0.2, 0),
        new THREE.MeshPhongMaterial({
          color: satColors[i % satColors.length],
          emissive: satColors[i % satColors.length],
          emissiveIntensity: 0.7,
          shininess: 400,
        })
      );
      mesh.userData = { angle, radius, speed: 0.005 + Math.random() * 0.004, yOff: (Math.random() - 0.5) * 4, i };
      satellites.push(mesh);
      scene.add(mesh);
    }

    // ════════════════════════════════════════════════
    // DNA HELIX (LEFT SIDE)
    // ════════════════════════════════════════════════
    const dnaGroup = new THREE.Group();
    dnaGroup.position.set(-22, 0, -5);
    scene.add(dnaGroup);

    const dnaPoints1 = [], dnaPoints2 = [];
    const HELIX_PTS = 60;
    for (let i = 0; i < HELIX_PTS; i++) {
      const t = (i / HELIX_PTS) * Math.PI * 6;
      const y = (i / HELIX_PTS) * 28 - 14;
      dnaPoints1.push(new THREE.Vector3(Math.cos(t) * 2.5, y, Math.sin(t) * 2.5));
      dnaPoints2.push(new THREE.Vector3(Math.cos(t + Math.PI) * 2.5, y, Math.sin(t + Math.PI) * 2.5));
    }
    const dnaMat = new THREE.LineBasicMaterial({ color: 0x0066ff, transparent: true, opacity: 0.5 });
    dnaGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(dnaPoints1), dnaMat));
    dnaGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(dnaPoints2),
      new THREE.LineBasicMaterial({ color: 0x00ccff, transparent: true, opacity: 0.5 })));

    // Rungs
    for (let i = 0; i < HELIX_PTS; i += 4) {
      const rungGeo = new THREE.BufferGeometry().setFromPoints([dnaPoints1[i], dnaPoints2[i]]);
      dnaGroup.add(new THREE.Line(rungGeo, new THREE.LineBasicMaterial({ color: 0x7700ff, transparent: true, opacity: 0.35 })));
      // Node spheres
      [dnaPoints1[i], dnaPoints2[i]].forEach(p => {
        const s = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0x00aaff, transparent: true, opacity: 0.85 })
        );
        s.position.copy(p);
        dnaGroup.add(s);
      });
    }

    // ════════════════════════════════════════════════
    // GEOMETRIC CLUSTER (RIGHT SIDE)
    // ════════════════════════════════════════════════
    const clusterGroup = new THREE.Group();
    clusterGroup.position.set(22, 2, -8);
    scene.add(clusterGroup);

    const clusterShapes = [];
    for (let i = 0; i < 12; i++) {
      const geos = [
        new THREE.TetrahedronGeometry(0.8 + Math.random() * 0.6, 0),
        new THREE.OctahedronGeometry(0.6 + Math.random() * 0.5, 0),
        new THREE.IcosahedronGeometry(0.5 + Math.random() * 0.4, 0),
      ];
      const m = new THREE.Mesh(
        geos[i % 3],
        new THREE.MeshPhongMaterial({
          color: satColors[i % satColors.length],
          emissive: satColors[i % satColors.length],
          emissiveIntensity: 0.4,
          transparent: true,
          opacity: 0.7,
          wireframe: i % 4 === 0,
        })
      );
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 4 + Math.random() * 5;
      m.position.set(r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi));
      m.userData = { rs: (Math.random() - 0.5) * 0.02, fo: Math.random() * Math.PI * 2, baseY: m.position.y };
      clusterGroup.add(m);
      clusterShapes.push(m);
    }

    // ════════════════════════════════════════════════
    // STAR FIELD
    // ════════════════════════════════════════════════
    const STARS = 3000;
    const starPos = new Float32Array(STARS * 3);
    const starColors = new Float32Array(STARS * 3);
    const starColorPalette = [
      new THREE.Color(0x4488ff),
      new THREE.Color(0x88aaff),
      new THREE.Color(0xffffff),
      new THREE.Color(0x00ccff),
      new THREE.Color(0x9966ff),
    ];
    for (let i = 0; i < STARS; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 80 + Math.random() * 120;
      starPos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      starPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i*3+2] = r * Math.cos(phi);
      const c = starColorPalette[Math.floor(Math.random() * starColorPalette.length)];
      starColors[i*3] = c.r; starColors[i*3+1] = c.g; starColors[i*3+2] = c.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.85 })));

    // ════════════════════════════════════════════════
    // REACTIVE PARTICLE FIELD
    // ════════════════════════════════════════════════
    const PCOUNT = 320;
    const pArr = new Float32Array(PCOUNT * 3);
    const pBase = new Float32Array(PCOUNT * 3);
    const pV = new Float32Array(PCOUNT * 3);
    for (let i = 0; i < PCOUNT; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 12 + Math.random() * 20;
      pBase[i*3]   = pArr[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      pBase[i*3+1] = pArr[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      pBase[i*3+2] = pArr[i*3+2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    const pAttr = new THREE.BufferAttribute(pArr, 3);
    pGeo.setAttribute('position', pAttr);
    scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x0088ff, size: 0.14, transparent: true, opacity: 0.5 })));

    // ── Connection lines ──────────────────────────────────────
    const MAX_L = 600;
    const lArr = new Float32Array(MAX_L * 6);
    const lGeo = new THREE.BufferGeometry();
    const lAttr = new THREE.BufferAttribute(lArr, 3);
    lGeo.setAttribute('position', lAttr);
    lGeo.setDrawRange(0, 0);
    scene.add(new THREE.LineSegments(lGeo, new THREE.LineBasicMaterial({ color: 0x0044ff, transparent: true, opacity: 0.08 })));

    // ── Ground grid ───────────────────────────────────────────
    const grid = new THREE.GridHelper(200, 60, 0x001155, 0x000e33);
    grid.position.y = -18;
    grid.material.transparent = true;
    grid.material.opacity = 0.7;
    scene.add(grid);

    // Second elevated grid
    const grid2 = new THREE.GridHelper(100, 30, 0x002288, 0x001144);
    grid2.position.y = -8;
    grid2.material.transparent = true;
    grid2.material.opacity = 0.3;
    scene.add(grid2);

    // ── Torus Knot (deep background) ─────────────────────────
    const tk = new THREE.Mesh(
      new THREE.TorusKnotGeometry(5, 0.6, 140, 16, 2, 3),
      new THREE.MeshBasicMaterial({ color: 0x330066, wireframe: true, transparent: true, opacity: 0.12 })
    );
    tk.position.set(0, 8, -25);
    scene.add(tk);

    // ════════════════════════════════════════════════
    // CAMERA PATH (scroll-based)
    // ════════════════════════════════════════════════
    const camPath = [
      { pos: new THREE.Vector3(0, 2, 28),   target: new THREE.Vector3(0, 0, 0) },   // hero
      { pos: new THREE.Vector3(-8, 4, 18),  target: new THREE.Vector3(-4, 0, 0) },  // services
      { pos: new THREE.Vector3(6, -2, 16),  target: new THREE.Vector3(0, -1, 0) },  // stats
      { pos: new THREE.Vector3(0, 6, 22),   target: new THREE.Vector3(0, 0, 0) },   // process
      { pos: new THREE.Vector3(0, 0, 32),   target: new THREE.Vector3(0, 0, 0) },   // cta
    ];

    // ── Mouse ─────────────────────────────────────────────────
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
    const onMouse = (e) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2; };
    window.addEventListener('mousemove', onMouse);

    // ── Resize ────────────────────────────────────────────────
    const onResize = () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); };
    window.addEventListener('resize', onResize);

    // ════════════════════════════════════════════════
    // ANIMATION LOOP
    // ════════════════════════════════════════════════
    const clock = new THREE.Clock();
    const camPos = new THREE.Vector3(0, 2, 28);
    const camTarget = new THREE.Vector3(0, 0, 0);
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth mouse
      mouse.sx += (mouse.x - mouse.sx) * 0.06;
      mouse.sy += (mouse.y - mouse.sy) * 0.06;

      // Scroll-based camera
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const sp = totalH > 0 ? window.scrollY / totalH : 0;
      const seg = sp * (camPath.length - 1);
      const segIdx = Math.min(Math.floor(seg), camPath.length - 2);
      const segT = seg - segIdx;
      const ease = segT < 0.5 ? 2 * segT * segT : -1 + (4 - 2 * segT) * segT;
      const targetPos = new THREE.Vector3().lerpVectors(camPath[segIdx].pos, camPath[segIdx + 1].pos, ease);
      const targetLook = new THREE.Vector3().lerpVectors(camPath[segIdx].target, camPath[segIdx + 1].target, ease);

      // Add mouse parallax on top
      targetPos.x += mouse.sx * 3;
      targetPos.y += mouse.sy * 2;

      camPos.lerp(targetPos, 0.04);
      camTarget.lerp(targetLook, 0.04);
      camera.position.copy(camPos);
      camera.lookAt(camTarget);

      // Crystal rotation
      crystalGroup.rotation.y = t * 0.15 + mouse.sx * 0.4;
      crystalGroup.rotation.x = Math.sin(t * 0.1) * 0.12 + mouse.sy * 0.25;
      core.rotation.x = -t * 0.4;
      core.rotation.y = -t * 0.3;
      innerCore.rotation.x = t * 0.8;
      innerCore.rotation.z = t * 0.6;
      shell1.rotation.y = -t * 0.05;
      shell2.rotation.x = t * 0.07;

      // Ring animations
      rings[0].rotation.z = t * 0.28;
      rings[1].rotation.z = -t * 0.2;
      rings[2].rotation.y = t * 0.14;
      rings[3].rotation.x += 0.006;

      // Satellites
      satellites.forEach(s => {
        s.userData.angle += s.userData.speed;
        const a = s.userData.angle;
        s.position.set(Math.cos(a) * s.userData.radius, s.userData.yOff + Math.sin(t * 0.5 + s.userData.i) * 1.5, Math.sin(a) * s.userData.radius);
        s.rotation.x += 0.018; s.rotation.y += 0.022;
      });

      // DNA rotation
      dnaGroup.rotation.y = t * 0.08;
      dnaGroup.position.y = Math.sin(t * 0.3) * 1.2;

      // Cluster
      clusterGroup.rotation.y = t * 0.06;
      clusterShapes.forEach(m => {
        m.rotation.x += m.userData.rs;
        m.rotation.y += m.userData.rs * 0.7;
        m.position.y = m.userData.baseY + Math.sin(t * 0.6 + m.userData.fo) * 0.5;
      });

      // Torus knot
      tk.rotation.x = t * 0.12; tk.rotation.y = t * 0.08;

      // Particles
      const pa = pAttr.array;
      for (let i = 0; i < PCOUNT; i++) {
        pa[i*3]   += (pBase[i*3]   - pa[i*3])   * 0.006 + Math.sin(t * 0.3 + pBase[i*3+1]) * 0.005;
        pa[i*3+1] += (pBase[i*3+1] - pa[i*3+1]) * 0.006 + Math.cos(t * 0.25 + pBase[i*3]) * 0.005;
        pa[i*3+2] += (pBase[i*3+2] - pa[i*3+2]) * 0.006;
        // mouse repulsion
        const mx3 = mouse.sx * 14, my3 = mouse.sy * 10;
        const dx = pa[i*3] - mx3, dy = pa[i*3+1] - my3;
        const d2 = dx*dx + dy*dy;
        if (d2 < 64 && d2 > 0.001) { const d = Math.sqrt(d2); const f = (8 - d) / 8 * 0.14; pa[i*3] += dx/d*f*6; pa[i*3+1] += dy/d*f*6; }
      }
      pAttr.needsUpdate = true;

      // Connection lines
      const la = lAttr.array; let lc = 0; const CDIST = 8;
      for (let i = 0; i < 80 && lc < MAX_L; i++) {
        for (let j = i+1; j < 80 && lc < MAX_L; j++) {
          const dx = pa[i*3]-pa[j*3], dy = pa[i*3+1]-pa[j*3+1], dz = pa[i*3+2]-pa[j*3+2];
          if (dx*dx+dy*dy+dz*dz < CDIST*CDIST) { la[lc*6]=pa[i*3];la[lc*6+1]=pa[i*3+1];la[lc*6+2]=pa[i*3+2];la[lc*6+3]=pa[j*3];la[lc*6+4]=pa[j*3+1];la[lc*6+5]=pa[j*3+2];lc++; }
        }
      }
      lGeo.setDrawRange(0, lc*2); lAttr.needsUpdate = true;

      // Pulsing lights
      coreLight.intensity = 12 + Math.sin(t * 1.5) * 4;
      cyanFill.intensity  = 6  + Math.cos(t * 0.9) * 2;
      purpleRim.intensity = 5  + Math.sin(t * 1.1 + 1) * 1.5;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'fixed', inset: 0, zIndex: 0 }} />;
}
