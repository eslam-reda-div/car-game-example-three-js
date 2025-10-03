import {
    BaseEntity
} from './BaseEntity.js';
import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class Collectible extends BaseEntity {
    constructor(scene) {
        super(scene);
        this.rotationSpeed = MathUtils.random(0.02, 0.07);
        this.create();
    }

    create() {
        const collectibleGroup = new THREE.Group();

        const gemGeometry = new THREE.OctahedronGeometry(0.6);
        const gemMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.diamond,
            emissive: GameConfig.colors.diamondEmissive,
            emissiveIntensity: 0.6,
            metalness: 0.9,
            roughness: 0.1
        });
        const gem = new THREE.Mesh(gemGeometry, gemMaterial);
        collectibleGroup.add(gem);

        const ringGeometry = new THREE.TorusGeometry(1, 0.12, 8, 16);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: GameConfig.colors.diamond,
            transparent: true,
            opacity: 0.7
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2;
        collectibleGroup.add(ring);

        collectibleGroup.userData.isCollectible = true;
        collectibleGroup.userData.gem = gem;
        collectibleGroup.userData.ring = ring;

        this.mesh = collectibleGroup;
        this.gem = gem;
        this.ring = ring;
    }

    update(deltaTime) {
        if (!this.mesh) return;

        this.gem.rotation.y += this.rotationSpeed;
        this.ring.rotation.z += 0.02;
        this.mesh.position.y += Math.sin(Date.now() * 0.002) * 0.02;
    }

    isInPickupRange(carX, carZ) {
        if (!this.mesh) return false;

        const dx = this.mesh.position.x - carX;
        const dz = this.mesh.position.z - carZ;
        const distance = Math.sqrt(dx * dx + dz * dz);

        return distance < GameConfig.collision.collectibleRadius;
    }
}