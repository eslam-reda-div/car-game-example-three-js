export class ModelLoader {
    constructor() {
        this.loader = null;
    }

    async initialize() {
        if (!window.GLTFLoader) {
            await this.loadGLTFLoaderScript();
        }
        this.loader = new THREE.GLTFLoader();
    }

    loadGLTFLoaderScript() {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js';
            script.onload = () => {
                console.log('✅ GLTFLoader loaded');
                resolve();
            };
            script.onerror = () => {
                reject(new Error('Failed to load GLTFLoader'));
            };
            document.head.appendChild(script);
        });
    }

    async loadModel(path) {
        if (!this.loader) {
            await this.initialize();
        }

        return new Promise((resolve, reject) => {
            this.loader.load(
                path,
                (gltf) => {
                    resolve(gltf);
                },
                (progress) => {
                    if (progress.total > 0) {
                        const percentComplete = (progress.loaded / progress.total) * 100;
                        console.log(`Loading model: ${percentComplete.toFixed(2)}%`);
                    }
                },
                (error) => {
                    console.error('Error loading model:', error);
                    reject(error);
                }
            );
        });
    }

    async loadModels(paths) {
        if (!this.loader) {
            await this.initialize();
        }

        return Promise.all(paths.map(path => this.loadModel(path)));
    }
}