import {
    GameConfig
} from '../config/GameConfig.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class PhysicsSystem {
    constructor(car, inputManager) {
        this.car = car;
        this.inputManager = inputManager;
        this.speedIncreaseTimer = 0;
    }

    update(deltaTime) {
        const input = this.inputManager.getInputState();

        this.updateBoost(input, deltaTime);

        const currentAcceleration = this.car.isBoosting ?
            GameConfig.physics.acceleration * GameConfig.physics.boostAccelerationMultiplier :
            GameConfig.physics.acceleration;

        const boostSpeedMultiplier = this.car.isBoosting ?
            GameConfig.physics.boostSpeedMultiplier : 1;

        if (input.forward) {
            this.car.speed += currentAcceleration;
        }
        if (input.backward) {
            this.car.speed -= currentAcceleration * GameConfig.physics.brakeMultiplier;
        }

        this.car.speed *= GameConfig.physics.friction;

        const maxSpeed = this.car.currentMaxSpeed * boostSpeedMultiplier;
        const minSpeed = -this.car.currentMaxSpeed * GameConfig.physics.reverseSpeedFraction;
        this.car.speed = MathUtils.clamp(this.car.speed, minSpeed, maxSpeed);

        this.updateRotation(input);

        this.car.updateWheelRotation();

        this.car.updateTilt(input.left, input.right);

        this.updateSpeedIncrease(deltaTime);

        return {
            speed: this.car.speed,
            rotation: this.car.rotation,
            driftFactor: this.car.driftFactor
        };
    }

    updateBoost(input, deltaTime) {
        if (input.boost && this.car.boostEnergy > 0 && !this.car.isBoosting && this.car.boostCooldown <= 0) {
            this.car.isBoosting = true;
        }

        if (this.car.isBoosting) {
            this.car.boostEnergy -= deltaTime * GameConfig.boost.drainRate;
            if (this.car.boostEnergy <= 0 || !input.boost) {
                this.car.isBoosting = false;
                this.car.boostCooldown = GameConfig.boost.cooldown;
            }
        } else {
            this.car.boostEnergy = Math.min(
                GameConfig.boost.maxEnergy,
                this.car.boostEnergy + deltaTime * GameConfig.boost.rechargeRate
            );
        }

        if (this.car.boostCooldown > 0) {
            this.car.boostCooldown -= deltaTime;
        }
    }

    updateRotation(input) {
        const speedFactor = Math.abs(this.car.speed) / this.car.currentMaxSpeed;
        const currentTurnSpeed = GameConfig.physics.turnSpeed * (0.5 + speedFactor * 0.5);

        if (input.left && Math.abs(this.car.speed) > 0.01) {
            this.car.rotation += currentTurnSpeed * Math.sign(this.car.speed);
            this.updateDrift(speedFactor);
        } else if (input.right && Math.abs(this.car.speed) > 0.01) {
            this.car.rotation -= currentTurnSpeed * Math.sign(this.car.speed);
            this.updateDrift(speedFactor);
        } else {
            this.car.driftFactor *= 0.95;
        }

        this.car.getMesh().rotation.y = this.car.rotation;
    }

    updateDrift(speedFactor) {
        if (speedFactor > 0.6 && Math.abs(this.car.speed) > 0.3) {
            this.car.driftFactor = Math.min(this.car.driftFactor + 0.1, 1);
        } else {
            this.car.driftFactor *= 0.9;
        }
    }

    updateSpeedIncrease(deltaTime) {
        if (Math.abs(this.car.speed) > 0.05) {
            this.speedIncreaseTimer += deltaTime;
            if (this.speedIncreaseTimer >= GameConfig.scoring.speedIncreaseInterval &&
                this.car.currentMaxSpeed < GameConfig.physics.maxSpeed) {
                this.car.currentMaxSpeed = Math.min(
                    this.car.currentMaxSpeed + GameConfig.scoring.speedIncreaseAmount,
                    GameConfig.physics.maxSpeed
                );
                this.speedIncreaseTimer = 0;
                return true;
            }
        } else {
            this.speedIncreaseTimer = 0;
            if (this.car.currentMaxSpeed > GameConfig.physics.initialMaxSpeed) {
                this.car.currentMaxSpeed = Math.max(
                    this.car.currentMaxSpeed - 0.01,
                    GameConfig.physics.initialMaxSpeed
                );
            }
        }
        return false;
    }

    handleCollision() {
        this.car.speed *= GameConfig.collision.impactDamping;
    }

    moveCar() {
        const prevX = this.car.getPosition().x;
        const prevZ = this.car.getPosition().z;

        const newX = prevX + Math.sin(this.car.rotation) * this.car.speed;
        const newZ = prevZ + Math.cos(this.car.rotation) * this.car.speed;

        this.car.setPosition(newX, this.car.getPosition().y, newZ);

        const distance = MathUtils.distance2D(prevX, prevZ, newX, newZ);
        this.car.totalDistance += distance;

        return {
            prevX,
            prevZ,
            distance
        };
    }

    revertPosition(prevX, prevZ) {
        this.car.setPosition(prevX, this.car.getPosition().y, prevZ);
    }
}