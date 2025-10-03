import {
    GameConfig
} from '../config/GameConfig.js';

export class SceneManager {
    static instance = null;

    static getInstance() {
        if (!SceneManager.instance) {
            SceneManager.instance = new SceneManager();
        }
        return SceneManager.instance;
    }

    constructor() {
        if (SceneManager.instance) {
            return SceneManager.instance;
        }

        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.sunLight = null;
        this.moonLight = null;
        this.ambientLight = null;

        SceneManager.instance = this;
    }

    initialize() {
        this.createScene();
        this.createCamera();
        this.createRenderer();
        this.createLights();
        this.setupWindowResize();
    }

    createScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(GameConfig.colors.sky);
        this.scene.fog = new THREE.Fog(GameConfig.colors.sky, 0, 300);
    }

    createCamera() {
        const {
            fov,
            near,
            far
        } = GameConfig.camera;
        this.camera = new THREE.PerspectiveCamera(
            fov,
            window.innerWidth / window.innerHeight,
            near,
            far
        );
        this.camera.position.set(0, 10, 15);
        this.camera.lookAt(0, 0, 0);
    }

    createRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.body.appendChild(this.renderer.domElement);
    }

    createLights() {
        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
        this.scene.add(this.ambientLight);

        this.sunLight = new THREE.DirectionalLight(0xfff5e6, 1.2);
        this.sunLight.position.set(100, 100, 50);
        this.sunLight.castShadow = true;
        this.configureShadow(this.sunLight);
        this.scene.add(this.sunLight);

        this.moonLight = new THREE.DirectionalLight(0x4040ff, 0.3);
        this.moonLight.position.set(-100, 100, -50);
        this.moonLight.castShadow = true;
        this.configureShadow(this.moonLight);
        this.moonLight.visible = false;
        this.scene.add(this.moonLight);
    }

    configureShadow(light) {
        light.shadow.camera.left = -150;
        light.shadow.camera.right = 150;
        light.shadow.camera.top = 150;
        light.shadow.camera.bottom = -150;
        light.shadow.mapSize.width = 2048;
        light.shadow.mapSize.height = 2048;
    }

    setupWindowResize() {
        window.addEventListener('resize', this.onWindowResize.bind(this));
    }

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    add(object) {
        this.scene.add(object);
    }

    remove(object) {
        this.scene.remove(object);
    }

    render() {
        this.renderer.render(this.scene, this.camera);
    }

    setBackgroundColor(color) {
        this.scene.background = new THREE.Color(color);
        this.scene.fog.color = this.scene.background;
    }

    getScene() {
        return this.scene;
    }

    getCamera() {
        return this.camera;
    }

    getRenderer() {
        return this.renderer;
    }

    dispose() {
        window.removeEventListener('resize', this.onWindowResize);
        this.renderer.dispose();
    }
}