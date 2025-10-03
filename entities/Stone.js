import {
    Obstacle
} from './Obstacle.js';
import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class Stone extends Obstacle {
    constructor(scene) {
        const size = MathUtils.random(0.8, 2.6);
        super(scene, size);
        this.size = size;
        this.create();
    }

    create() {
        const stoneGeometry = new THREE.DodecahedronGeometry(this.size, 0);
        const stoneMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.stone,
            roughness: 0.9,
            metalness: 0.1
        });

        this.mesh = new THREE.Mesh(stoneGeometry, stoneMaterial);
        this.mesh.position.y = this.size * 0.5;
        this.mesh.rotation.x = Math.random() * Math.PI;
        this.mesh.rotation.z = Math.random() * Math.PI;
        this.mesh.scale.y = MathUtils.random(0.7, 1.2);
        this.mesh.castShadow = true;
        this.mesh.receiveShadow = true;

        this.setObstacleProperties();
    }
}