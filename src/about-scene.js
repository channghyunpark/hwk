import * as THREE from 'three';

export function initAboutScene(container) {
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff); // White background

    // Camera
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Cube
    // Cube
    const geometry = new THREE.BoxGeometry(2, 2, 2);

    // Gradient Shader Material
    const material = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: {
            uOpacity: { value: 0.0 },
            uColor1: { value: new THREE.Color(0x3b82f6) }, // Blue
            uColor2: { value: new THREE.Color(0x1e1b4b) }  // Indigo/Dark Navy
        },
        vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform float uOpacity;
            uniform vec3 uColor1;
            uniform vec3 uColor2;
            varying vec2 vUv;
            void main() {
                // Diagonal gradient
                float pct = (vUv.x + vUv.y) * 0.5;
                vec3 finalColor = mix(uColor1, uColor2, pct);
                gl_FragColor = vec4(finalColor, uOpacity);
            }
        `
    });

    const edges = new THREE.EdgesGeometry(geometry);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0x000000 })); // Black edges

    const cubeGroup = new THREE.Group();
    const cubeMesh = new THREE.Mesh(geometry, material);

    cubeGroup.add(cubeMesh);
    cubeGroup.add(line);
    scene.add(cubeGroup);

    // Animation
    let animationId;
    const animate = () => {
        animationId = requestAnimationFrame(animate);

        // Rotate
        cubeGroup.rotation.x += 0.005;
        cubeGroup.rotation.y += 0.005;

        // Custom Timing Cycle
        const now = Date.now();
        const cycleDuration = 11000; // Total cycle length (ms) = 2000(in) + 3500(hold) + 2000(out) + 3500(wait)
        const t = now % cycleDuration;

        const fadeIn = 2000;
        const hold = 3500;
        const fadeOut = 2000;
        // The remaining 3500ms is "wait" (empty)

        let newOpacity = 0;

        if (t < fadeIn) {
            // Fading In
            // smoothstep-like curve: t * t * (3 - 2 * t)
            const p = t / fadeIn;
            newOpacity = (p * p * (3 - 2 * p)) * 0.9;
        } else if (t < fadeIn + hold) {
            // Holding
            newOpacity = 0.9;
        } else if (t < fadeIn + hold + fadeOut) {
            // Fading Out
            const p = (t - (fadeIn + hold)) / fadeOut;
            const revP = 1 - p;
            newOpacity = (revP * revP * (3 - 2 * revP)) * 0.9;
        } else {
            // Waiting
            newOpacity = 0;
        }

        material.uniforms.uOpacity.value = newOpacity;

        renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
        renderer.dispose();
        geometry.dispose();
        material.dispose();
        edges.dispose();
        line.material.dispose();
        if (container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
        }
    };
}
