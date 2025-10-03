import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';
import {
    EventEmitter
} from '../utils/EventEmitter.js';

export class CollisionManager extends EventEmitter {
    constructor(car) {
        super();
        this.car = car;
        this.obstacles = [];
        this.collectibles = [];
        this.hasDecreasedScore = false;
    }

    addObstacle(obstacle) {
        this.obstacles.push(obstacle);
    }

    removeObstacle(obstacle) {
        const index = this.obstacles.indexOf(obstacle);
        if (index > -1) {
            this.obstacles.splice(index, 1);
        }
    }

    addCollectible(collectible) {
        this.collectibles.push(collectible);
    }

    removeCollectible(collectible) {
        const index = this.collectibles.indexOf(collectible);
        if (index > -1) {
            this.collectibles.splice(index, 1);
        }
    }

    checkCollisions() {
        const carPos = this.car.getPosition();
        let currentlyColliding = false;

        for (let obstacle of this.obstacles) {
            const obstaclePos = obstacle.getPosition();
            const distance = MathUtils.distance2D(
                carPos.x, carPos.z,
                obstaclePos.x, obstaclePos.z
            );
            const minDistance = GameConfig.collision.carRadius + obstacle.getRadius();

            if (distance < minDistance) {
                currentlyColliding = true;

                const pushBack = minDistance - distance;
                const dx = carPos.x - obstaclePos.x;
                const dz = carPos.z - obstaclePos.z;
                const dist = Math.sqrt(dx * dx + dz * dz);

                if (dist > 0) {
                    const dirX = dx / dist;
                    const dirZ = dz / dist;

                    carPos.x += dirX * pushBack;
                    carPos.z += dirZ * pushBack;
                }

                if (!this.hasDecreasedScore) {
                    this.emit('obstacleCollision', {
                        obstacle
                    });
                    this.hasDecreasedScore = true;
                }

                break;
            }
        }

        if (!currentlyColliding && Math.abs(this.car.speed) > 0.01) {
            this.hasDecreasedScore = false;
        }

        this.checkCollectibles(carPos);

        return currentlyColliding;
    }

    checkCollectibles(carPos) {
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            const collectible = this.collectibles[i];

            if (collectible.isInPickupRange(carPos.x, carPos.z)) {
                this.emit('collectiblePickup', {
                    collectible
                });

                collectible.removeFromScene();
                this.collectibles.splice(i, 1);
            }
        }
    }

    clear() {
        this.obstacles = [];
        this.collectibles = [];
        this.hasDecreasedScore = false;
    }

    getObstacles() {
        return this.obstacles;
    }

    getCollectibles() {
        return this.collectibles;
    }
}