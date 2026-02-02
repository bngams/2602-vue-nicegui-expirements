import { TresCanvas } from 'tres_cloud_points';
import * as THREE from 'tres_cloud_points';

export default {
    template: `
        <TresCanvas clear-color="#1a1a1a">
            <TresPerspectiveCamera :position="[5, 5, 5]" :look-at="[0, 0, 0]" />
            <TresAmbientLight :intensity="0.5" />
            <TresDirectionalLight :position="[5, 5, 5]" :intensity="0.8" />
            <primitive v-if="pointsObject" :object="pointsObject" />
            <TresGridHelper :args="[10, 10]" />
            <TresAxesHelper :args="[3]" />
        </TresCanvas>
    `,
    components: {
        TresCanvas
    },
    props: {
        points: {
            type: Array,
            default: () => []
        },
        colors: {
            type: Array,
            default: () => []
        },
        pointSize: {
            type: Number,
            default: 0.1
        }
    },
    data() {
        return {
            pointsObject: null
        };
    },
    mounted() {
        this.updateGeometry();
    },
    watch: {
        points: {
            handler() {
                this.updateGeometry();
            },
            deep: true
        },
        colors: {
            handler() {
                this.updateGeometry();
            },
            deep: true
        },
        pointSize: {
            handler() {
                this.updateGeometry();
            }
        }
    },
    methods: {
        updateGeometry() {
            if (!this.points || this.points.length === 0) {
                this.pointsObject = null;
                return;
            }

            // Create new geometry
            const geometry = new THREE.BufferGeometry();

            // Convert points array to Float32Array
            const positions = new Float32Array(this.points.flat());
            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

            // Convert colors array to Float32Array if provided
            if (this.colors && this.colors.length > 0) {
                const colorArray = new Float32Array(this.colors.flat());
                geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
            }

            // Compute bounding sphere for proper rendering
            geometry.computeBoundingSphere();

            // Create material
            const material = new THREE.PointsMaterial({
                size: this.pointSize,
                vertexColors: this.colors && this.colors.length > 0,
                sizeAttenuation: true
            });

            // Create Points object
            const points = new THREE.Points(geometry, material);

            // Update the points object
            this.pointsObject = points;
        }
    }
};
