import * as THREE from 'three';
import { particleVertexShader, particleFragmentShader } from './shaders.js';

export class SceneManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return; // Fail gracefully if container missing

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });

        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit DPI for performance
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 30;

        this.mouseX = 0;
        this.mouseY = 0;
        this.targetX = 0;
        this.targetY = 0;

        this.particles = null;
        this.clock = new THREE.Clock();

        this.initParticles();
        this.addListeners();
        this.animate();
    }

    initParticles() {
        const particleCount = 20000; // High count for impact
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        const sizes = new Float32Array(particleCount);
        const speed = new Float32Array(particleCount);

        const color1 = new THREE.Color(0x6a0dad); // Purple
        const color2 = new THREE.Color(0x00d4ff); // Cyan
        const color3 = new THREE.Color(0xffd700); // Gold (rare tokens)

        for (let i = 0; i < particleCount; i++) {
            // Spherical distribution
            const r = 40 * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;

            // Mix colors
            const mix = Math.random();
            let finalColor;
            if (mix > 0.95) finalColor = color3;
            else if (mix > 0.5) finalColor = color2;
            else finalColor = color1;

            colors[i * 3] = finalColor.r;
            colors[i * 3 + 1] = finalColor.g;
            colors[i * 3 + 2] = finalColor.b;

            sizes[i] = Math.random() * 2.5;
            speed[i] = Math.random();
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute('speed', new THREE.BufferAttribute(speed, 1));

        // Custom Shader Material
        const material = new THREE.ShaderMaterial({
            uniforms: {
                uTime: { value: 0 },
                uMouse: { value: new THREE.Vector3(0, 0, 0) },
                uPixelRatio: { value: this.renderer.getPixelRatio() }
            },
            vertexShader: particleVertexShader,
            fragmentShader: particleFragmentShader,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });

        this.particles = new THREE.Points(geometry, material);
        this.scene.add(this.particles);
    }

    addListeners() {
        window.addEventListener('resize', this.onWindowResize.bind(this));
        window.addEventListener('mousemove', this.onMouseMove.bind(this));
    }

    onMouseMove(event) {
        // Normalized mouse coordinates (-1 to 1) for shader usage vs camera space
        // Mapping simple screen space to ~world space at z=0 for basic interaction
        // World width at z=0 is approx 35 units based on camera z=30 and fov=75

        this.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;

        this.targetX = this.mouseX * 30; // Approx world scale
        this.targetY = this.mouseY * 15;
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        if (this.particles) {
            this.particles.material.uniforms.uPixelRatio.value = this.renderer.getPixelRatio();
        }
    }

    animate() {
        requestAnimationFrame(this.animate.bind(this));

        const time = this.clock.getElapsedTime();

        if (this.particles) {
            this.particles.rotation.y = time * 0.05;
            this.particles.material.uniforms.uTime.value = time;

            // Smoothly interpolate mouse target for uniforms
            const currentMouse = this.particles.material.uniforms.uMouse.value;
            currentMouse.x += (this.targetX - currentMouse.x) * 0.1;
            currentMouse.y += (this.targetY - currentMouse.y) * 0.1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}
