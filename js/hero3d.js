// js/hero3d.js
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('hero-3d-canvas');
    if (!container) return;
    if (typeof THREE === 'undefined') {
        console.error('Three.js is required for the 3D hero.');
        return;
    }

    const scene = new THREE.Scene();

    // --- Terminal Typing Logic ---
    const terminalOutput = document.getElementById('ai-terminal-output');
    if (terminalOutput) {
        const logs = [
            "> Initializing dotSat7 Framework...",
            "> Connecting to 7 Core Satellites...",
            "> Analyzing user workflow patterns...",
            "> Deploying autonomous agents... [OK]",
            "> Compiling intelligence reports...",
            "> Optimizing data pipelines...",
            "> Neural net fully synchronized.",
            "> Awaiting new directives..."
        ];
        
        let currentLogIndex = 0;
        
        function appendLog() {
            const line = document.createElement('div');
            line.className = 'opacity-0 translate-y-2 transition-all duration-300';
            line.innerHTML = `<span class="text-purple-400">></span> ${logs[currentLogIndex].substring(2)}`;
            terminalOutput.appendChild(line);
            
            // Trigger reflow
            void line.offsetWidth;
            line.className = 'opacity-100 translate-y-0 transition-all duration-300';
            
            if (terminalOutput.children.length > 3) {
                const oldest = terminalOutput.children[0];
                oldest.className = 'opacity-0 -translate-y-2 transition-all duration-300';
                setTimeout(() => {
                    if (oldest.parentNode) oldest.parentNode.removeChild(oldest);
                }, 300);
            }
            
            currentLogIndex = (currentLogIndex + 1) % logs.length;
            setTimeout(appendLog, 1500 + Math.random() * 2000);
        }
        
        setTimeout(appendLog, 1000);
    }
    
    // Camera setup
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Particle Data
    // Scale particles based on screen size to maintain performance on mobile
    const particleCount = window.innerWidth < 768 ? 150 : 350; // Increased density significantly
    const maxDistance = 120; // Increased connection radius for a denser web
    
    const particles = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleVelocities = [];
    const particleColors = new Float32Array(particleCount * 3);
    
    const colorPurple = new THREE.Color('#a855f7');
    const colorCyan = new THREE.Color('#22d3ee');
    const colorOrange = new THREE.Color('#f97316');
    
    const r = 500; // Boundary limit

    for (let i = 0; i < particleCount; i++) {
        // Spread wider on X axis for panoramic feel
        const x = (Math.random() - 0.5) * r * 1.5;
        const y = (Math.random() - 0.5) * r;
        const z = (Math.random() - 0.5) * r * 0.5;

        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = z;

        particleVelocities.push({
            x: (Math.random() - 0.5) * 0.5,
            y: (Math.random() - 0.5) * 0.5,
            z: (Math.random() - 0.5) * 0.5
        });

        // 70% Cyan, 20% Purple, 10% Orange (representing the 7 principles/satellites)
        const rand = Math.random();
        let color = colorCyan;
        if(rand > 0.7) color = colorPurple;
        if(rand > 0.9) color = colorOrange;

        particleColors[i * 3] = color.r;
        particleColors[i * 3 + 1] = color.g;
        particleColors[i * 3 + 2] = color.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Particle Material
    const pMaterial = new THREE.PointsMaterial({
        size: 4,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true
    });

    const particleSystem = new THREE.Points(particles, pMaterial);

    // Lines for the Neural Web
    const linesGeometry = new THREE.BufferGeometry();
    const linePositions = new Float32Array(particleCount * particleCount * 3);
    const lineColors = new Float32Array(particleCount * particleCount * 3);

    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const linesMaterial = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.35, // Higher opacity for visibility against dark backgrounds
        blending: THREE.AdditiveBlending
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);

    // Add everything to a group for easy rotation
    const networkGroup = new THREE.Group();
    networkGroup.add(particleSystem);
    networkGroup.add(linesMesh);
    scene.add(networkGroup);

    // --- 7 Core AI Pillars ---
    const corePillars = [];
    const pillarGeo = new THREE.IcosahedronGeometry(12, 1); // Cybernetic look
    const pillarMat = new THREE.MeshBasicMaterial({
        color: 0xf97316,
        wireframe: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const haloGeo = new THREE.SphereGeometry(20, 32, 32);
    const haloMat = new THREE.MeshBasicMaterial({
        color: 0xf97316, // Matched to logo exactly
        transparent: true,
        opacity: 0.25, // Slightly bumped to match logo bloom
        blending: THREE.AdditiveBlending
    });

    const solidGeo = new THREE.SphereGeometry(6, 16, 16);
    const solidMat = new THREE.MeshBasicMaterial({
        color: 0xf97316, // Matched to logo exactly
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending
    });

    for(let i = 0; i < 7; i++) {
        const pillar = new THREE.Mesh(pillarGeo, pillarMat);
        const halo = new THREE.Mesh(haloGeo, haloMat);
        const core = new THREE.Mesh(solidGeo, solidMat);
        
        pillar.add(halo);
        pillar.add(core);

        // Distribute them in a loose orbit around the center
        const angle = (i / 7) * Math.PI * 2;
        const radius = 180 + Math.random() * 80;
        pillar.position.x = Math.cos(angle) * radius;
        pillar.position.y = (Math.random() - 0.5) * 150;
        pillar.position.z = Math.sin(angle) * (radius * 0.5);

        pillar.userData = {
            baseY: pillar.position.y,
            speed: 0.005 + Math.random() * 0.005,
            angle: angle,
            rotationSpeed: (Math.random() - 0.5) * 0.02
        };

        networkGroup.add(pillar);
        corePillars.push(pillar);
    }

    // --- Data Pulses (Neural Firing) ---
    const pulseCount = 20;
    const pulseGeo = new THREE.BufferGeometry();
    const pulsePos = new Float32Array(pulseCount * 3);
    for(let i=0; i<pulseCount*3; i++) pulsePos[i] = 9999; // Hide initially
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePos, 3).setUsage(THREE.DynamicDrawUsage));
    
    const pulseMat = new THREE.PointsMaterial({
        size: 6,
        color: 0xffffff,
        transparent: true,
        opacity: 1.0,
        blending: THREE.AdditiveBlending
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    networkGroup.add(pulsePoints);

    const pulses = [];
    for(let i=0; i<pulseCount; i++) {
        pulses.push({
            active: false,
            sourceIdx: 0,
            targetIdx: 0,
            progress: 0,
            speed: 0
        });
    }

    // Mouse Parallax Logic
    let targetX = 0;
    let targetY = 0;
    
    document.addEventListener('mousemove', (event) => {
        const mouseX = (event.clientX - window.innerWidth / 2) * 0.0003;
        const mouseY = (event.clientY - window.innerHeight / 2) * 0.0003;
        targetX = mouseX;
        targetY = mouseY;
    });

    // Handle Window Resize
    window.addEventListener('resize', () => {
        if(!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Intersection Observer to prevent rendering off-screen
    let isVisible = false;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            isVisible = entry.isIntersecting;
        });
    }, { threshold: 0 });
    observer.observe(container);

    // High Performance Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        if (!isVisible) return; // Completely halts computations when scrolled past

        let vertexpos = 0;
        let colorpos = 0;
        let numConnected = 0;

        const positions = particleSystem.geometry.attributes.position.array;
        const colors = particleSystem.geometry.attributes.color.array;

        // Move particles
        for (let i = 0; i < particleCount; i++) {
            // Add slight chaotic flutter to velocities
            particleVelocities[i].x += (Math.random() - 0.5) * 0.02;
            particleVelocities[i].y += (Math.random() - 0.5) * 0.02;
            particleVelocities[i].z += (Math.random() - 0.5) * 0.02;

            // Enforce speed limits
            const speed = Math.sqrt(
                particleVelocities[i].x ** 2 + 
                particleVelocities[i].y ** 2 + 
                particleVelocities[i].z ** 2
            );
            if(speed > 1.0) {
                particleVelocities[i].x *= 0.9;
                particleVelocities[i].y *= 0.9;
                particleVelocities[i].z *= 0.9;
            }

            positions[i * 3] += particleVelocities[i].x;
            positions[i * 3 + 1] += particleVelocities[i].y;
            positions[i * 3 + 2] += particleVelocities[i].z;

            // Bounce off boundaries
            if (positions[i * 3] < -r * 1.5 || positions[i * 3] > r * 1.5) particleVelocities[i].x *= -1;
            if (positions[i * 3 + 1] < -r || positions[i * 3 + 1] > r) particleVelocities[i].y *= -1;
            if (positions[i * 3 + 2] < -r * 0.5 || positions[i * 3 + 2] > r * 0.5) particleVelocities[i].z *= -1;
        }

        // Animate Core Pillars
        const time = Date.now() * 0.001;
        corePillars.forEach((pillar, i) => {
            // Hover effect
            pillar.position.y = pillar.userData.baseY + Math.sin(time * 2 + i) * 15;
            // Spin effect
            pillar.rotation.x += pillar.userData.rotationSpeed;
            pillar.rotation.y += pillar.userData.rotationSpeed;
            // Pulse halo
            const pulseScale = 1 + Math.sin(time * 3 + i) * 0.15;
            pillar.children[0].scale.setScalar(pulseScale); 
        });

        // Draw Connecting Lines based on distance
        for (let i = 0; i < particleCount; i++) {
            for (let j = i + 1; j < particleCount; j++) {
                const dx = positions[i * 3] - positions[j * 3];
                const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
                const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < maxDistance) {
                    const alpha = 1.0 - (dist / maxDistance);

                    linePositions[vertexpos++] = positions[i * 3];
                    linePositions[vertexpos++] = positions[i * 3 + 1];
                    linePositions[vertexpos++] = positions[i * 3 + 2];

                    linePositions[vertexpos++] = positions[j * 3];
                    linePositions[vertexpos++] = positions[j * 3 + 1];
                    linePositions[vertexpos++] = positions[j * 3 + 2];

                    // Interpolate colors based on distance alpha (fade out as they separate)
                    lineColors[colorpos++] = colors[i * 3] * alpha;
                    lineColors[colorpos++] = colors[i * 3 + 1] * alpha;
                    lineColors[colorpos++] = colors[i * 3 + 2] * alpha;

                    lineColors[colorpos++] = colors[j * 3] * alpha;
                    lineColors[colorpos++] = colors[j * 3 + 1] * alpha;
                    lineColors[colorpos++] = colors[j * 3 + 2] * alpha;

                    numConnected++;
                }
            }
        }

        // --- Animate Data Pulses ---
        const pPositions = pulsePoints.geometry.attributes.position.array;
        pulses.forEach((pulse, i) => {
            if (!pulse.active) {
                if (Math.random() < 0.03) { // Chance to fire
                    pulse.active = true;
                    pulse.sourceIdx = Math.floor(Math.random() * particleCount);
                    pulse.targetIdx = Math.floor(Math.random() * particleCount);
                    pulse.progress = 0;
                    pulse.speed = 0.05 + Math.random() * 0.08; // Fast data packet
                } else {
                    pPositions[i*3] = 9999;
                }
            } else {
                pulse.progress += pulse.speed;
                if (pulse.progress >= 1) {
                    pulse.active = false;
                    pPositions[i*3] = 9999;
                } else {
                    const sx = positions[pulse.sourceIdx * 3];
                    const sy = positions[pulse.sourceIdx * 3 + 1];
                    const sz = positions[pulse.sourceIdx * 3 + 2];
                    
                    const tx = positions[pulse.targetIdx * 3];
                    const ty = positions[pulse.targetIdx * 3 + 1];
                    const tz = positions[pulse.targetIdx * 3 + 2];
                    
                    pPositions[i*3] = sx + (tx - sx) * pulse.progress;
                    pPositions[i*3+1] = sy + (ty - sy) * pulse.progress;
                    pPositions[i*3+2] = sz + (tz - sz) * pulse.progress;
                }
            }
        });
        pulsePoints.geometry.attributes.position.needsUpdate = true;

        linesMesh.geometry.setDrawRange(0, numConnected * 2);
        linesMesh.geometry.attributes.position.needsUpdate = true;
        linesMesh.geometry.attributes.color.needsUpdate = true;
        particleSystem.geometry.attributes.position.needsUpdate = true;

        // Smooth Parallax
        networkGroup.rotation.y += (targetX - networkGroup.rotation.y) * 0.05;
        networkGroup.rotation.x += (targetY - networkGroup.rotation.x) * 0.05;
        
        // Gentle auto-rotation
        networkGroup.rotation.y += 0.001;

        renderer.render(scene, camera);
    }

    animate();
});
