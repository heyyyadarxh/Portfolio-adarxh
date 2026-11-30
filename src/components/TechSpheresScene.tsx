import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { TechCategory, TechItem } from '../data/portfolio';
import {
  cancelFrameHandle,
  createTechSphereTexture,
  detectSoftwareGl,
  prefersReducedMotion,
  scheduleAfterDraw,
  type FrameHandle,
} from '../three/webglUtils';
import { stepTechSpherePhysics, type SphereBody } from '../utils/spherePhysics';

interface TechSpheresSceneProps {
  items: TechItem[];
  selectedCategory: TechCategory;
  activeTechId: string;
  onSelectTech: (id: string) => void;
}

interface SphereNode {
  item: TechItem;
  mesh: THREE.Mesh;
  material: THREE.MeshPhysicalMaterial;
  body: SphereBody;
  phase: number;
  baseScale: number;
  baseZ: number;
}

export function TechSpheresScene({
  items,
  selectedCategory,
  activeTechId,
  onSelectTech,
}: TechSpheresSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const categoryRef = useRef<TechCategory>(selectedCategory);
  const activeIdRef = useRef<string>(activeTechId);
  const onSelectRef = useRef(onSelectTech);
  const pointerNdcRef = useRef(new THREE.Vector2(0, 0));
  const pointerActiveRef = useRef(false);
  const hoveredIdRef = useRef<string | null>(null);
  const visibleRef = useRef(false);
  const [fallbackActive, setFallbackActive] = useState(false);

  categoryRef.current = selectedCategory;
  activeIdRef.current = activeTechId;
  onSelectRef.current = onSelectTech;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = prefersReducedMotion();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackActive(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050505, 0);

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 520;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 45);
    camera.position.set(0, 0, 10.2);

    // Studio reflection environment for glossy ceramic spheres
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Purple + rose + cobalt studio rim lighting rig
    const hemi = new THREE.HemisphereLight(0xe9d5ff, 0x1a0b2e, 0.68);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
    keyLight.position.set(3.5, 4.5, 5.5);
    scene.add(keyLight);

    const purpleRim = new THREE.PointLight(0xa855f7, 44, 22, 1.55);
    purpleRim.position.set(-5.2, -2.0, 2.8);
    scene.add(purpleRim);

    const roseRim = new THREE.PointLight(0xf472b6, 22, 18, 1.7);
    roseRim.position.set(5.4, 2.4, 1.8);
    scene.add(roseRim);

    const blueBack = new THREE.PointLight(0x60a5fa, 18, 16, 1.7);
    blueBack.position.set(0, -3.5, -2.2);
    scene.add(blueBack);

    const sharedGeo = new THREE.SphereGeometry(0.74, 32, 24);
    const selectionRingGeo = new THREE.TorusGeometry(0.92, 0.022, 12, 48);
    const selectionRingMat = new THREE.MeshStandardMaterial({
      color: 0xd8b4fe,
      emissive: 0xa855f7,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.7,
    });
    const selectionRing = new THREE.Mesh(selectionRingGeo, selectionRingMat);
    scene.add(selectionRing);

    // Subtle 3D magnetic field pulse ring that tracks the hovered cursor
    const magnetRingGeo = new THREE.RingGeometry(0.45, 0.52, 40);
    const magnetRingMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const magnetRing = new THREE.Mesh(magnetRingGeo, magnetRingMat);
    magnetRing.position.z = 0.8;
    scene.add(magnetRing);

    const accentOrbGeo = new THREE.SphereGeometry(0.22, 24, 24);
    const accentOrbMat = new THREE.MeshStandardMaterial({
      color: 0xe9d5ff,
      emissive: 0xc084fc,
      emissiveIntensity: 1.6,
      roughness: 0.15,
    });
    const accentOrb = new THREE.Mesh(accentOrbGeo, accentOrbMat);
    accentOrb.position.set(0.3, -2.35, 0.4);
    scene.add(accentOrb);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures: THREE.Texture[] = [];
    const materials: THREE.Material[] = [selectionRingMat, magnetRingMat, accentOrbMat];

    const layoutCoords: [number, number, number, number][] = [
      [-3.7, 1.35, 0.35, 1.05], // Python
      [-1.85, 1.72, -0.35, 0.96], // Java
      [0.15, 1.55, 0.55, 1.04], // JavaScript
      [2.1, 1.48, 0.15, 1.1], // React
      [3.95, 1.05, -0.3, 0.94], // HTML
      [-3.35, -0.35, -0.25, 0.95], // CSS
      [-1.4, -0.05, 0.75, 1.02], // SQL
      [0.65, -0.25, -0.35, 0.92], // Git
      [2.65, -0.35, 0.55, 1.02], // GitHub
      [-2.35, -1.65, 0.25, 0.98], // NumPy
      [-0.35, -1.55, -0.2, 0.96], // Pandas
      [1.75, -1.62, 0.25, 1.04], // TensorFlow
    ];

    const clusterGroup = new THREE.Group();
    scene.add(clusterGroup);

    const nodes: SphereNode[] = items.map((item, idx) => {
      const tex = createTechSphereTexture(item, maxAniso);
      textures.push(tex);
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        map: tex,
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
        envMapIntensity: 0.72,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(sharedGeo, mat);
      const [bx, by, bz, baseScale] = layoutCoords[idx % layoutCoords.length];
      mesh.position.set(bx, by, bz);
      mesh.scale.setScalar(baseScale);
      mesh.rotation.y = 0;
      mesh.userData.techId = item.id;
      clusterGroup.add(mesh);

      const body: SphereBody = {
        x: bx,
        y: by,
        z: bz,
        vx: 0,
        vy: 0,
        vz: 0,
        homeX: bx,
        homeY: by,
        homeZ: bz,
        radius: 0.74 * baseScale,
      };

      return {
        item,
        mesh,
        material: mat,
        body,
        phase: idx * 0.78,
        baseScale,
        baseZ: bz,
      };
    });

    const bodies = nodes.map((n) => n.body);
    const interactables = nodes.map((n) => n.mesh);
    const raycaster = new THREE.Raycaster();
    const _planeZ0 = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const _pointerWorld = new THREE.Vector3(0, 0, 0);
    const _targetColor = new THREE.Color();
    const _white = new THREE.Color(0xffffff);
    const _dimmed = new THREE.Color(0x4b485b);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handle: FrameHandle = { rafId: 0, timerId: 0, disposed: false };
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const motionScale = reducedMotion ? 0.12 : 1;
      const cat = categoryRef.current;
      const activeId = activeIdRef.current;
      const hoveredId = hoveredIdRef.current;

      // Project mouse NDC cleanly onto z=0 plane in 3D world space for accurate magnetic repulsion
      let magnetX = 0;
      let magnetY = 0;
      if (pointerActiveRef.current) {
        raycaster.setFromCamera(pointerNdcRef.current, camera);
        if (raycaster.ray.intersectPlane(_planeZ0, _pointerWorld)) {
          magnetX = _pointerWorld.x;
          magnetY = _pointerWorld.y;
        }
      }

      // Update gentle home float positions + category depth before stepping magnetic spring physics
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isMatch = cat === 'all' || node.item.category === cat;
        const isSelected = node.item.id === activeId;
        const [bx, by] = layoutCoords[i % layoutCoords.length];

        node.body.homeX = bx + Math.cos(elapsed * 0.65 + node.phase) * 0.11 * motionScale;
        node.body.homeY = by + Math.sin(elapsed * 0.88 + node.phase) * 0.14 * motionScale;
        node.body.homeZ = node.baseZ + (isSelected ? 0.55 : isMatch ? 0.1 : -0.75);
      }

      // Step true magnetic repulsion & pairwise elastic collision separation
      stepTechSpherePhysics(bodies, {
        dt,
        pointer: {
          active: pointerActiveRef.current && !reducedMotion,
          x: magnetX,
          y: magnetY,
        },
        repelRadius: 4.8,
        repelStrength: 64.0,
        homeSpring: 5.2,
        damping: 0.88,
        maxDisplacement: 5.6,
      });

      // Animate visual magnetic pulse ring under hovered cursor
      const targetRingOpacity = pointerActiveRef.current && !reducedMotion ? 0.42 : 0;
      magnetRingMat.opacity = THREE.MathUtils.damp(magnetRingMat.opacity, targetRingOpacity, 8, dt);
      if (pointerActiveRef.current) {
        magnetRing.position.x = THREE.MathUtils.damp(magnetRing.position.x, magnetX, 16, dt);
        magnetRing.position.y = THREE.MathUtils.damp(magnetRing.position.y, magnetY, 16, dt);
        const pulse = 1 + Math.sin(elapsed * 5.2) * 0.12;
        magnetRing.scale.setScalar(pulse);
      }

      let activeNode: SphereNode | null = null;

      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        const isMatch = cat === 'all' || node.item.category === cat;
        const isSelected = node.item.id === activeId;
        const isHovered = node.item.id === hoveredId;

        if (isSelected) activeNode = node;

        node.mesh.position.set(node.body.x, node.body.y, node.body.z);

        const targetScale =
          node.baseScale * (isSelected ? 1.15 : isHovered ? 1.08 : isMatch ? 1.0 : 0.72);
        const nextScale = THREE.MathUtils.damp(node.mesh.scale.x, targetScale, 5.5, dt);
        node.mesh.scale.setScalar(nextScale);

        // Velocity-reactive tilt + gentle front-facing oscillation so emblems stay readable
        const velTiltY = THREE.MathUtils.clamp(node.body.vx * 0.06, -0.45, 0.45);
        const velTiltX = THREE.MathUtils.clamp(-node.body.vy * 0.05, -0.35, 0.35);
        const targetRotY = Math.sin(elapsed * 0.55 + node.phase) * 0.24 * motionScale + velTiltY;
        const targetRotX = Math.cos(elapsed * 0.45 + node.phase) * 0.09 * motionScale + velTiltX;
        node.mesh.rotation.y = THREE.MathUtils.damp(node.mesh.rotation.y, targetRotY, 5, dt);
        node.mesh.rotation.x = THREE.MathUtils.damp(node.mesh.rotation.x, targetRotX, 5, dt);

        _targetColor.copy(isMatch || isSelected ? _white : _dimmed);
        node.material.color.lerp(_targetColor, Math.min(1, dt * 6));
      }

      if (activeNode) {
        selectionRing.visible = true;
        selectionRing.position.set(
          THREE.MathUtils.damp(selectionRing.position.x, activeNode.mesh.position.x, 9, dt),
          THREE.MathUtils.damp(selectionRing.position.y, activeNode.mesh.position.y, 9, dt),
          THREE.MathUtils.damp(selectionRing.position.z, activeNode.mesh.position.z, 9, dt),
        );
        selectionRing.rotation.x = elapsed * 0.7 * motionScale + 0.5;
        selectionRing.rotation.y = elapsed * 0.5 * motionScale;
      } else {
        selectionRing.visible = false;
      }

      accentOrb.position.y = -2.35 + Math.sin(elapsed * 1.4) * 0.12 * motionScale;
      renderer.render(scene, camera);
    };

    const tick = () => {
      if (handle.disposed) return;
      if (!visibleRef.current) {
        lastTime = performance.now();
        handle.timerId = window.setTimeout(tick, 240);
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      renderFrame(dt);
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, handle, 85);
      } else {
        handle.rafId = window.requestAnimationFrame(tick);
      }
    };

    renderFrame(0.016);
    if (isSoftwareGl) {
      scheduleAfterDraw(renderer, tick, handle, 85);
    } else {
      handle.rafId = window.requestAnimationFrame(tick);
    }

    let lastRaycastAt = 0;
    const updatePointerFromEvent = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerNdcRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdcRef.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerActiveRef.current = true;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointerFromEvent(e);
      const now = performance.now();
      if (now - lastRaycastAt < 45) return;
      lastRaycastAt = now;
      raycaster.setFromCamera(pointerNdcRef.current, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      const hitId = hits[0]?.object.userData.techId as string | undefined;
      hoveredIdRef.current = hitId ?? null;
      renderer.domElement.style.cursor = hitId ? 'pointer' : 'crosshair';
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerFromEvent(e);
      raycaster.setFromCamera(pointerNdcRef.current, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      const hitId = hits[0]?.object.userData.techId as string | undefined;
      if (hitId) {
        onSelectRef.current(hitId);
      }
    };

    const onPointerLeave = () => {
      hoveredIdRef.current = null;
      pointerActiveRef.current = false;
    };

    const onResize = () => {
      if (!container || handle.disposed) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.position.z = w < 640 ? 14.2 : w < 1024 ? 11.4 : 10.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    onResize();

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelFrameHandle(handle);
      setFallbackActive(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    window.addEventListener('resize', onResize);

    return () => {
      handle.disposed = true;
      cancelFrameHandle(handle);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      window.removeEventListener('resize', onResize);
      envTarget.dispose();
      sharedGeo.dispose();
      selectionRingGeo.dispose();
      magnetRingGeo.dispose();
      accentOrbGeo.dispose();
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [items]);

  if (fallbackActive) {
    return (
      <div
        data-testid="tech-spheres-fallback"
        className="grid grid-cols-3 gap-3 p-6 sm:grid-cols-4 md:grid-cols-6"
      >
        {items.map((tech) => (
          <button
            key={tech.id}
            type="button"
            onClick={() => onSelectTech(tech.id)}
            className={`flex aspect-square flex-col items-center justify-center rounded-full border text-sm font-semibold transition-transform hover:scale-105 ${
              activeTechId === tech.id
                ? 'border-[#A855F7] bg-[#181524] text-white'
                : 'border-white/10 bg-[#0D0D12] text-zinc-300'
            }`}
          >
            <span>{tech.name}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="tech-spheres-canvas"
      className="h-[380px] w-full sm:h-[460px] lg:h-[520px]"
      aria-label="Interactive magnetic 3D floating technology spheres"
    />
  );
}
