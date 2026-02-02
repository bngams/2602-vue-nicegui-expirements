// import * as THREE from "https://cdnjs.cloudflare.com/ajax/libs/treejs/1.8.3/tree.min.js";

export default {
    template: `<canvas ref="canvas"></canvas>`,
    props: {
        width: Number,
        height: Number,
        data: Array
    },
    async mounted() {
        await this.loadScriptFromCDN("https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js");
        this.initScene();
    },
    beforeUnmount() {
        // Clean up animation loop
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    },
    methods: {
        loadScriptFromCDN(src) {
            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = src;
                script.onload = () => resolve();
                script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
                document.head.appendChild(script);
            });
        },
        initScene() {
            const canvas = this.$refs.canvas;
            const width = this.width || 640;
            const height = this.height || 400;

            // Scene setup
            const THREE = window.THREE;
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ canvas });
            renderer.setSize(width, height);

            // Create cube
            const geometry = new THREE.BoxGeometry(1, 1, 1);
            const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
            const cube = new THREE.Mesh(geometry, material);
            scene.add(cube);

            camera.position.z = 5;

            // Animation loop
            const animate = () => {
                this.animationId = requestAnimationFrame(animate);
                cube.rotation.x += 0.01;
                cube.rotation.y += 0.01;
                renderer.render(scene, camera);
            };
            animate();
        }
    }
}