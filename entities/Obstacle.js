import {
    BaseEntity
} from './BaseEntity.js';

export class Obstacle extends BaseEntity {
    constructor(scene, radius = 1) {
        super(scene);
        this.radius = radius;
    }

    create() {
        throw new Error('create() must be implemented by subclass');
    }

    setObstacleProperties() {
        if (this.mesh) {
            this.mesh.userData.isObstacle = true;
            this.mesh.userData.radius = this.radius;
        }
    }

    getRadius() {
        return this.radius;
    }

    isInRange(x, z, range) {
        if (!this.mesh) return false;

        const dx = this.mesh.position.x - x;
        const dz = this.mesh.position.z - z;
        const distance = Math.sqrt(dx * dx + dz * dz);

        return distance < range;
    }
}