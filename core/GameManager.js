import {
    SceneManager
} from './SceneManager.js';
import {
    InputManager
} from './InputManager.js';
import {
    GameConfig
} from '../config/GameConfig.js';
import {
    Car
} from '../entities/Car.js';
import {
    PhysicsSystem
} from '../systems/PhysicsSystem.js';
import {
    EnvironmentSystem
} from '../systems/EnvironmentSystem.js';
import {
    CollisionManager
} from '../managers/CollisionManager.js';
import {
    TerrainManager
} from '../managers/TerrainManager.js';
import {
    ParticleManager
} from '../managers/ParticleManager.js';
import {
    CameraManager
} from '../managers/CameraManager.js';
import {
    UIManager
} from '../managers/UIManager.js';

export class GameManager {
    static instance = null;

    static getInstance() {
        if (!GameManager.instance) {
            GameManager.instance = new GameManager();
        }
        return GameManager.instance;
    }

    constructor() {
        if (GameManager.instance) {
            return GameManager.instance;
        }

        this.sceneManager = null;
        this.inputManager = null;
        this.uiManager = null;

        this.physicsSystem = null;
        this.environmentSystem = null;
        this.collisionManager = null;
        this.terrainManager = null;
        this.particleManager = null;
        this.cameraManager = null;

        this.car = null;

        this.lastTime = Date.now();
        this.isRunning = false;

        GameManager.instance = this;
    }

    async initialize() {
        this.sceneManager = SceneManager.getInstance();
        this.sceneManager.initialize();

        this.inputManager = InputManager.getInstance();
        this.uiManager = new UIManager();

        this.uiManager.showNotification('🚗 Loading car model...');

        this.car = new Car(this.sceneManager.getScene());
        await this.car.create();

        this.collisionManager = new CollisionManager(this.car);
        this.terrainManager = new TerrainManager(
            this.sceneManager.getScene(),
            this.collisionManager
        );
        this.particleManager = new ParticleManager(this.sceneManager.getScene());
        this.cameraManager = new CameraManager(
            this.sceneManager.getCamera(),
            this.car
        );

        this.physicsSystem = new PhysicsSystem(this.car, this.inputManager);
        this.environmentSystem = new EnvironmentSystem(
            this.sceneManager.getScene(),
            this.sceneManager
        );

        this.environmentSystem.initialize(this.car.getPosition());

        this.terrainManager.update(this.car.getPosition());

        this.setupEventListeners();

        this.isRunning = true;
        this.gameLoop();
    }

    setupEventListeners() {
        this.inputManager.on('cameraSwitch', () => {
            const mode = this.cameraManager.switchMode();
            this.uiManager.showNotification(`Camera: ${mode}`);
        });

        this.inputManager.on('lightsToggle', () => {
            const isOn = this.car.toggleHeadlights();
            this.uiManager.showNotification(isOn ? '💡 Lights ON' : '🌑 Lights OFF');
        });

        this.collisionManager.on('obstacleCollision', (data) => {
            this.physicsSystem.handleCollision();
            this.uiManager.subtractScore(GameConfig.collision.scorePenalty);
            this.uiManager.showNotification('💥 Crash! -1 point');
        });

        this.collisionManager.on('collectiblePickup', (data) => {
            this.uiManager.addScore(GameConfig.scoring.diamondValue);
            this.car.boostEnergy = Math.min(
                GameConfig.boost.maxEnergy,
                this.car.boostEnergy + GameConfig.boost.diamondRecharge
            );
            this.uiManager.showNotification('💎 +1 Diamond!');
        });
    }

    gameLoop() {
        if (!this.isRunning) return;

        requestAnimationFrame(this.gameLoop.bind(this));

        const currentTime = Date.now();
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        this.update(deltaTime);
        this.render();
    }

    update(deltaTime) {
        this.physicsSystem.update(deltaTime);

        const {
            prevX,
            prevZ
        } = this.physicsSystem.moveCar();

        const isColliding = this.collisionManager.checkCollisions();
        if (isColliding) {
            this.physicsSystem.revertPosition(prevX, prevZ);
        }

        this.car.updateStats(deltaTime);

        if (this.physicsSystem.updateSpeedIncrease(deltaTime)) {
            this.uiManager.showNotification('🚗 Max Speed Increased!');
        }

        this.terrainManager.update(this.car.getPosition());

        this.particleManager.update(deltaTime);
        this.particleManager.spawnCarParticles(this.car);

        this.environmentSystem.update(deltaTime, this.car.getPosition());

        this.cameraManager.update();

        this.updateUI();
    }

    updateUI() {
        const speedKmh = this.car.getSpeedKmh();

        this.uiManager.updateSpeed(speedKmh, this.car.currentMaxSpeed);
        this.uiManager.updateBoostBar(this.car.boostEnergy, this.car.isBoosting);
        this.uiManager.updateStats(
            this.car.totalDistance,
            this.car.topSpeed,
            this.car.driftScore
        );

        const timeInfo = this.environmentSystem.getTimeOfDayInfo();
        this.uiManager.updateTimeOfDay(timeInfo.icon, timeInfo.text);

        this.uiManager.updateMinimap(
            this.car.getPosition(),
            this.car.rotation,
            this.collisionManager.getObstacles(),
            this.collisionManager.getCollectibles()
        );
    }

    render() {
        this.sceneManager.render();
    }

    pause() {
        this.isRunning = false;
    }

    resume() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.lastTime = Date.now();
            this.gameLoop();
        }
    }

    dispose() {
        this.isRunning = false;
        this.inputManager.dispose();
        this.sceneManager.dispose();
        this.collisionManager.clearAll();
        this.terrainManager.clear();
        this.particleManager.clear();
        this.environmentSystem.clear();
    }
}