import {
    GameConfig
} from '../config/GameConfig.js';

export class CameraManager {
    constructor(camera, car) {
        this.camera = camera;
        this.car = car;
        this.currentMode = 0;
        this.modes = GameConfig.camera.modes;
    }

    switchMode() {
        this.currentMode = (this.currentMode + 1) % this.modes.length;
        return this.modes[this.currentMode];
    }

    getCurrentMode() {
        return this.modes[this.currentMode];
    }

    update() {
        const carPos = this.car.getPosition();
        const carRotation = this.car.rotation;
        const speedKmh = this.car.getSpeedKmh();

        let cameraOffset;

        switch (this.currentMode) {
            case 0:
                cameraOffset = new THREE.Vector3(
                    Math.sin(carRotation) * -15,
                    8 + speedKmh * 0.05,
                    Math.cos(carRotation) * -15
                );
                break;

            case 1:
                cameraOffset = new THREE.Vector3(
                    Math.sin(carRotation) * -25,
                    15,
                    Math.cos(carRotation) * -25
                );
                break;

            case 2:
                cameraOffset = new THREE.Vector3(0, 40, -5);
                break;

            case 3:
                const cinematicAngle = carRotation + Math.PI / 4;
                cameraOffset = new THREE.Vector3(
                    Math.sin(cinematicAngle) * -20,
                    12,
                    Math.cos(cinematicAngle) * -20
                );
                break;
        }

        this.camera.position.x = carPos.x + cameraOffset.x;
        this.camera.position.y = carPos.y + cameraOffset.y;
        this.camera.position.z = carPos.z + cameraOffset.z;

        const lookAtOffset = new THREE.Vector3(
            Math.sin(carRotation) * speedKmh * 0.1,
            0,
            Math.cos(carRotation) * speedKmh * 0.1
        );

        this.camera.lookAt(
            carPos.x + lookAtOffset.x,
            carPos.y,
            carPos.z + lookAtOffset.z
        );

        this.camera.fov = GameConfig.camera.fov + speedKmh * 0.15;
        this.camera.updateProjectionMatrix();
    }
}