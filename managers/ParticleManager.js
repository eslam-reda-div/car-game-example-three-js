import {
    GameConfig
} from '../config/GameConfig.js';

export class ParticleManager {
    constructor(scene) {
        this.scene = scene;
        this.dustParticles = [];
        this.boostParticles = [];
    }

    createDustParticle(x, z) {
        const particleGeometry = new THREE.SphereGeometry(0.2, 4, 4);
        const particleMaterial = new THREE.MeshBasicMaterial({
            color: 0x8b7355,
            transparent: true,
            opacity: 0.6
        });

        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(
            x + (Math.random() - 0.5) * 2,
            0.2,
            z + (Math.random() - 0.5) * 2
        );

        particle.userData.velocity = {
            x: (Math.random() - 0.5) * 0.1,
            y: Math.random() * 0.15 + 0.05,
            z: (Math.random() - 0.5) * 0.1
        };
        particle.userData.life = GameConfig.particles.dustLifetime;

        this.scene.add(particle);
        this.dustParticles.push(particle);
    }

    createBoostParticle(x, y, z, rotation) {
        const particleGeometry = new THREE.SphereGeometry(0.3, 4, 4);
        const particleMaterial = new THREE.MeshBasicMaterial({
            color: Math.random() > 0.5 ? 0xff00ff : 0x00ffff,
            transparent: true,
            opacity: 0.8
        });

        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        particle.position.set(x, y, z);

        const angle = rotation + Math.PI + (Math.random() - 0.5) * 0.5;
        particle.userData.velocity = {
            x: Math.sin(angle) * 0.3,
            y: Math.random() * 0.1,
            z: Math.cos(angle) * 0.3
        };
        particle.userData.life = GameConfig.particles.boostLifetime;

        this.scene.add(particle);
        this.boostParticles.push(particle);
    }

    update(deltaTime) {
        for (let i = this.dustParticles.length - 1; i >= 0; i--) {
            const particle = this.dustParticles[i];

            particle.position.x += particle.userData.velocity.x;
            particle.position.y += particle.userData.velocity.y;
            particle.position.z += particle.userData.velocity.z;

            particle.userData.velocity.y -= 0.01;
            particle.userData.life -= GameConfig.particles.dustDecayRate;
            particle.material.opacity = particle.userData.life * 0.6;

            if (particle.userData.life <= 0) {
                this.scene.remove(particle);
                this.dustParticles.splice(i, 1);
            }
        }

        for (let i = this.boostParticles.length - 1; i >= 0; i--) {
            const particle = this.boostParticles[i];

            particle.position.x += particle.userData.velocity.x;
            particle.position.y += particle.userData.velocity.y;
            particle.position.z += particle.userData.velocity.z;

            particle.userData.life -= GameConfig.particles.boostDecayRate;
            particle.material.opacity = particle.userData.life * 0.8;
            particle.scale.multiplyScalar(0.95);

            if (particle.userData.life <= 0) {
                this.scene.remove(particle);
                this.boostParticles.splice(i, 1);
            }
        }
    }

    spawnCarParticles(car) {
        const speedKmh = car.getSpeedKmh();

        if (speedKmh > GameConfig.particles.dustSpawnThreshold && Math.random() < 0.3) {
            const pos = car.getPosition();
            this.createDustParticle(pos.x, pos.z);
        }

        if (car.isBoosting) {
            const exhaustPositions = car.getExhaustWorldPositions();
            exhaustPositions.forEach(pos => {
                this.createBoostParticle(pos.x, pos.y, pos.z, car.rotation);
            });
        }
    }

    clear() {
        this.dustParticles.forEach(particle => this.scene.remove(particle));
        this.boostParticles.forEach(particle => this.scene.remove(particle));
        this.dustParticles = [];
        this.boostParticles = [];
    }
}