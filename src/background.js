import * as THREE from 'three';
import gsap from 'gsap';

export function initBackground() {
    const existingContainer = document.getElementById('canvas-container');
    if (existingContainer) {
        existingContainer.remove();
    }

    const container = document.createElement('div');
    container.id = 'canvas-container';
    document.body.prepend(container);

    const scene = new THREE.Scene();
    // Black Background
    scene.background = new THREE.Color(0x000000);
    // Add some fog for depth
    scene.fog = new THREE.FogExp2(0x000000, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 30); // Initial Position

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Geometry
    // Geometry
    // Single Huge Object - The "Core"
    const geometry = new THREE.BoxGeometry(25, 25, 25);

    // Materials for each face (Right, Left, Top, Bottom, Front, Back)
    const materials = [
        new THREE.MeshStandardMaterial({ color: 0x7c3aed, metalness: 0.5, roughness: 0.2 }), // Right: Purple (Education)
        new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.5, roughness: 0.2 }), // Left: Slate (Business)
        new THREE.MeshStandardMaterial({ color: 0x6366f1, metalness: 0.5, roughness: 0.2 }), // Top: Indigo (Art)
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.2 }), // Bottom: Dark (Footer)
        new THREE.MeshStandardMaterial({ color: 0x0a192f, metalness: 0.6, roughness: 0.2 }), // Front: Navy (Hero)
        new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.5, roughness: 0.2 }), // Back: Cyan (Design)
    ];

    const cube = new THREE.Mesh(geometry, materials);
    scene.add(cube);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x444444, 3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xffffff, 8, 100);
    pointLight1.position.set(30, 30, 30);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x64ffda, 5, 100);
    pointLight2.position.set(-30, -30, 30);
    scene.add(pointLight2);

    // --- Section Transition Logic ---

    // Define Camera States for each section (Orbiting around 0,0,0)
    const sectionConfig = [
        { x: 0, y: 0, z: 45 },    // Hero: Front (Looking at Navy)
        { x: 45, y: 0, z: 0 },    // Education: Right (Looking at Purple)
        { x: 0, y: 0, z: -45 },   // Design: Back (Looking at Cyan)
        { x: -45, y: 0, z: 0 },   // Business: Left (Looking at Slate)
        { x: 0, y: 45, z: 0 }     // Art: Top (Looking at Indigo)
    ];

    let currentSection = 0;

    // Exported function to trigger transition
    window.transitionToSection = (index) => {
        if (index === currentSection || index >= sectionConfig.length) return;
        currentSection = index;

        const config = sectionConfig[index];

        // Animate Camera Position
        gsap.to(camera.position, {
            x: config.x,
            y: config.y,
            z: config.z,
            duration: 2.0, // Slower, more majestic orbit
            ease: "power2.inOut",
            onUpdate: () => {
                camera.lookAt(0, 0, 0); // Always look at center
            }
        });

        // Rotate the cube slightly for dynamic effect
        gsap.to(cube.rotation, {
            x: cube.rotation.x + Math.random() * 0.5,
            y: cube.rotation.y + Math.random() * 0.5,
            duration: 2.0,
            ease: "power2.inOut"
        });
    };

    // Color Palettes
    const palette = {
        dark: [
            { color: 0x7c3aed }, // Right: Purple
            { color: 0x64748b }, // Left: Slate
            { color: 0x6366f1 }, // Top: Indigo
            { color: 0x0f172a }, // Bottom: Dark
            { color: 0x0a192f }, // Front: Navy
            { color: 0x06b6d4 }  // Back: Cyan
        ],
        light: [
            { color: 0x60a5c1 }, // Right: Muted Teal
            { color: 0xb5d0eb }, // Left: Pale Blue
            { color: 0x5bb4e5 }, // Top: Sky Blue
            { color: 0xdeeffc }, // Bottom: Very Pale Blue
            { color: 0x8fd0f0 }, // Front: Light Blue
            { color: 0x96b2d8 }  // Back: Periwinkle
        ]
    };

    // Exported function to handle theme changes
    window.setTheme = (theme) => {
        const targetColors = theme === 'light' ? palette.light : palette.dark;

        // Animate Material Colors
        materials.forEach((mat, i) => {
            const target = new THREE.Color(targetColors[i].color);
            gsap.to(mat.color, {
                r: target.r,
                g: target.g,
                b: target.b,
                duration: 0.5
            });
        });

        if (theme === 'light') {
            gsap.to(scene.background, { r: 1, g: 1, b: 1, duration: 0.5 });
            gsap.to(scene.fog.color, { r: 1, g: 1, b: 1, duration: 0.5 });
            gsap.to(ambientLight, { intensity: 3.5, duration: 0.5 }); // Reduced from 4.5 to let color show
        } else {
            gsap.to(scene.background, { r: 0, g: 0, b: 0, duration: 0.5 });
            gsap.to(scene.fog.color, { r: 0, g: 0, b: 0, duration: 0.5 });
            gsap.to(ambientLight, { intensity: 3, duration: 0.5 });
        }
    };

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);

        // Ambient Rotation
        cube.rotation.x += 0.001;
        cube.rotation.y += 0.001;

        // Ensure camera always faces center during manual interactions or ambient drift
        // (GSAP handles the main transition lookAt)
        // camera.lookAt(0, 0, 0); 

        renderer.render(scene, camera);
    }

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
