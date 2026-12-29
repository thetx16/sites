import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const host = document.querySelector('#orb');
const canvas = document.querySelector('#essencia-orb');
if (!host || !canvas) throw new Error('Elemento 3D Essência não encontrado');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x141326, 0.055);

const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
camera.position.set(0, 0, 8.9);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.setClearColor(0x141326, 0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2.5));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;

const root = new THREE.Group();
scene.add(root);

const core = new THREE.Mesh(
  new THREE.SphereGeometry(1.05, 64, 64),
  new THREE.MeshPhysicalMaterial({
    color: 0xbca4ff,
    roughness: 0.24,
    metalness: 0.08,
    clearcoat: 0.7,
    clearcoatRoughness: 0.18,
    emissive: 0x3d2d82,
    emissiveIntensity: 0.32
  })
);
root.add(core);

const glow = new THREE.Mesh(
  new THREE.SphereGeometry(1.17, 48, 48),
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { glowColor: { value: new THREE.Color(0x9f86ff) } },
    vertexShader: 'varying vec3 vNormal; void main(){ vNormal=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: 'uniform vec3 glowColor; varying vec3 vNormal; void main(){ float fresnel=pow(1.0-max(dot(vNormal,vec3(0.0,0.0,1.0)),0.0),2.2); gl_FragColor=vec4(glowColor,fresnel*0.72); }'
  })
);
root.add(glow);

const orbitMaterial = new THREE.LineBasicMaterial({
  color: 0xb8a8ff,
  transparent: true,
  opacity: 0.36,
  blending: THREE.AdditiveBlending
});

const orbitGroup = new THREE.Group();
root.add(orbitGroup);

for (let i = 0; i < 9; i++) {
  const radius = 1.75 + i * 0.115;
  const points = [];
  for (let p = 0; p <= 192; p++) {
    const angle = p / 192 * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius * (0.68 + i * 0.012), 0));
  }
  const orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), orbitMaterial.clone());
  orbit.material.opacity = 0.25 + (i % 3) * 0.055;
  orbit.rotation.x = (i - 4) * 0.19;
  orbit.rotation.y = (i - 4) * 0.27;
  orbit.rotation.z = i * 0.37;
  orbitGroup.add(orbit);
}

const particleCount = window.innerWidth < 680 ? 1400 : 4200;
const particlePositions = new Float32Array(particleCount * 3);
const particleColors = new Float32Array(particleCount * 3);
const colorA = new THREE.Color(0x8f79ff);
const colorB = new THREE.Color(0xbaf8da);

for (let i = 0; i < particleCount; i++) {
  const radius = 1.38 + Math.pow(Math.random(), 0.72) * 1.95;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  const i3 = i * 3;
  particlePositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
  particlePositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
  particlePositions[i3 + 2] = radius * Math.cos(phi);
  const c = Math.random() > 0.82 ? colorB : colorA;
  particleColors[i3] = c.r;
  particleColors[i3 + 1] = c.g;
  particleColors[i3 + 2] = c.b;
}

const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
const particleMaterial = new THREE.PointsMaterial({
  size: window.innerWidth < 680 ? 0.022 : 0.014,
  vertexColors: true,
  transparent: true,
  opacity: 0.82,
  sizeAttenuation: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending
});
const particles = new THREE.Points(particleGeometry, particleMaterial);
root.scale.setScalar(window.innerWidth < 680 ? 0.82 : 1.08);
root.add(particles);

scene.add(new THREE.HemisphereLight(0xbbaaff, 0x17112a, 1.25));
const keyLight = new THREE.PointLight(0xdacfff, 22, 18);
keyLight.position.set(4, 3, 5);
scene.add(keyLight);
const rimLight = new THREE.PointLight(0x70e1c1, 12, 14);
rimLight.position.set(-4, -2, 3);
scene.add(rimLight);

const ringCount = 3;
const satellites = [];
for (let i = 0; i < ringCount; i++) {
  const satellite = new THREE.Mesh(
    new THREE.SphereGeometry(i === 0 ? 0.09 : 0.055, 18, 18),
    new THREE.MeshBasicMaterial({ color: i === 0 ? 0xaef8dc : 0xc3b1ff })
  );
  satellite.userData = { radius: 2.25 + i * 0.55, speed: 0.45 + i * 0.16, phase: i * 1.9, tilt: 0.4 + i * 0.25 };
  satellites.push(satellite);
  root.add(satellite);
}

const mouse = new THREE.Vector2();
const target = new THREE.Vector2();
host.addEventListener('pointermove', (event) => {
  const rect = host.getBoundingClientRect();
  target.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
  target.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.55;
}, { passive: true });
host.addEventListener('pointerleave', () => target.set(0, 0), { passive: true });

function resize() {
  const rect = host.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  renderer.setSize(rect.width, rect.height, false);
  camera.aspect = rect.width / rect.height;
  root.scale.setScalar(rect.width < 680 ? 0.78 : rect.width < 900 ? 0.96 : 1.08);
  camera.updateProjectionMatrix();
}

const resizeObserver = new ResizeObserver(resize);
resizeObserver.observe(host);
resize();

let previous = performance.now();
function animate(now) {
  const delta = Math.min((now - previous) / 1000, 0.04);
  previous = now;

  mouse.lerp(target, 0.045);
  root.rotation.y += (mouse.x - root.rotation.y) * 0.055;
  root.rotation.x += (-mouse.y - root.rotation.x) * 0.055;

  if (!reduceMotion) {
    root.rotation.z += delta * 0.025;
    particles.rotation.y -= delta * 0.045;
    particles.rotation.x += delta * 0.018;
    orbitGroup.rotation.z -= delta * 0.035;
    orbitGroup.rotation.y += delta * 0.018;
    glow.scale.setScalar(1 + Math.sin(now * 0.0014) * 0.018);

    satellites.forEach((satellite) => {
      const data = satellite.userData;
      const angle = now * 0.001 * data.speed + data.phase;
      satellite.position.set(
        Math.cos(angle) * data.radius,
        Math.sin(angle) * data.radius * data.tilt,
        Math.sin(angle * 0.72) * data.radius * 0.42
      );
    });
  }

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
