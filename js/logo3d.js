// js/logo3d.js
document.addEventListener('DOMContentLoaded', () => {
    const logoMountPoints = document.querySelectorAll('.logo-mount-point');
    if (logoMountPoints.length === 0) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Inject necessary CSS for the 3D brand mark
    // Design rules (LOGO_DESIGN_REQUIREMENTS.md):
    // 1. Continuous "dotsat" on one baseline
    // 2. Lowercase, visually muted "s"
    // 3. Strong visual focus on "at" and exponent "7"
    const style = document.createElement('style');
    style.textContent = `
        .logo-mount-point {
            width: 210px;
            height: 64px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            margin-right: 0.5rem;
            flex-shrink: 0;
        }

        .logo-mount-point.footer-logo {
            width: 260px;
            height: 88px;
            margin-bottom: 0.75rem;
        }

        .dotsat-3d-logo-container {
            position: absolute;
            width: 1360px;
            height: 460px;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%) scale(0.155);
            pointer-events: none;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: flex-start;
            transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .group:hover .dotsat-3d-logo-container:not(.footer-container) {
            transform: translate(-50%, -50%) scale(0.162);
        }

        .logo-mount-point.footer-logo .dotsat-3d-logo-container {
            transform: translate(-50%, -50%) scale(0.195);
        }

        .group:hover .logo-mount-point.footer-logo .dotsat-3d-logo-container {
            transform: translate(-50%, -50%) scale(0.202);
        }

        .logo-3d-wrapper {
            position: relative;
            width: 460px;
            height: 460px;
            flex-shrink: 0;
        }

        .logo-text-overlay {
            position: relative;
            z-index: 10;
            display: flex;
            align-items: baseline;
            pointer-events: none;
            font-size: 6.5rem;
            user-select: none;
            font-family: 'Outfit', 'DM Sans', sans-serif;
            margin-left: 16px;
            line-height: 1;
        }

        .logo-text-overlay .text-dot {
            font-weight: 500;
            color: #22d3ee;
            letter-spacing: -0.02em;
        }

        /* Unified bold lowercase 'sat' */
        .logo-text-overlay .text-s,
        .logo-text-overlay .text-at {
            font-weight: 800;
            color: #ffffff;
            letter-spacing: -0.025em;
            text-shadow: 0 4px 20px rgba(147, 51, 234, 0.45);
            text-transform: lowercase;
        }

        /* Exponent '7' (Power of 7) */
        .logo-text-overlay .text-7 {
            font-weight: 900;
            color: #fb923c;
            font-size: 0.85em;
            transform: translateY(-0.48em) translateX(6px);
            text-shadow: 0 4px 18px rgba(249, 115, 22, 0.65);
        }

        .logo-canvas-layer {
            position: absolute;
            width: 100%;
            height: 100%;
            z-index: 1;
            left: 0;
            top: 0;
        }

        .logo-labels-layer {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 5;
            pointer-events: none;
        }

        .logo-satellite-label {
            position: absolute;
            color: rgba(251, 146, 60, 0.92);
            font-family: 'Outfit', sans-serif;
            font-size: 0.78rem;
            font-weight: 800;
            pointer-events: none;
            transition: opacity 0.2s ease;
            will-change: transform, opacity;
        }
    `;
    document.head.appendChild(style);

    const activeInstances = [];
    const clock = typeof THREE !== 'undefined' ? new THREE.Clock() : null;

    if (typeof THREE === 'undefined') {
        // Graceful text fallback if WebGL/Three.js fails to load
        logoMountPoints.forEach(mountPoint => {
            mountPoint.innerHTML = `
                <span translate="no" class="font-display text-2xl tracking-tight inline-flex items-baseline">
                    <span class="font-medium text-cyan-400">dot</span><span class="font-extrabold text-white">sat</span><span class="font-black text-orange-400 text-lg -translate-y-2 ml-0.5">7</span>
                </span>
            `;
        });
        return;
    }

    let sharedTargetX = 0;
    let sharedTargetY = 0;

    if (!prefersReducedMotion) {
        document.addEventListener('mousemove', (event) => {
            const mouseX = (event.clientX - window.innerWidth / 2) * 0.0008;
            const mouseY = (event.clientY - window.innerHeight / 2) * 0.0008;
            sharedTargetX = mouseX * 0.45;
            sharedTargetY = mouseY * 0.45;
        }, { passive: true });
    }

    logoMountPoints.forEach(mountPoint => {
        mountPoint.setAttribute('aria-hidden', 'true');

        const container = document.createElement('div');
        container.className = 'dotsat-3d-logo-container';
        if (mountPoint.classList.contains('footer-logo')) {
            container.classList.add('footer-container');
        }

        const wrapper3D = document.createElement('div');
        wrapper3D.className = 'logo-3d-wrapper';

        const canvasLayer = document.createElement('div');
        canvasLayer.className = 'logo-canvas-layer';

        const labelsLayer = document.createElement('div');
        labelsLayer.className = 'logo-labels-layer';

        const textOverlay = document.createElement('div');
        textOverlay.className = 'logo-text-overlay';
        textOverlay.setAttribute('translate', 'no');
        textOverlay.innerHTML = `<span class="text-dot">dot</span><span class="text-s">s</span><span class="text-at">at</span><span class="text-7">7</span>`;

        wrapper3D.appendChild(canvasLayer);
        wrapper3D.appendChild(labelsLayer);
        container.appendChild(wrapper3D);
        container.appendChild(textOverlay);
        mountPoint.appendChild(container);

        // Three.js Scene
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.z = 5;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
        } catch (err) {
            return;
        }
        renderer.setSize(460, 460);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        canvasLayer.appendChild(renderer.domElement);

        // Neural Core Particles
        const particlesCount = 900;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3);

        const colorPurple = new THREE.Color('#a855f7');
        const colorCyan = new THREE.Color('#22d3ee');

        for (let i = 0; i < particlesCount * 3; i += 3) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const radius = 1.6 + (Math.random() * 0.28);

            positions[i] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i + 2] = radius * Math.cos(phi);

            const mixedColor = colorPurple.clone().lerp(colorCyan, Math.random());
            colors[i] = mixedColor.r;
            colors[i + 1] = mixedColor.g;
            colors[i + 2] = mixedColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.036,
            vertexColors: true,
            transparent: true,
            opacity: 0.72,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const particleMesh = new THREE.Points(geometry, material);
        scene.add(particleMesh);

        // Inner Icosahedron Wireframe
        const innerGeo = new THREE.IcosahedronGeometry(1.08, 2);
        const innerMat = new THREE.MeshBasicMaterial({
            color: 0x22d3ee,
            wireframe: true,
            transparent: true,
            opacity: 0.38,
            blending: THREE.AdditiveBlending
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        scene.add(innerMesh);

        // Center Subtle Core
        const glowGeo = new THREE.SphereGeometry(0.95, 24, 24);
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.06,
            blending: THREE.AdditiveBlending
        });
        const glowMesh = new THREE.Mesh(glowGeo, glowMat);
        scene.add(glowMesh);

        // 7 Orbiting Satellites (The Power of 7)
        const orbitGroup = new THREE.Group();
        orbitGroup.rotation.x = 0.4;
        orbitGroup.rotation.z = 0.2;
        scene.add(orbitGroup);

        const satelliteGeo = new THREE.SphereGeometry(0.055, 16, 16);
        const satelliteMat = new THREE.MeshBasicMaterial({
            color: 0xf97316,
            transparent: true,
            opacity: 0.95,
            blending: THREE.AdditiveBlending
        });

        const haloGeo = new THREE.SphereGeometry(0.12, 16, 16);
        const haloMat = new THREE.MeshBasicMaterial({
            color: 0xfb923c,
            transparent: true,
            opacity: 0.28,
            blending: THREE.AdditiveBlending
        });

        const satellites = [];
        const numSatellites = 7;
        const orbitRadius = 2.38;

        for (let i = 0; i < numSatellites; i++) {
            const sat = new THREE.Mesh(satelliteGeo, satelliteMat);
            const halo = new THREE.Mesh(haloGeo, haloMat);
            sat.add(halo);

            const angle = (i / numSatellites) * Math.PI * 2;
            const label = document.createElement('div');
            label.className = 'logo-satellite-label';
            label.textContent = (i + 1).toString();
            labelsLayer.appendChild(label);

            sat.userData = {
                angle: angle,
                speed: 0.0045 + (i * 0.0004),
                label: label
            };
            orbitGroup.add(sat);
            satellites.push(sat);
        }

        const projVector = new THREE.Vector3();
        const canvasHalf = 230;

        const instance = {
            mountPoint,
            scene,
            camera,
            renderer,
            particleMesh,
            innerMesh,
            glowMesh,
            orbitGroup,
            satellites,
            targetX: 0,
            targetY: 0,
            isVisible: true,

            renderFrame: function (elapsedTime, animateMotion) {
                if (animateMotion) {
                    this.targetX += (sharedTargetX - this.targetX) * 0.1;
                    this.targetY += (sharedTargetY - this.targetY) * 0.1;

                    this.particleMesh.rotation.y += 0.0014;
                    this.particleMesh.rotation.x += 0.0009;
                    this.innerMesh.rotation.y -= 0.0018;
                    this.innerMesh.rotation.x -= 0.0013;
                    this.orbitGroup.rotation.y += 0.0009;

                    this.scene.rotation.x += 0.05 * (this.targetY - this.scene.rotation.x);
                    this.scene.rotation.y += 0.05 * (this.targetX - this.scene.rotation.y);

                    const scale = 1 + Math.sin(elapsedTime * 1.4) * 0.025;
                    this.particleMesh.scale.set(scale, scale, scale);
                    this.innerMesh.scale.set(scale, scale, scale);
                    this.glowMesh.scale.set(scale, scale, scale);
                }

                this.satellites.forEach(sat => {
                    if (animateMotion) {
                        sat.userData.angle += sat.userData.speed;
                    }
                    sat.position.x = Math.cos(sat.userData.angle) * orbitRadius;
                    sat.position.z = Math.sin(sat.userData.angle) * orbitRadius;
                    sat.position.y = Math.sin(sat.userData.angle * 2) * 0.28;

                    sat.getWorldPosition(projVector);
                    sat.userData.label.style.opacity = projVector.z < -0.2 ? '0.15' : '0.95';

                    projVector.project(this.camera);
                    const x = (projVector.x * canvasHalf) + canvasHalf;
                    const y = -(projVector.y * canvasHalf) + canvasHalf;
                    sat.userData.label.style.transform = `translate(${x + 6}px, ${y - 11}px)`;
                });

                this.renderer.render(this.scene, this.camera);
            },

            update: function (elapsedTime) {
                if (!this.isVisible) return;
                this.renderFrame(elapsedTime, true);
            }
        };

        // Initial static frame render (also serves reduced-motion users)
        instance.renderFrame(0, false);

        if (!prefersReducedMotion) {
            activeInstances.push(instance);
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    instance.isVisible = entry.isIntersecting;
                });
            }, { threshold: 0 });
            observer.observe(mountPoint);
        }
    });

    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        activeInstances.forEach(instance => instance.update(elapsedTime));
    }

    if (activeInstances.length > 0 && !prefersReducedMotion) {
        animate();
    }
});
