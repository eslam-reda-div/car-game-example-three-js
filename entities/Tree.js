import {
    Obstacle
} from './Obstacle.js';
import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class Tree extends Obstacle {
    constructor(scene) {
        super(scene, 1.5);
        this.trunkHeight = MathUtils.random(2, 4);
        this.foliageSize = MathUtils.random(1.5, 2.5);
        this.create();
    }

    create() {
        const treeGroup = new THREE.Group();

        const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.4, this.trunkHeight, 8);
        const trunkMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.treeTrunk,
            roughness: 0.9
        });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = this.trunkHeight / 2;
        trunk.castShadow = true;
        treeGroup.add(trunk);

        const foliageGeometry = new THREE.SphereGeometry(this.foliageSize, 8, 8);
        const foliageMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.treeFoliage,
            roughness: 0.8
        });

        for (let i = 0; i < 3; i++) {
            const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
            foliage.position.y = this.trunkHeight + i * 0.8;
            foliage.position.x = (Math.random() - 0.5) * 0.5;
            foliage.position.z = (Math.random() - 0.5) * 0.5;
            foliage.scale.y = 1.2;
            foliage.castShadow = true;
            foliage.receiveShadow = true;
            treeGroup.add(foliage);
        }

        this.mesh = treeGroup;
        this.setObstacleProperties();
    }
}``