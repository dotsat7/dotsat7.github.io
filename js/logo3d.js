// js/logo3d.js
document.addEventListener('DOMContentLoaded', () => {
    const logoMountPoints = document.querySelectorAll('.logo-mount-point');
    if (logoMountPoints.length === 0) return;

    // Inject necessary CSS for the logo
    const style = document.createElement('style');
    style.textContent = `
        /* The container sets the physical size in the document flow */
        .logo-mount-point {
            width: 220px; /* Expanded to fit text */
            height: 80px;
            position: relative;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            margin-right: 0.75rem; 
            flex-shrink: 0;
        }

        .logo-mount-point.footer-logo {
            width: 320px;
            height: 120px;
            margin-bottom: 1rem;
        }

        .dotsat-3d-logo-container {
            position: absolute;
            width: 1400px; /* Expanded to fit both globe and text side-by-side */
            height: 500px;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%) scale(0.16); 
            pointer-events: none;
            display: flex;
            flex-direction: row;
            align-items: center;
            justify-content: flex-start;
            transition: transform 0.3s ease;
        }

        /* Support for group hover scaling if placed inside a .group anchor */
        .group:hover .dotsat-3d-logo-container:not(.footer-container) {
            transform: translate(-50%, -50%) scale(0.17);
        }

        .logo-mount-point.footer-logo .dotsat-3d-logo-container {
            transform: translate(-50%, -50%) scale(0.24); 
        }
        
        .group:hover .logo-mount-point.footer-logo .dotsat-3d-logo-container {
            transform: translate(-50%, -50%) scale(0.25);
        }

        .logo-3d-wrapper {
            position: relative;
            width: 500px;
            height: 500px;
            flex-shrink: 0;
        }

        .logo-text-overlay {
            position: relative;
            z-index: 10;
            display: flex;
            align-items: baseline;
            pointer-events: none;
            font-size: 6.5rem; /* Slightly larger text now that it has room */
            user-select: none;
            font-family: 'Plus Jakarta Sans', sans-serif;
            margin-left: 20px; /* Spacing between globe and text */
        }

        .logo-text-overlay .text-dot {
            font-weight: 400;
            color: #22d3ee;
            text-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
        }

        .logo-text-overlay .text-s {
            font-weight: 800;
            color: #ffffff;
            text-shadow: 0 0 25px rgba(168, 85, 247, 0.8);
            font-size: 1em;
            margin: 0 1px;
            letter-spacing: -0.02em;
            text-transform: lowercase;
        }

        .logo-text-overlay .text-at {
            font-weight: 800;
            color: #ffffff;
            text-shadow: 0 0 25px rgba(168, 85, 247, 0.8);
            letter-spacing: -0.02em;
        }

        .logo-text-overlay .text-7 {
            font-weight: 900;
            background: linear-gradient(135deg, #f97316 0%, #fbbf24 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-size: 0.85em;
            transform: translateY(-0.5em) translateX(5px);
            filter: drop-shadow(0 0 20px rgba(249, 115, 22, 0.9)) drop-shadow(0 0 5px rgba(251, 191, 36, 0.8));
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
            color: rgba(249, 115, 22, 0.9);
            font-size: 0.75rem; /* Larger labels */
            font-weight: 800;
            text-shadow: 0 0 8px rgba(249, 115, 22, 0.8);
            pointer-events: none;
            transition: opacity 0.2s ease;
            will-change: transform, opacity;
        }
    `;
    document.head.appendChild(style);

    // Track active instances for performance
    const activeInstances = [];
    const clock = new THREE.Clock();
    
    // Check if Three.js is loaded
    if (typeof THREE === 'undefined') {
        console.error('Three.js is required for the 3D logo.');
        return;
    }

    logoMountPoints.forEach(mountPoint => {
        // Build DOM structure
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
        textOverlay.innerHTML = `
            <span class="text-dot">dot</span><span class="text-s">s</span><span class="text-at">at</span><span class="text-7">7</span>
        `;

        wrapper3D.appendChild(canvasLayer);
        wrapper3D.appendChild(labelsLayer);
        container.appendChild(wrapper3D);
        container.appendChild(textOverlay);
        mountPoint.appendChild(container);

        // Three.js Initialization
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(500, 500);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        canvasLayer.appendChild(renderer.domElement);

        // Neural Core
        const particlesCount = 1000; /* slightly reduced for clarity */
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particlesCount * 3);
        const colors = new Float32Array(particlesCount * 3);

        const colorPurple = new THREE.Color('#a855f7');
        const colorCyan = new THREE.Color('#22d3ee');

        for(let i = 0; i < particlesCount * 3; i+=3) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const radius = 1.6 + (Math.random() * 0.3);

            positions[i] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i+1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i+2] = radius * Math.cos(phi);

            const mixedColor = colorPurple.clone().lerp(colorCyan, Math.random());
            colors[i] = mixedColor.r;
            colors[i+1] = mixedColor.g;
            colors[i+2] = mixedColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.035,
            vertexColors: true,
            transparent: true,
            opacity: 0.7, /* Reduced outer shell opacity to see inside better */
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });

        const particleMesh = new THREE.Points(geometry, material);
        scene.add(particleMesh);

        // Inner Icosahedron (The Globe Inside)
        const innerGeo = new THREE.IcosahedronGeometry(1.1, 2); /* slightly smaller */
        const innerMat = new THREE.MeshBasicMaterial({
            color: 0x22d3ee,
            wireframe: true,
            transparent: true,
            opacity: 0.4, /* Much brighter wireframe */
            blending: THREE.AdditiveBlending
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        scene.add(innerMesh);

        // Center Glow
        const glowGeo = new THREE.SphereGeometry(1.0, 32, 32);
        const glowMat = new THREE.MeshBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.05,
            blending: THREE.AdditiveBlending
        });
        const glowMesh = new THREE.Mesh(glowGeo, glowMat);
        scene.add(glowMesh);

        // Satellites
        const orbitGroup = new THREE.Group();
        orbitGroup.rotation.x = 0.4;
        orbitGroup.rotation.z = 0.2;
        scene.add(orbitGroup);

        const satelliteGeo = new THREE.SphereGeometry(0.05, 16, 16);
        const satelliteMat = new THREE.MeshBasicMaterial({
            color: 0xf97316,
            transparent: true,
            opacity: 0.9,
            blending: THREE.AdditiveBlending
        });

        const haloGeo = new THREE.SphereGeometry(0.12, 16, 16);
        const haloMat = new THREE.MeshBasicMaterial({
            color: 0xf97316,
            transparent: true,
            opacity: 0.3,
            blending: THREE.AdditiveBlending
        });

        const satellites = [];
        const numSatellites = 7;
        const orbitRadius = 2.4;

        for(let i=0; i<numSatellites; i++) {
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
                speed: 0.005 + (i * 0.0005),
                label: label
            };
            orbitGroup.add(sat);
            satellites.push(sat);
        }

        // Mouse Parallax Logic
        let targetX = 0;
        let targetY = 0;
        
        document.addEventListener('mousemove', (event) => {
            const mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
            const mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
            targetX = mouseX * 0.5;
            targetY = mouseY * 0.5;
        });

        const projVector = new THREE.Vector3();
        const canvasHalfW = 250;
        const canvasHalfH = 250;

        // Instance object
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
            isVisible: false,
            
            update: function(elapsedTime) {
                if(!this.isVisible) return; // Skip rendering if off-screen

                this.targetX += (targetX - this.targetX) * 0.1;
                this.targetY += (targetY - this.targetY) * 0.1;

                this.particleMesh.rotation.y += 0.0015;
                this.particleMesh.rotation.x += 0.001;
                this.innerMesh.rotation.y -= 0.002;
                this.innerMesh.rotation.x -= 0.0015;

                this.satellites.forEach(sat => {
                    sat.userData.angle += sat.userData.speed;
                    sat.position.x = Math.cos(sat.userData.angle) * orbitRadius;
                    sat.position.z = Math.sin(sat.userData.angle) * orbitRadius;
                    sat.position.y = Math.sin(sat.userData.angle * 2) * 0.3;

                    sat.getWorldPosition(projVector);
                    
                    if(projVector.z < -0.2) {
                        sat.userData.label.style.opacity = '0.1';
                    } else {
                        sat.userData.label.style.opacity = '1.0';
                    }

                    projVector.project(this.camera);
                    
                    const x = (projVector.x * canvasHalfW) + canvasHalfW;
                    const y = -(projVector.y * canvasHalfH) + canvasHalfH;
                    
                    sat.userData.label.style.transform = `translate(${x + 6}px, ${y - 12}px)`;
                });
                
                this.orbitGroup.rotation.y += 0.001;

                this.scene.rotation.x += 0.05 * (this.targetY - this.scene.rotation.x);
                this.scene.rotation.y += 0.05 * (this.targetX - this.scene.rotation.y);

                const scale = 1 + Math.sin(elapsedTime * 1.5) * 0.03;
                this.particleMesh.scale.set(scale, scale, scale);
                this.innerMesh.scale.set(scale, scale, scale);
                this.glowMesh.scale.set(scale, scale, scale);

                this.renderer.render(this.scene, this.camera);
            }
        };

        activeInstances.push(instance);

        // Intersection Observer to pause rendering when off-screen
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                instance.isVisible = entry.isIntersecting;
            });
        }, { threshold: 0 });
        
        observer.observe(mountPoint);
    });

    // Global render loop
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        activeInstances.forEach(instance => instance.update(elapsedTime));
    }

    if (activeInstances.length > 0) {
        animate();
    }
});

