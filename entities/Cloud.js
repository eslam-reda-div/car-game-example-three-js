import {
    BaseEntity
} from './BaseEntity.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class Cloud extends BaseEntity {
    constructor(scene, carPosition) {
        super(scene);
        this.speed = MathUtils.random(0.05, 0.15);
        this.direction = Math.random() * Math.PI * 2;
        this.create();
        this.randomizePosition(carPosition);
    }

    create() {
        const cloudGroup = new THREE.Group();
        const cloudMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.7
        });

        for (let i = 0; i < 5; i++) {
            const size = MathUtils.random(10, 25);
            const cloudGeometry = new THREE.SphereGeometry(size, 8, 8);
            const cloudPart = new THREE.Mesh(cloudGeometry, cloudMaterial);
            cloudPart.position.set(
                (Math.random() - 0.5) * 30,
                0,
                (Math.random() - 0.5) * 30
            );
            cloudGroup.add(cloudPart);
        }

        this.mesh = cloudGroup;
    }

    randomizePosition(carPosition = {
        x: 0,
        z: 0
    }) {
        this.mesh.position.set(
            carPosition.x + (Math.random() - 0.5) * 1000,
            MathUtils.random(80, 130),
            carPosition.z + (Math.random() - 0.5) * 1000
        );
    }

    update(deltaTime, carPosition) {
        if (!this.mesh) return;

        this.mesh.position.x += Math.cos(this.direction) * this.speed;
        this.mesh.position.z += Math.sin(this.direction) * this.speed;

        const distance = MathUtils.distance2D(
            this.mesh.position.x,
            this.mesh.position.z,
            carPosition.x,
            carPosition.z
        );

        if (distance > 600) {
            const angle = Math.random() * Math.PI * 2;
            const dist = 400;
            this.mesh.position.x = carPosition.x + Math.cos(angle) * dist;
            this.mesh.position.z = carPosition.z + Math.sin(angle) * dist;
        }
    }
}