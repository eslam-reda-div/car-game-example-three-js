import {
    GameConfig
} from '../config/GameConfig.js';
import {
    ModelLoader
} from '../utils/ModelLoader.js';

export class Car {
    constructor(scene) {
        this.scene = scene;
        this.mesh = null;
        this.carModel = null;
        this.wheels = [];
        this.exhausts = [];
        this.headlights = [];

        this.speed = 0;
        this.rotation = 0;
        this.currentMaxSpeed = GameConfig.physics.initialMaxSpeed;
        this.driftFactor = 0;

        this.boostEnergy = GameConfig.boost.maxEnergy;
        this.isBoosting = false;
        this.boostCooldown = 0;

        this.totalDistance = 0;
        this.topSpeed = 0;
        this.driftScore = 0;

        this.headlightsOn = false;

        this.isLoaded = false;

    }

    async create() {
        const carGroup = new THREE.Group();

        try {
            const modelLoader = new ModelLoader();
            const gltf = await modelLoader.loadModel('./car.glb');

            this.carModel = gltf.scene;

            const box = new THREE.Box3().setFromObject(this.carModel);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());

            console.log('🚗 Model size:', size);
            console.log('🚗 Model center:', center);

            const desiredLength = 10;
            const currentLength = Math.max(size.x, size.z);
            const scale = desiredLength / currentLength;

            this.carModel.scale.set(scale, scale, scale);

            this.carModel.position.set(
                -center.x * scale,
                -center.y * scale + 1,
                -center.z * scale
            );

            this.carModel.traverse((child) => {
                if (child.isMesh) {
                    child.castShadow = true;
                    child.receiveShadow = true;
                }
            });

            carGroup.add(this.carModel);

            console.log('✅ Car model loaded and scaled by:', scale.toFixed(2) + 'x');
            console.log('✅ Car position in scene:', carGroup.position);
            console.log('✅ Model rotation:', this.carModel.rotation.y, 'radians');
        } catch (error) {
            console.error('❌ Error loading car model, using fallback geometry:', error);
            this.createFallbackCar(carGroup);
        }

        this.findWheelsInModel();

        this.createExhaustPositions();

        carGroup.position.y = 0.5;
        carGroup.userData.radius = GameConfig.collision.carRadius;

        this.mesh = carGroup;
        this.scene.add(carGroup);

        this.createHeadlights();

