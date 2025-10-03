export class BaseEntity {
    constructor(scene) {
        this.scene = scene;
        this.mesh = null;
        this.isActive = true;
    }

    create() {
        throw new Error('create() must be implemented by subclass');
    }

    update(deltaTime) {
        // Default empty implementation
    }

    getPosition() {
        return this.mesh ? this.mesh.position : null;
    }

    setPosition(x, y, z) {
        if (this.mesh) {
            this.mesh.position.set(x, y, z);
        }
    }

    addToScene() {
        if (this.mesh && this.scene) {
            this.scene.add(this.mesh);
        }
    }

    removeFromScene() {
        if (this.mesh && this.scene) {
            this.scene.remove(this.mesh);
        }
    }

    getMesh() {
        return this.mesh;
    }

    dispose() {
        this.removeFromScene();
        this.isActive = false;
    }
}