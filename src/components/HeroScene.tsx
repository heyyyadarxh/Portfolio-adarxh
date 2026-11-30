import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  cancelFrameHandle,
  createFabricBumpTexture,
  detectSoftwareGl,
  prefersReducedMotion,
  scheduleAfterDraw,
  type FrameHandle,
} from '../three/webglUtils';

export function HeroScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);
  const [fallbackActive, setFallbackActive] = useState(false);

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
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x050505, 0);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050505, 0.058);

    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 45);
    camera.position.set(0, 0.34, 6.55);
    camera.lookAt(0, 0.14, 0);

    // Mandatory studio environment reflection
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced warm key + dramatic purple/magenta/blue studio rim lighting
    const hemiLight = new THREE.HemisphereLight(0x9b87f5, 0x0e0618, 0.58);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 1.72);
    keyLight.position.set(2.8, 4.6, 4.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    // Signature intense violet back-rim lights illuminating shoulders, cap, and jawline
    const purpleRimLeft = new THREE.PointLight(0xa855f7, 42, 13, 1.65);
    purpleRimLeft.position.set(-2.35, 1.85, -1.35);
    scene.add(purpleRimLeft);

    const purpleRimRight = new THREE.PointLight(0xc084fc, 34, 13, 1.7);
    purpleRimRight.position.set(2.45, 1.45, -1.45);
    scene.add(purpleRimRight);

    const blueFillLight = new THREE.PointLight(0x3b82f6, 13, 13, 1.85);
    blueFillLight.position.set(3.2, -0.35, 2.3);
    scene.add(blueFillLight);

    const roseUnderGlow = new THREE.PointLight(0xd946ef, 18, 10, 1.8);
    roseUnderGlow.position.set(0, -0.25, -1.55);
    scene.add(roseUnderGlow);

    const disposables: {
      geometries: THREE.BufferGeometry[];
      materials: THREE.Material[];
      textures: THREE.Texture[];
    } = {
      geometries: [],
      materials: [],
      textures: [],
    };

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.materials.push(m);
      return m;
    };

    const fabricBump = createFabricBumpTexture();
    disposables.textures.push(fabricBump);

    // ---- 1. HIGH-DETAIL STYLIZED 3D DEVELOPER CHARACTER WITH SCULPTED STREETWEAR OUTFIT ----
    const characterRoot = new THREE.Group();
    characterRoot.position.set(0, -0.56, 0.25);
    scene.add(characterRoot);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.07, 0.02);
    characterRoot.add(headGroup);

    // Calibrated PBR material library for smooth studio render quality
    const skinMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xb97a57,
        roughness: 0.44,
        metalness: 0.02,
        clearcoat: 0.12,
        clearcoatRoughness: 0.58,
        sheen: 0.35,
        sheenColor: new THREE.Color(0xf6c2a8),
        sheenRoughness: 0.6,
      }),
    );

    const innerEarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x8f5539,
        roughness: 0.56,
        metalness: 0.02,
      }),
    );

    const innerTeeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x161522,
        roughness: 0.86,
        metalness: 0.02,
        sheen: 0.3,
        sheenColor: new THREE.Color(0x6d28d9),
        bumpMap: fabricBump,
        bumpScale: 0.012,
      }),
    );

    const hoodieFleeceMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x11101a,
        roughness: 0.78,
        metalness: 0.04,
        sheen: 0.55,
        sheenColor: new THREE.Color(0x9333ea),
        sheenRoughness: 0.55,
        bumpMap: fabricBump,
        bumpScale: 0.015,
      }),
    );

    const jacketShellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b0b12,
        roughness: 0.42,
        metalness: 0.14,
        clearcoat: 0.34,
        clearcoatRoughness: 0.44,
        sheen: 0.45,
        sheenColor: new THREE.Color(0xa855f7),
        bumpMap: fabricBump,
        bumpScale: 0.008,
      }),
    );

    const obsidianTrimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x08080e,
        roughness: 0.3,
        metalness: 0.28,
      }),
    );

    const capWhiteTopMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x191728,
        roughness: 0.62,
        metalness: 0.06,
        sheen: 0.5,
        sheenColor: new THREE.Color(0xc084fc),
        bumpMap: fabricBump,
        bumpScale: 0.013,
      }),
    );

    const violetTrimMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        roughness: 0.24,
        metalness: 0.72,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.72,
      }),
    );

    const silverHardwareMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xdbe2f0,
        roughness: 0.18,
        metalness: 0.92,
      }),
    );

    const darkHairBrowMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0b0a10,
        roughness: 0.58,
        metalness: 0.05,
      }),
    );

    const scleraMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf6f6fa,
        roughness: 0.16,
        metalness: 0.0,
      }),
    );

    const irisMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x151224,
        roughness: 0.06,
        metalness: 0.08,
        clearcoat: 1.0,
      }),
    );

    const teethMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4f2f8,
        roughness: 0.22,
        metalness: 0.02,
      }),
    );

    const arLensMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xd8b4fe,
        roughness: 0.05,
        metalness: 0.1,
        transparent: true,
        opacity: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
      }),
    );

    const emissiveLavenderMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xf5ebff,
        roughness: 0.14,
        metalness: 0.08,
        emissive: 0xc084fc,
        emissiveIntensity: 1.65,
      }),
    );

    // ===== SCULPTED ORGANIC DEVELOPER OUTFIT (HOODY + CONTOURED OPEN VARSITY JACKET + SLEEVES) =====
    // 1. Seamless Curved Torso Core (Inner Minimalist Graphic Tee)
    const torsoProfile = [
      new THREE.Vector2(0.0, -1.05),
      new THREE.Vector2(0.7, -1.05),
      new THREE.Vector2(0.76, -0.35),
      new THREE.Vector2(0.84, 0.16),
      new THREE.Vector2(0.79, 0.38),
      new THREE.Vector2(0.56, 0.54),
      new THREE.Vector2(0.28, 0.6),
    ];
    const innerTorsoGeo = trackGeo(new THREE.LatheGeometry(torsoProfile, 44));
    innerTorsoGeo.scale(1.06, 1.0, 0.64);
    const innerTorsoMesh = new THREE.Mesh(innerTorsoGeo, innerTeeMat);
    innerTorsoMesh.castShadow = !isSoftwareGl;
    innerTorsoMesh.receiveShadow = !isSoftwareGl;
    characterRoot.add(innerTorsoMesh);

    // Minimalist violet geometric monogram bars on inner tee chest
    const chestLogoGroup = new THREE.Group();
    chestLogoGroup.position.set(0, 0.18, 0.535);
    const barGeoA = trackGeo(new THREE.BoxGeometry(0.11, 0.018, 0.012));
    const barGeoB = trackGeo(new THREE.BoxGeometry(0.075, 0.018, 0.012));
    const bar1 = new THREE.Mesh(barGeoA, violetTrimMat);
    bar1.position.set(0, 0.036, 0);
    const bar2 = new THREE.Mesh(barGeoB, emissiveLavenderMat);
    bar2.position.set(0, 0, 0);
    const bar3 = new THREE.Mesh(barGeoA, violetTrimMat);
    bar3.position.set(0, -0.036, 0);
    chestLogoGroup.add(bar1, bar2, bar3);
    characterRoot.add(chestLogoGroup);

    // Crew-neck ribbed collar around base of neck
    const teeCollarGeo = trackGeo(new THREE.TorusGeometry(0.265, 0.038, 14, 36));
    const teeCollar = new THREE.Mesh(teeCollarGeo, obsidianTrimMat);
    teeCollar.rotation.x = Math.PI / 2 + 0.16;
    teeCollar.position.set(0, 0.57, 0.035);
    characterRoot.add(teeCollar);

    // 2. Contoured Open Techwear Jacket Wrapping Smoothly Around the Torso (Curved Lathe Arcs)
    // Right jacket half (from +18 deg around back to +180 deg) & Left jacket half (mirror)
    const jacketProfile = [
      new THREE.Vector2(0.74, -1.04),
      new THREE.Vector2(0.81, -0.34),
      new THREE.Vector2(0.89, 0.16),
      new THREE.Vector2(0.83, 0.4),
      new THREE.Vector2(0.58, 0.56),
      new THREE.Vector2(0.32, 0.6),
    ];
    // Open front gap centered on +Z (theta = 0 in LatheGeometry is +X, +Z is -PI/2 or PI/2;
    // in Three.js LatheGeometry: x = r * sin(phi), z = r * cos(phi), so phi = 0 is +Z front!)
    const frontGap = 0.27; // clean open V-strip exposing the inner crew-neck tee
    const jacketShellGeo = trackGeo(
      new THREE.LatheGeometry(jacketProfile, 44, frontGap, Math.PI * 2 - frontGap * 2),
    );
    jacketShellGeo.scale(1.07, 1.0, 0.665);
    const jacketShellMesh = new THREE.Mesh(jacketShellGeo, jacketShellMat);
    jacketShellMesh.castShadow = !isSoftwareGl;
    jacketShellMesh.receiveShadow = !isSoftwareGl;
    characterRoot.add(jacketShellMesh);

    // Smooth curved lapel trim + metallic zipper tracks hugging the contoured open front
    for (const side of [-1, 1]) {
      const lapelCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.22, -1.0, 0.475),
        new THREE.Vector3(side * 0.245, -0.32, 0.53),
        new THREE.Vector3(side * 0.255, 0.16, 0.575),
        new THREE.Vector3(side * 0.22, 0.44, 0.49),
        new THREE.Vector3(side * 0.19, 0.57, 0.26),
      ]);
      const lapelBeadGeo = trackGeo(new THREE.TubeGeometry(lapelCurve, 28, 0.022, 10, false));
      const lapelBead = new THREE.Mesh(lapelBeadGeo, obsidianTrimMat);
      characterRoot.add(lapelBead);

      // Sleek silver metallic zipper edge running parallel along lapel
      const zipCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.2, -0.96, 0.485),
        new THREE.Vector3(side * 0.225, -0.3, 0.542),
        new THREE.Vector3(side * 0.235, 0.16, 0.585),
        new THREE.Vector3(side * 0.205, 0.43, 0.5),
      ]);
      const zipGeo = trackGeo(new THREE.TubeGeometry(zipCurve, 24, 0.0085, 8, false));
      const zipMesh = new THREE.Mesh(zipGeo, silverHardwareMat);
      characterRoot.add(zipMesh);

      // Curved violet chest seam piping following the contoured chest slope
      const seamCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.27, 0.22, 0.565),
        new THREE.Vector3(side * 0.52, 0.2, 0.485),
        new THREE.Vector3(side * 0.78, 0.16, 0.31),
      ]);
      const seamGeo = trackGeo(new THREE.TubeGeometry(seamCurve, 18, 0.009, 8, false));
      const seamMesh = new THREE.Mesh(seamGeo, violetTrimMat);
      characterRoot.add(seamMesh);
    }

    // Subtle metallic zipper pull tab on left lapel
    const zipPullGeo = trackGeo(new THREE.CapsuleGeometry(0.015, 0.045, 6, 10));
    const zipPull = new THREE.Mesh(zipPullGeo, violetTrimMat);
    zipPull.position.set(0.228, 0.28, 0.582);
    characterRoot.add(zipPull);

    // 3. Sculpted Folded Hoodie Collar + Organic Sloping Raglan Shoulders & Curved Sleeves
    const hoodCollarGeo = trackGeo(new THREE.TorusGeometry(0.39, 0.125, 18, 44, Math.PI * 1.42));
    const hoodCollar = new THREE.Mesh(hoodCollarGeo, hoodieFleeceMat);
    hoodCollar.rotation.x = Math.PI / 2 + 0.14;
    hoodCollar.rotation.z = -Math.PI * 0.21;
    hoodCollar.position.set(0, 0.585, -0.04);
    characterRoot.add(hoodCollar);

    // Sculpted Curved Drawstrings draped naturally over the chest curve
    for (const side of [-1, 1]) {
      const cordCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.155, 0.55, 0.29),
        new THREE.Vector3(side * 0.165, 0.34, 0.535),
        new THREE.Vector3(side * 0.145, 0.07, 0.585),
      ]);
      const cordGeo = trackGeo(new THREE.TubeGeometry(cordCurve, 18, 0.012, 8, false));
      const cordMesh = new THREE.Mesh(cordGeo, obsidianTrimMat);
      characterRoot.add(cordMesh);

      const agletGeo = trackGeo(new THREE.CylinderGeometry(0.016, 0.014, 0.058, 12));
      const aglet = new THREE.Mesh(agletGeo, silverHardwareMat);
      aglet.position.set(side * 0.145, 0.03, 0.586);
      characterRoot.add(aglet);
    }

    // Smooth continuous organic shoulders & sloping sleeves (NO detached ball-joint spheres!)
    for (const side of [-1, 1]) {
      const armCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.52, 0.36, -0.02),
        new THREE.Vector3(side * 0.87, 0.25, 0.0),
        new THREE.Vector3(side * 1.07, -0.18, 0.04),
        new THREE.Vector3(side * 1.18, -0.74, 0.08),
        new THREE.Vector3(side * 1.24, -1.16, 0.1),
      ]);
      const armGeo = trackGeo(new THREE.TubeGeometry(armCurve, 36, 0.255, 22, false));
      const armMesh = new THREE.Mesh(armGeo, hoodieFleeceMat);
      armMesh.castShadow = !isSoftwareGl;
      armMesh.receiveShadow = !isSoftwareGl;
      characterRoot.add(armMesh);

      // Subtle glossy shoulder armor/raglan yoke cap blended smoothly into shoulder curve
      const yokeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.44, 0.48, 0.02),
        new THREE.Vector3(side * 0.78, 0.36, 0.02),
        new THREE.Vector3(side * 0.99, 0.08, 0.04),
      ]);
      const yokeGeo = trackGeo(new THREE.TubeGeometry(yokeCurve, 20, 0.23, 18, false));
      const yokeMesh = new THREE.Mesh(yokeGeo, jacketShellMat);
      characterRoot.add(yokeMesh);

      // Sleek lavender techwear armband accent stripe around upper sleeve
      const stripeGeo = trackGeo(new THREE.TorusGeometry(0.262, 0.015, 10, 28));
      const stripe = new THREE.Mesh(stripeGeo, violetTrimMat);
      stripe.position.set(side * 1.09, -0.25, 0.048);
      stripe.rotation.x = Math.PI / 2 - 0.08;
      stripe.rotation.y = side * 0.24;
      characterRoot.add(stripe);
    }

    // 4. Studio Over-Ear Headphones Rested Stylishly Around the Neck / Hoodie Collar
    const neckBandGeo = trackGeo(new THREE.TorusGeometry(0.365, 0.036, 14, 36, Math.PI * 1.22));
    const neckBand = new THREE.Mesh(neckBandGeo, obsidianTrimMat);
    neckBand.rotation.x = Math.PI / 2 + 0.36;
    neckBand.rotation.z = -Math.PI * 0.11;
    neckBand.position.set(0, 0.56, 0.06);
    characterRoot.add(neckBand);

    const earCupShellGeo = trackGeo(new THREE.CylinderGeometry(0.145, 0.128, 0.085, 24));
    const earCupPadGeo = trackGeo(new THREE.TorusGeometry(0.122, 0.038, 12, 24));
    const earCupRingGeo = trackGeo(new THREE.TorusGeometry(0.1, 0.012, 10, 28));

    for (const side of [-1, 1]) {
      const cupGroup = new THREE.Group();
      cupGroup.position.set(side * 0.355, 0.44, 0.32);
      cupGroup.rotation.set(0.38, side * -0.45, side * -0.28);

      const shell = new THREE.Mesh(earCupShellGeo, jacketShellMat);
      shell.rotation.z = Math.PI / 2;
      cupGroup.add(shell);

      const pad = new THREE.Mesh(earCupPadGeo, obsidianTrimMat);
      pad.rotation.y = Math.PI / 2;
      pad.position.x = -side * 0.042;
      cupGroup.add(pad);

      const ledRing = new THREE.Mesh(earCupRingGeo, emissiveLavenderMat);
      ledRing.rotation.y = Math.PI / 2;
      ledRing.position.x = side * 0.045;
      cupGroup.add(ledRing);

      characterRoot.add(cupGroup);
    }

    // ===== SCULPTED STYLIZED HEAD, EXPRESSIVE FACE, EARS, SLEEK GLASSES & SEAMLESS CAP =====
    // Smooth Neck Column
    const neckGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.225, 0.38, 28));
    const neckMesh = new THREE.Mesh(neckGeo, skinMat);
    neckMesh.position.set(0, 0.72, 0.01);
    characterRoot.add(neckMesh);

    // Sculpted Organic Head Silhouette (Smooth Jawline, Cheeks & Rounded Forehead)
    const headProfile = [
      new THREE.Vector2(0.0, -0.55),
      new THREE.Vector2(0.21, -0.53),
      new THREE.Vector2(0.39, -0.42),
      new THREE.Vector2(0.495, -0.21),
      new THREE.Vector2(0.53, 0.03),
      new THREE.Vector2(0.515, 0.27),
      new THREE.Vector2(0.42, 0.47),
      new THREE.Vector2(0.23, 0.57),
      new THREE.Vector2(0.0, 0.59),
    ];
    const headGeo = trackGeo(new THREE.LatheGeometry(headProfile, 44));
    headGeo.scale(0.96, 1.01, 0.96);
    const headMesh = new THREE.Mesh(headGeo, skinMat);
    headMesh.castShadow = !isSoftwareGl;
    headGroup.add(headMesh);

    // Detailed Stylized Ears with Inner Recess (Visible & Cleanly Framed)
    const earOuterGeo = trackGeo(new THREE.SphereGeometry(0.135, 22, 18));
    earOuterGeo.scale(0.52, 1.12, 0.78);
    const earInnerGeo = trackGeo(new THREE.SphereGeometry(0.088, 16, 14));
    earInnerGeo.scale(0.42, 0.95, 0.55);

    for (const side of [-1, 1]) {
      const earOuter = new THREE.Mesh(earOuterGeo, skinMat);
      earOuter.position.set(side * 0.515, -0.025, -0.035);
      earOuter.rotation.y = side * -0.18;
      headGroup.add(earOuter);

      const earInner = new THREE.Mesh(earInnerGeo, innerEarMat);
      earInner.position.set(side * 0.528, -0.025, -0.005);
      earInner.rotation.y = side * -0.18;
      headGroup.add(earInner);
    }

    // Subtle Sideburns / Hair Framing the Temples Beneath the Cap
    const sideHairGeo = trackGeo(new THREE.CapsuleGeometry(0.048, 0.14, 8, 12));
    for (const side of [-1, 1]) {
      const sideHair = new THREE.Mesh(sideHairGeo, darkHairBrowMat);
      sideHair.position.set(side * 0.475, 0.11, 0.05);
      sideHair.rotation.z = side * 0.12;
      headGroup.add(sideHair);
    }

    // Soft Sculpted Stylized Nose
    const noseGeo = trackGeo(new THREE.SphereGeometry(0.068, 20, 16));
    noseGeo.scale(1.08, 0.88, 0.98);
    const noseMesh = new THREE.Mesh(noseGeo, skinMat);
    noseMesh.position.set(0, -0.065, 0.51);
    headGroup.add(noseMesh);

    // Expressive Relaxed Eyes with Sculpted Upper Eyelids (Confident Stylized Expression)
    const eyeWhiteGeo = trackGeo(new THREE.SphereGeometry(0.09, 22, 16));
    eyeWhiteGeo.scale(1.18, 0.82, 0.62);
    const irisGeo = trackGeo(new THREE.SphereGeometry(0.05, 18, 14));
    irisGeo.scale(1.0, 1.0, 0.55);
    const catchlightGeo = trackGeo(new THREE.SphereGeometry(0.015, 10, 10));
    const eyelidGeo = trackGeo(
      new THREE.SphereGeometry(0.098, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.46),
    );
    eyelidGeo.scale(1.2, 0.88, 0.72);
    const browGeo = trackGeo(new THREE.CapsuleGeometry(0.026, 0.155, 8, 12));

    for (const side of [-1, 1]) {
      const eyeWhite = new THREE.Mesh(eyeWhiteGeo, scleraMat);
      eyeWhite.position.set(side * 0.18, 0.045, 0.455);
      headGroup.add(eyeWhite);

      const iris = new THREE.Mesh(irisGeo, irisMat);
      iris.position.set(side * 0.18, 0.04, 0.498);
      headGroup.add(iris);

      const glint = new THREE.Mesh(catchlightGeo, teethMat);
      glint.position.set(side * 0.18 + 0.018, 0.062, 0.522);
      headGroup.add(glint);

      // Sculpted warm upper eyelid creating relaxed confident Pixar-style gaze
      const eyelid = new THREE.Mesh(eyelidGeo, skinMat);
      eyelid.position.set(side * 0.18, 0.058, 0.456);
      eyelid.rotation.x = 0.24;
      eyelid.rotation.z = side * -0.08;
      headGroup.add(eyelid);

      const brow = new THREE.Mesh(browGeo, darkHairBrowMat);
      brow.position.set(side * 0.185, 0.168, 0.478);
      brow.rotation.z = Math.PI / 2 - side * 0.07;
      headGroup.add(brow);
    }

    // Confident Stylized Grin (Sculpted Recessed Smile Cavity + Smooth Teeth)
    const smileOuterGeo = trackGeo(new THREE.CapsuleGeometry(0.056, 0.21, 10, 18));
    smileOuterGeo.scale(1.0, 1.0, 0.48);
    const smileOuter = new THREE.Mesh(smileOuterGeo, innerEarMat);
    smileOuter.rotation.z = Math.PI / 2 + 0.05;
    smileOuter.position.set(0, -0.235, 0.462);
    headGroup.add(smileOuter);

    const teethGeo = trackGeo(new THREE.CapsuleGeometry(0.042, 0.19, 10, 16));
    teethGeo.scale(1.0, 1.0, 0.46);
    const teethMesh = new THREE.Mesh(teethGeo, teethMat);
    teethMesh.rotation.z = Math.PI / 2 + 0.05;
    teethMesh.position.set(0, -0.233, 0.474);
    headGroup.add(teethMesh);

    // Ultra-Sleek Thin Architectural Glasses (Refined Proportions + Faint Violet AR Glint)
    const frameRimGeo = trackGeo(new THREE.TorusGeometry(0.128, 0.011, 12, 36));
    const lensDiscGeo = trackGeo(new THREE.CircleGeometry(0.12, 28));
    const templeArmGeo = trackGeo(new THREE.BoxGeometry(0.013, 0.015, 0.42));

    for (const side of [-1, 1]) {
      const rim = new THREE.Mesh(frameRimGeo, obsidianTrimMat);
      rim.scale.set(1.22, 0.84, 1);
      rim.position.set(side * 0.19, 0.042, 0.535);
      rim.rotation.y = side * 0.14;
      headGroup.add(rim);

      const lens = new THREE.Mesh(lensDiscGeo, arLensMat);
      lens.scale.set(1.22, 0.84, 1);
      lens.position.set(side * 0.19, 0.042, 0.534);
      lens.rotation.y = side * 0.14;
      headGroup.add(lens);

      const arm = new THREE.Mesh(templeArmGeo, obsidianTrimMat);
      arm.position.set(side * 0.365, 0.055, 0.34);
      arm.rotation.y = side * -0.17;
      headGroup.add(arm);

      const arLed = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.022, 0.01, 0.014)),
        emissiveLavenderMat,
      );
      arLed.position.set(side * 0.335, 0.072, 0.515);
      headGroup.add(arLed);
    }

    const bridgeGeo = trackGeo(new THREE.CylinderGeometry(0.009, 0.009, 0.095, 10));
    const bridge = new THREE.Mesh(bridgeGeo, silverHardwareMat);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(0, 0.064, 0.545);
    headGroup.add(bridge);

    // Seamless Sculpted Developer Cap (Zero Forehead Clipping — Clean Crown + Curved Visor + Band)
    const capCrownGeo = trackGeo(
      new THREE.SphereGeometry(0.558, 44, 28, 0, Math.PI * 2, 0, Math.PI * 0.54),
    );
    capCrownGeo.scale(0.96, 0.99, 0.985);
    const capCrown = new THREE.Mesh(capCrownGeo, capWhiteTopMat);
    capCrown.position.set(0, 0.175, -0.005);
    capCrown.rotation.x = -0.075;
    capCrown.castShadow = !isSoftwareGl;
    headGroup.add(capCrown);

    // Crisp Dark Sweatband Rim Sealing Cap Edge Cleanly Against Forehead
    const capBandGeo = trackGeo(new THREE.TorusGeometry(0.532, 0.03, 14, 44));
    const capBand = new THREE.Mesh(capBandGeo, obsidianTrimMat);
    capBand.rotation.x = Math.PI / 2 - 0.075;
    capBand.position.set(0, 0.215, 0.0);
    headGroup.add(capBand);

    // Cap Top Button
    const capBtnGeo = trackGeo(new THREE.SphereGeometry(0.036, 14, 10));
    capBtnGeo.scale(1, 0.55, 1);
    const capBtn = new THREE.Mesh(capBtnGeo, violetTrimMat);
    capBtn.position.set(0, 0.725, -0.05);
    headGroup.add(capBtn);

    // Subtle Metallic Front Diamond Emblem on Cap Crown
    const capCrestGeo = trackGeo(new THREE.OctahedronGeometry(0.044, 0));
    capCrestGeo.scale(1.15, 0.85, 0.3);
    const capCrest = new THREE.Mesh(capCrestGeo, violetTrimMat);
    capCrest.position.set(0, 0.42, 0.485);
    capCrest.rotation.x = -0.34;
    headGroup.add(capCrest);

    // Smooth Curved Forward Cap Visor (Seamless Matte Obsidian Brim)
    const brimShape = new THREE.Shape();
    brimShape.moveTo(-0.46, 0.0);
    brimShape.quadraticCurveTo(0, 0.5, 0.46, 0.0);
    brimShape.quadraticCurveTo(0, 0.14, -0.46, 0.0);
    const brimGeo = trackGeo(
      new THREE.ExtrudeGeometry(brimShape, {
        depth: 0.034,
        bevelEnabled: true,
        bevelThickness: 0.014,
        bevelSize: 0.014,
        bevelSegments: 4,
      }),
    );
    const brimMesh = new THREE.Mesh(brimGeo, obsidianTrimMat);
    brimMesh.rotation.x = Math.PI / 2 - 0.09;
    brimMesh.position.set(0, 0.255, 0.345);
    headGroup.add(brimMesh);

    // ---- 2. DARK ABSTRACT SCULPTURAL RIBBONS (REFINED ATMOSPHERIC DEPTH) ----
    const ribbonsGroup = new THREE.Group();
    ribbonsGroup.position.set(0, 0.05, -2.25);
    scene.add(ribbonsGroup);

    const ribbonMatA = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x090812,
        roughness: 0.28,
        metalness: 0.75,
        clearcoat: 0.9,
        clearcoatRoughness: 0.16,
        iridescence: 0.85,
        iridescenceIOR: 1.45,
        emissive: 0x3b0764,
        emissiveIntensity: 0.24,
      }),
    );

    const ribbonMatB = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x070b15,
        roughness: 0.3,
        metalness: 0.7,
        clearcoat: 0.8,
        iridescence: 0.7,
        emissive: 0x172554,
        emissiveIntensity: 0.26,
      }),
    );

    const curveA = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.3, -1.7, -1.2),
      new THREE.Vector3(-1.8, -0.7, -0.4),
      new THREE.Vector3(0.0, 0.55, -0.7),
      new THREE.Vector3(1.9, -0.25, -0.2),
      new THREE.Vector3(4.3, 1.35, -1.4),
    ]);
    const ribbonGeoA = trackGeo(new THREE.TubeGeometry(curveA, 72, 0.15, 14, false));
    ribbonGeoA.scale(1, 1.65, 0.22);
    const ribbonMeshA = new THREE.Mesh(ribbonGeoA, ribbonMatA);
    ribbonsGroup.add(ribbonMeshA);

    const curveB = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.4, 1.4, -1.6),
      new THREE.Vector3(-1.5, 0.4, -0.9),
      new THREE.Vector3(0.35, -0.85, -0.6),
      new THREE.Vector3(2.3, 0.2, -0.9),
      new THREE.Vector3(4.5, -1.6, -1.7),
    ]);
    const ribbonGeoB = trackGeo(new THREE.TubeGeometry(curveB, 72, 0.125, 12, false));
    ribbonGeoB.scale(1, 1.55, 0.22);
    const ribbonMeshB = new THREE.Mesh(ribbonGeoB, ribbonMatB);
    ribbonsGroup.add(ribbonMeshB);

    // Slender architectural halo arc framing the developer silhouette
    const haloRingGeo = trackGeo(new THREE.TorusGeometry(1.62, 0.013, 12, 72));
    const haloRing = new THREE.Mesh(haloRingGeo, violetTrimMat);
    haloRing.position.set(0, 0.54, -0.45);
    haloRing.rotation.set(0.32, -0.24, 0.2);
    ribbonsGroup.add(haloRing);

    // ---- 3. FLOATING INTERACTIVE ACCENT OBJECTS ----
    const floatersGroup = new THREE.Group();
    scene.add(floatersGroup);

    const orbGeo = trackGeo(new THREE.SphereGeometry(0.14, 28, 28));
    const orbMesh = new THREE.Mesh(orbGeo, emissiveLavenderMat);
    orbMesh.position.set(-0.96, 1.52, 0.25);
    floatersGroup.add(orbMesh);

    const polyMatBlue = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x60a5fa,
        roughness: 0.16,
        metalness: 0.85,
        clearcoat: 0.9,
        emissive: 0x1d4ed8,
        emissiveIntensity: 0.28,
      }),
    );
    const polyMatRose = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xf472b6,
        roughness: 0.2,
        metalness: 0.8,
        clearcoat: 0.9,
        emissive: 0x9d174d,
        emissiveIntensity: 0.24,
      }),
    );

    const octaGeo = trackGeo(new THREE.OctahedronGeometry(0.145, 0));
    const octaMesh = new THREE.Mesh(octaGeo, polyMatBlue);
    octaMesh.position.set(1.16, 1.18, 0.2);
    floatersGroup.add(octaMesh);

    const icoGeo = trackGeo(new THREE.IcosahedronGeometry(0.115, 0));
    const icoMesh = new THREE.Mesh(icoGeo, polyMatRose);
    icoMesh.position.set(1.42, -0.18, 0.35);
    floatersGroup.add(icoMesh);

    // Subtle background dust nodes via InstancedMesh
    const starCount = 36;
    const starGeo = trackGeo(new THREE.OctahedronGeometry(0.024, 0));
    const starMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0xd8b4fe,
        transparent: true,
        opacity: 0.55,
      }),
    );
    const starMesh = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < starCount; i++) {
      const angle = (i / starCount) * Math.PI * 2;
      const radius = 2.6 + (i % 5) * 0.65;
      dummy.position.set(
        Math.cos(angle) * radius,
        ((i * 0.73) % 3.8) - 1.7,
        -2.6 - (i % 4) * 0.8,
      );
      dummy.scale.setScalar(0.65 + (i % 4) * 0.22);
      dummy.updateMatrix();
      starMesh.setMatrixAt(i, dummy.matrix);
    }
    starMesh.computeBoundingSphere();
    scene.add(starMesh);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handle: FrameHandle = { rafId: 0, timerId: 0, disposed: false };
    let lastTime = performance.now();
    let elapsed = 0;

    const renderFrame = (dt: number) => {
      elapsed += dt;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const motionScale = reducedMotion ? 0.15 : 1;

      // Expressive gaze & subtle head tilt following cursor
      headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, px * 0.42, 4.5, dt);
      headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, -py * 0.22, 4.5, dt);
      headGroup.rotation.z = THREE.MathUtils.damp(headGroup.rotation.z, -px * 0.06, 3.5, dt);

      characterRoot.rotation.y = THREE.MathUtils.damp(characterRoot.rotation.y, px * 0.15, 3.0, dt);
      characterRoot.position.y = -0.56 + Math.sin(elapsed * 1.15) * 0.05 * motionScale;

      ribbonsGroup.rotation.y = THREE.MathUtils.damp(ribbonsGroup.rotation.y, -px * 0.12, 2.4, dt);
      ribbonsGroup.rotation.z = Math.sin(elapsed * 0.42) * 0.04 * motionScale;
      haloRing.rotation.z = 0.2 + elapsed * 0.12 * motionScale;

      orbMesh.position.y = 1.52 + Math.sin(elapsed * 1.55) * 0.085 * motionScale;
      orbMesh.position.x = THREE.MathUtils.damp(orbMesh.position.x, -0.96 + px * 0.14, 3.0, dt);

      octaMesh.position.y = 1.18 + Math.cos(elapsed * 1.35) * 0.095 * motionScale;
      octaMesh.rotation.y = elapsed * 0.65 * motionScale;
      octaMesh.rotation.x = elapsed * 0.45 * motionScale;

      icoMesh.position.y = -0.18 + Math.sin(elapsed * 1.7 + 1.4) * 0.085 * motionScale;
      icoMesh.rotation.y = -elapsed * 0.55 * motionScale;

      starMesh.rotation.y = elapsed * 0.03 * motionScale;

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (handle.disposed) return;
      if (!visibleRef.current) {
        lastTime = performance.now();
        handle.timerId = window.setTimeout(tick, 220);
        return;
      }
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.08);
      lastTime = now;
      renderFrame(dt);
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, handle, 90);
      } else {
        handle.rafId = window.requestAnimationFrame(tick);
      }
    };

    renderFrame(0.016);
    if (!reducedMotion) {
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, handle, 90);
      } else {
        handle.rafId = window.requestAnimationFrame(tick);
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      pointerRef.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      pointerRef.current.y = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onResize = () => {
      if (!container || handle.disposed) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const onContextLost = (event: Event) => {
      event.preventDefault();
      cancelFrameHandle(handle);
      setFallbackActive(true);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    return () => {
      handle.disposed = true;
      cancelFrameHandle(handle);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      envTarget.dispose();
      disposables.geometries.forEach((g) => g.dispose());
      disposables.materials.forEach((m) => m.dispose());
      disposables.textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (fallbackActive) {
    return (
      <div
        className="absolute inset-0 flex items-center justify-center bg-[#050505]"
        data-testid="hero-3d-fallback"
      >
        <div className="h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.34),rgba(59,130,246,0.12)_55%,transparent_75%)]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-canvas"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
