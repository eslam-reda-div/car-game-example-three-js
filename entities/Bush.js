import {
    BaseEntity
} from './BaseEntity.js';
import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class Bush extends BaseEntity {
    constructor(scene) {
        super(scene);
        this.create();
    }

    create() {
        const bushGroup = new THREE.Group();
        const bushMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.bush,
            roughness: 0.9
        });

        for (let i = 0; i < 4; i++) {
            const size = MathUtils.random(0.4, 0.9);
            const bushGeometry = new THREE.SphereGeometry(size, 6, 6);
            const bushPart = new THREE.Mesh(bushGeometry, bushMaterial);
            bushPart.position.set(
                (Math.random() - 0.5) * 1,
                size * 0.5,
                (Math.random() - 0.5) * 1
            );
            bushPart.castShadow = true;
            bushGroup.add(bushPart);
        }

        bushGroup.position.y = 0.5;
        this.mesh = bushGroup;
    }
}