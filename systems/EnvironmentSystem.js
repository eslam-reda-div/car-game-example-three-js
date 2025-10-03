import {
    GameConfig
} from '../config/GameConfig.js';
import {
    EntityFactory
} from '../factories/EntityFactory.js';

export class EnvironmentSystem {
    constructor(scene, sceneManager) {
        this.scene = scene;
        this.sceneManager = sceneManager;
        this.entityFactory = new EntityFactory(scene);

        this.clouds = [];
        this.timeOfDay = 0;
    }

    initialize(carPosition) {
        for (let i = 0; i < GameConfig.environment.cloudCount; i++) {
            const cloud = this.entityFactory.createCloud(carPosition);
            cloud.addToScene();
            this.clouds.push(cloud);
        }
    }

    update(deltaTime, carPosition) {
        this.clouds.forEach(cloud => {
            cloud.update(deltaTime, carPosition);
        });
        
        this.updateDayNight();
    }

    updateDayNight() {
        this.sceneManager.sunLight.position.x = 100;
        this.sceneManager.sunLight.position.y = 100;
        this.sceneManager.sunLight.visible = true;
        this.sceneManager.moonLight.visible = false;

        this.sceneManager.setBackgroundColor(GameConfig.colors.sky);
    }

    getTimeOfDayInfo() {
        return {
            icon: '☀️',
            text: 'Day'
        };
    }

    clear() {
        this.clouds.forEach(cloud => cloud.removeFromScene());
        this.clouds = [];
    }
}