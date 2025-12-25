import * as THREE from 'three';

export function initAboutScene(container, options = {}) {
    if (!container) return;

    const {
        color1 = 0x3b82f6, // Default Blue
        color2 = 0x1e1b4b,  // Default Indigo
        enableFill = true,
        interactionMode = 'breathing' // 'breathing' | 'hover'
    } = options;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // Transparent background

    // Camera
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Cube Group
    const cubeGroup = new THREE.Group();
    // Randomize initial rotation for disconnected feel
    cubeGroup.rotation.x = Math.random() * Math.PI * 2;
    cubeGroup.rotation.y = Math.random() * Math.PI * 2;

    const geometry = new THREE.BoxGeometry(2, 2, 2);

    // Hover State
    let isHovered = false;
    let currentOpacity = 0;

    // Fill (Optional)
    let material;
    if (enableFill || interactionMode === 'hover') {
        material = new THREE.ShaderMaterial({
            transparent: true,
            uniforms: {
                uOpacity: { value: 0.0 },
                uColor1: { value: new THREE.Color(color1) },
                uColor2: { value: new THREE.Color(color2) }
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
        const cubeMesh = new THREE.Mesh(geometry, material);
        cubeGroup.add(cubeMesh);
    }

    // Edges
    // Always black as requested
    const edgeColor = 0x000000;
    const edges = new THREE.EdgesGeometry(geometry);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: edgeColor }));

    cubeGroup.add(line);
    scene.add(cubeGroup);

    // Animation
    let animationId;
    const animate = () => {
        animationId = requestAnimationFrame(animate);

        // Rotate
        cubeGroup.rotation.x += 0.005;
        cubeGroup.rotation.y += 0.005;

        // Opacity Logic
        if (material) {
            if (interactionMode === 'hover') {
                // Hover Logic: Lerp to target opacity
                const targetOpacity = isHovered ? 0.9 : 0.0;
                currentOpacity += (targetOpacity - currentOpacity) * 0.1;
                material.uniforms.uOpacity.value = currentOpacity;
            } else if (enableFill) {
                // Breathing Logic
                const now = Date.now();
                const cycleDuration = 11000;
                const t = now % cycleDuration;
                const fadeIn = 2000;
                const hold = 3500;
                const fadeOut = 2000;

                let newOpacity = 0;
                if (t < fadeIn) {
                    const p = t / fadeIn;
                    newOpacity = (p * p * (3 - 2 * p)) * 0.9;
                } else if (t < fadeIn + hold) {
                    newOpacity = 0.9;
                } else if (t < fadeIn + hold + fadeOut) {
                    const p = (t - (fadeIn + hold)) / fadeOut;
                    const revP = 1 - p;
                    newOpacity = (revP * revP * (3 - 2 * revP)) * 0.9;
                } else {
                    newOpacity = 0;
                }
                material.uniforms.uOpacity.value = newOpacity;
            }
        }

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

    const cleanup = () => {
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationId);
        renderer.dispose();
        geometry.dispose();
        if (material) material.dispose();
        edges.dispose();
        line.material.dispose();
        if (container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
        }
    };

    const setHover = (hover) => {
        isHovered = hover;
    };

    return { cleanup, setHover };
}
