import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ScrollScene3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Respect reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x1f1711, 0.042);

    const camera = new THREE.PerspectiveCamera(
      52,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 2.8, 12.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Warm golden-hour lodge lighting
    const ambient = new THREE.AmbientLight(0xffdfb5, 0.65);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xf5cb6e, 2.1);
    sunLight.position.set(6, 10, 4);
    scene.add(sunLight);

    const warmRim = new THREE.PointLight(0xc86d2d, 18, 28);
    warmRim.position.set(-4, 3.5, 4);
    scene.add(warmRim);

    const vrLight = new THREE.PointLight(0x38bdf8, 8, 18);
    vrLight.position.set(5.5, 2.6, -4);
    scene.add(vrLight);

    const laserLight = new THREE.PointLight(0xa855f7, 8, 18);
    laserLight.position.set(-5.5, 2.6, -9);
    scene.add(laserLight);

    // 1. Warm wooden bowling lane floor
    const laneGeo = new THREE.BoxGeometry(3.8, 0.25, 28);
    const laneMat = new THREE.MeshStandardMaterial({
      color: 0x8d5a32,
      roughness: 0.34,
      metalness: 0.12,
    });
    const lane = new THREE.Mesh(laneGeo, laneMat);
    lane.position.set(0, -0.12, -4);
    scene.add(lane);

    // Subtle dark basalt side gutters
    const gutterGeo = new THREE.BoxGeometry(0.45, 0.18, 28);
    const gutterMat = new THREE.MeshStandardMaterial({
      color: 0x261e18,
      roughness: 0.7,
    });
    const leftGutter = new THREE.Mesh(gutterGeo, gutterMat);
    leftGutter.position.set(-2.12, -0.16, -4);
    const rightGutter = new THREE.Mesh(gutterGeo, gutterMat);
    rightGutter.position.set(2.12, -0.16, -4);
    scene.add(leftGutter, rightGutter);

    // Golden lane marker stripes
    const stripeGeo = new THREE.BoxGeometry(0.08, 0.02, 26);
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xd9a441,
      emissive: 0xd9a441,
      emissiveIntensity: 0.25,
      roughness: 0.4,
    });
    const leftStripe = new THREE.Mesh(stripeGeo, stripeMat);
    leftStripe.position.set(-1.86, 0.01, -4);
    const rightStripe = new THREE.Mesh(stripeGeo, stripeMat);
    rightStripe.position.set(1.86, 0.01, -4);
    scene.add(leftStripe, rightStripe);

    // 2. Hero 3D Bowling Ball (rolls down lane on scroll)
    const ballGeo = new THREE.SphereGeometry(0.42, 32, 32);
    const ballMat = new THREE.MeshStandardMaterial({
      color: 0x1e1916,
      roughness: 0.14,
      metalness: 0.55,
      emissive: 0x3b2414,
      emissiveIntensity: 0.18,
    });
    const ball = new THREE.Mesh(ballGeo, ballMat);
    ball.position.set(0, 0.42, 6.2);
    scene.add(ball);

    // 3. 10 Bowling Pins arranged in classic triangle
    const pinGeo = new THREE.CylinderGeometry(0.11, 0.17, 0.92, 16);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xf7f1e5,
      roughness: 0.28,
      metalness: 0.08,
    });
    const bandGeo = new THREE.CylinderGeometry(0.135, 0.14, 0.11, 16);
    const bandMat = new THREE.MeshStandardMaterial({
      color: 0xc86d2d,
      emissive: 0xc86d2d,
      emissiveIntensity: 0.25,
      roughness: 0.35,
    });

    interface PinEntry {
      group: THREE.Group;
      baseX: number;
      baseZ: number;
      scatterX: number;
      scatterZ: number;
      rotDir: number;
    }

    const pins: PinEntry[] = [];
    const pinRows = [
      [0],
      [-0.45, 0.45],
      [-0.9, 0, 0.9],
      [-1.35, -0.45, 0.45, 1.35],
    ];
    pinRows.forEach((row, rIdx) => {
      row.forEach((px, cIdx) => {
        const group = new THREE.Group();
        const body = new THREE.Mesh(pinGeo, pinMat);
        body.position.y = 0.46;
        const band = new THREE.Mesh(bandGeo, bandMat);
        band.position.y = 0.64;
        group.add(body, band);
        const pz = -8.5 - rIdx * 0.72;
        group.position.set(px, 0, pz);
        scene.add(group);
        pins.push({
          group,
          baseX: px,
          baseZ: pz,
          scatterX: (px === 0 ? (cIdx % 2 === 0 ? 1 : -1) * 0.8 : Math.sign(px) * 1.9) + (rIdx * 0.2),
          scatterZ: -1.4 - rIdx * 0.55,
          rotDir: (px >= 0 ? 1 : -1) * (1.2 + rIdx * 0.25),
        });
      });
    });

    // 4. Scoped floating VR (cyan) & Laser Tag (purple) portal rings
    const ringGeo = new THREE.TorusGeometry(2.1, 0.06, 16, 64);
    const vrRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const vrRing = new THREE.Mesh(ringGeo, vrRingMat);
    vrRing.position.set(4.8, 2.5, -5.5);
    vrRing.rotation.y = -0.5;
    scene.add(vrRing);

    const laserRingMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0xa855f7,
      emissiveIntensity: 1.2,
      roughness: 0.2,
    });
    const laserRing = new THREE.Mesh(ringGeo, laserRingMat);
    laserRing.position.set(-4.8, 2.5, -10.5);
    laserRing.rotation.y = 0.5;
    scene.add(laserRing);

    // 5. Golden-hour atmospheric floating particles (firelight motes)
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = Math.random() * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 32 - 4;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xf5cb6e,
      size: 0.11,
      transparent: true,
      opacity: 0.72,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Smooth scroll & pointer tracking
    let targetScroll = 0;
    let smoothScroll = 0;
    let pointerX = 0;
    let pointerY = 0;

    const updateScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    };
    const onPointer = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);
    updateScroll();

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      smoothScroll += (targetScroll - smoothScroll) * (prefersReduced ? 1 : 0.08);
      const s = smoothScroll;

      // Scroll-driven camera flythrough (like scrubbing a 3D video!)
      camera.position.x = Math.sin(s * Math.PI * 1.35) * 2.2 + pointerX * 0.65;
      camera.position.y = 2.8 + Math.sin(s * Math.PI) * 1.9 - pointerY * 0.35;
      camera.position.z = 12.2 - s * 16.5;
      camera.lookAt(pointerX * 0.4, 0.9 - s * 0.2, -8.5 - s * 4.5);

      // Bowling ball rolls forward along the lane with scroll
      const rollPhase = Math.min(1, s * 1.85);
      ball.position.z = 6.2 - rollPhase * 15.2;
      ball.position.x = Math.sin(rollPhase * Math.PI) * 0.25;
      ball.rotation.x = -rollPhase * Math.PI * 7;

      // Pins scatter dramatically once the ball hits (~0.45 scroll)
      const hit = Math.max(0, Math.min(1, (s - 0.38) / 0.32));
      const easedHit = 1 - Math.pow(1 - hit, 3);
      pins.forEach((p) => {
        p.group.position.x = p.baseX + p.scatterX * easedHit;
        p.group.position.z = p.baseZ + p.scatterZ * easedHit;
        p.group.position.y = Math.sin(easedHit * Math.PI) * 0.85;
        p.group.rotation.z = p.rotDir * easedHit * 1.1;
        p.group.rotation.x = -easedHit * 0.9;
      });

      // Gentle ambient rotation on the VR & Laser Tag rings
      vrRing.rotation.z = t * 0.35 + s * 2.2;
      laserRing.rotation.z = -t * 0.35 - s * 2.2;

      // Drifting golden motes
      particles.rotation.y = t * 0.03 + s * 0.35;
      particles.position.y = Math.sin(t * 0.4) * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      laneGeo.dispose();
      laneMat.dispose();
      gutterGeo.dispose();
      gutterMat.dispose();
      stripeGeo.dispose();
      stripeMat.dispose();
      ballGeo.dispose();
      ballMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      bandGeo.dispose();
      bandMat.dispose();
      ringGeo.dispose();
      vrRingMat.dispose();
      laserRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-85"
      aria-hidden="true"
    />
  );
}