        this.isLoaded = true;
    }

    createFallbackCar(carGroup) {
        console.log('Creating fallback car geometry...');

        const bodyGeometry = new THREE.BoxGeometry(2, 1, 4);
        const bodyMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.carBody,
            metalness: 0.7,
            roughness: 0.3
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.5;
        body.castShadow = true;
        carGroup.add(body);

        const cabinGeometry = new THREE.BoxGeometry(1.5, 0.8, 2);
        const cabinMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.carCabin,
            metalness: 0.5,
            roughness: 0.5
        });
        const cabin = new THREE.Mesh(cabinGeometry, cabinMaterial);
        cabin.position.y = 1.2;
        cabin.position.z = -0.3;
        cabin.castShadow = true;
        carGroup.add(cabin);

        const windowMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.carWindow,
            metalness: 0.9,
            roughness: 0.1,
            transparent: true,
            opacity: 0.6
        });

        const frontWindowGeometry = new THREE.PlaneGeometry(1.4, 0.7);
        const frontWindow = new THREE.Mesh(frontWindowGeometry, windowMaterial);
        frontWindow.position.set(0, 1.2, 0.7);
        carGroup.add(frontWindow);

        const spoilerGeometry = new THREE.BoxGeometry(1.8, 0.1, 0.3);
        const spoiler = new THREE.Mesh(spoilerGeometry, bodyMaterial);
        spoiler.position.set(0, 1.5, -2);
        spoiler.castShadow = true;
        carGroup.add(spoiler);

        this.createFallbackWheels(carGroup);
    }

    findWheelsInModel() {
        if (!this.carModel) return;

        this.wheels = [];

        const wheelPatterns = [
            'wheel', 'tire', 'tyre', 'rim',
            'fl_wheel', 'fr_wheel', 'rl_wheel', 'rr_wheel', 
            'lf_tire', 'rf_tire', 'lr_tire', 'rr_tire'
        ];

        this.carModel.traverse((child) => {
            if (child.isMesh) {
                const nameLower = child.name.toLowerCase();

                const hasWheelName = wheelPatterns.some(pattern => {
                    return nameLower === pattern ||
                        nameLower.startsWith(pattern + '_') ||
                        nameLower.endsWith('_' + pattern) ||
                        nameLower.includes('_' + pattern + '_');
                });

                if (hasWheelName && this.wheels.length < 4) { 
                    this.wheels.push(child);
                    console.log('✅ Found actual wheel:', child.name);
                }
            }
        });

        console.log(`Found ${this.wheels.length} wheels in model`);

        if (this.wheels.length === 0) {
            console.log('⚠️ No wheels found in model - wheel animation disabled');
        }
    }

    createExhaustPositions() {
        this.exhausts = [
            new THREE.Vector3(-0.6, 0.3, -2.2),
            new THREE.Vector3(0.6, 0.3, -2.2)
        ];
    }

    createFallbackWheels(carGroup) {
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            metalness: 0.8,
            roughness: 0.2
        });

        const wheelPositions = [{
                x: -1,
                y: 0.4,
                z: 1.2
            },
            {
                x: 1,
                y: 0.4,
                z: 1.2
            },
            {
                x: -1,
                y: 0.4,
                z: -1.2
            },
            {
                x: 1,
                y: 0.4,
                z: -1.2
            }
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.castShadow = true;
            carGroup.add(wheel);
            this.wheels.push(wheel);
        });
    }

    createFallbackWheels(carGroup) {
        const wheelGeometry = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
        const wheelMaterial = new THREE.MeshStandardMaterial({
            color: 0x1a1a1a,
            metalness: 0.8,
            roughness: 0.2
        });

        const wheelPositions = [{
                x: -1,
                y: 0.4,
                z: 1.2
            },
            {
                x: 1,
                y: 0.4,
                z: 1.2
            },
            {
                x: -1,
                y: 0.4,
                z: -1.2
            },
            {
                x: 1,
                y: 0.4,
                z: -1.2
            }
        ];

        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
            wheel.rotation.z = Math.PI / 2;
            wheel.position.set(pos.x, pos.y, pos.z);
            wheel.castShadow = true;
            carGroup.add(wheel);
            this.wheels.push(wheel);
        });
    }

    createExhausts(carGroup) {
        const exhaustGeometry = new THREE.CylinderGeometry(0.1, 0.12, 0.4, 8);
        const exhaustMaterial = new THREE.MeshStandardMaterial({
            color: 0x333333,
            metalness: 0.9,
            roughness: 0.1
        });

        [-0.6, 0.6].forEach(x => {
            const exhaust = new THREE.Mesh(exhaustGeometry, exhaustMaterial);
            exhaust.rotation.x = Math.PI / 2;
            exhaust.position.set(x, 0.3, -2.2);
            carGroup.add(exhaust);
            this.exhausts.push(exhaust.position);
        });
    }

    createHeadlights() {
        const positions = [{
                x: -0.7,
                y: 0.6,
                z: 2
            },
            {
                x: 0.7,
                y: 0.6,
                z: 2
            }
        ];

        positions.forEach(pos => {
            const light = new THREE.SpotLight(0xffffcc, 1.5, 50, Math.PI / 6, 0.5, 2);
            light.position.set(pos.x, pos.y, pos.z);
            light.castShadow = true;
            light.visible = false;
            this.mesh.add(light);

            const target = new THREE.Object3D();
            target.position.set(pos.x, pos.y, pos.z + 10);
            this.mesh.add(target);
            light.target = target;

            this.headlights.push(light);
        });
    }

    toggleHeadlights() {
        this.headlightsOn = !this.headlightsOn;
        this.headlights.forEach(light => light.visible = this.headlightsOn);
        return this.headlightsOn;
    }

    updateWheelRotation() {
        const wheelRotation = this.speed * 3;
        this.wheels.forEach(wheel => {
            wheel.rotation.x += wheelRotation;
        });
    }

    updateTilt(turningLeft, turningRight) {
        this.mesh.rotation.z = 0;
    }

    getPosition() {
        return this.mesh.position;
    }

    setPosition(x, y, z) {
        this.mesh.position.set(x, y, z);
    }

    getExhaustWorldPositions() {
        return this.exhausts.map(exhaustPos => {
            const worldPos = new THREE.Vector3();
            this.mesh.localToWorld(worldPos.copy(exhaustPos));
            return worldPos;
        });
    }

    getSpeedKmh() {
        return Math.abs(this.speed * 100);
    }

    updateStats(deltaTime) {
        const speedKmh = this.getSpeedKmh();

        if (speedKmh > this.topSpeed) {
            this.topSpeed = Math.floor(speedKmh);
        }

        if (this.driftFactor > 0.5) {
            this.driftScore += this.driftFactor * deltaTime * 0.001;
        }
    }

    getMesh() {
        return this.mesh;
    }
}