import {
    Stone
} from '../entities/Stone.js';
import {
    Tree
} from '../entities/Tree.js';
import {
    Bush
} from '../entities/Bush.js';
import {
    Collectible
} from '../entities/Collectible.js';
import {
    Cloud
} from '../entities/Cloud.js';

export class EntityFactory {
    constructor(scene) {
        this.scene = scene;
    }

    createStone() {
        return new Stone(this.scene);
    }

    createTree() {
        return new Tree(this.scene);
    }

    createBush() {
        return new Bush(this.scene);
    }

    createCollectible() {
        return new Collectible(this.scene);
    }

    createCloud(carPosition) {
        return new Cloud(this.scene, carPosition);
    }

    createMultiple(type, count, carPosition = null) {
        const entities = [];
        for (let i = 0; i < count; i++) {
            let entity = null;
            switch (type) {
                case 'stone':
                    entity = this.createStone();
                    break;
                case 'tree':
                    entity = this.createTree();
                    break;
                case 'bush':
                    entity = this.createBush();
                    break;
                case 'collectible':
                    entity = this.createCollectible();
                    break;
                case 'cloud':
                    entity = this.createCloud(carPosition);
                    break;
            }
            if (entity) {
                entities.push(entity);
            }
        }
        return entities;
    }
}