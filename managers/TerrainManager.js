import {
    GameConfig
} from '../config/GameConfig.js';
import {
    EntityFactory
} from '../factories/EntityFactory.js';
import {
    MathUtils
} from '../utils/MathUtils.js';

export class TerrainManager {
    constructor(scene, collisionManager) {
        this.scene = scene;
        this.collisionManager = collisionManager;
        this.entityFactory = new EntityFactory(scene);

        this.groundTiles = new Map();
        this.tileSize = GameConfig.terrain.tileSize;
        this.viewDistance = GameConfig.terrain.viewDistance;
    }

    getTileKey(x, z) {
        const tileX = Math.floor(x / this.tileSize);
        const tileZ = Math.floor(z / this.tileSize);
        return `${tileX},${tileZ}`;
    }

    createGroundTile(tileX, tileZ) {
        const groundGeometry = new THREE.PlaneGeometry(this.tileSize, this.tileSize);
        const groundMaterial = new THREE.MeshStandardMaterial({
            color: GameConfig.colors.ground,
            roughness: 0.9,
            metalness: 0.1
        });

        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.x = tileX * this.tileSize;
        ground.position.z = tileZ * this.tileSize;
        ground.receiveShadow = true;

        return ground;
    }

    createTileObjects(tileX, tileZ) {
        const entities = [];
        const centerX = tileX * this.tileSize;
        const centerZ = tileZ * this.tileSize;

        const diamondSpacing = GameConfig.terrain.diamondSpacing;
        const diamondsPerRow = Math.floor(this.tileSize / diamondSpacing);

        for (let i = 0; i < diamondsPerRow; i++) {
            for (let j = 0; j < diamondsPerRow; j++) {
                if (tileX === 0 && tileZ === 0 && i < 2 && j < 2) continue;

                const diamond = this.entityFactory.createCollectible();
                diamond.setPosition(
                    centerX - this.tileSize / 2 + i * diamondSpacing + (Math.random() - 0.5) * 5,
                    2,
                    centerZ - this.tileSize / 2 + j * diamondSpacing + (Math.random() - 0.5) * 5
                );
                diamond.addToScene();
                this.collisionManager.addCollectible(diamond);
                entities.push(diamond);
            }
        }

        if (tileX === 0 && tileZ === 0) {
            return entities;
        }

        const numStones = MathUtils.randomInt(
            GameConfig.terrain.stoneCountMin,
            GameConfig.terrain.stoneCountMax
        );

        for (let i = 0; i < numStones; i++) {
            const stone = this.entityFactory.createStone();
            stone.setPosition(
                centerX + (Math.random() - 0.5) * this.tileSize * 0.9,
                stone.getMesh().position.y,
                centerZ + (Math.random() - 0.5) * this.tileSize * 0.9
            );
            stone.addToScene();
            this.collisionManager.addObstacle(stone);
            entities.push(stone);
        }

        const numTrees = MathUtils.randomInt(
            GameConfig.terrain.treeCountMin,
            GameConfig.terrain.treeCountMax
        );

        for (let i = 0; i < numTrees; i++) {
            const tree = this.entityFactory.createTree();
            tree.setPosition(
                centerX + (Math.random() - 0.5) * this.tileSize * 0.9,
                0,
                centerZ + (Math.random() - 0.5) * this.tileSize * 0.9
            );
            tree.addToScene();
            this.collisionManager.addObstacle(tree);
            entities.push(tree);
        }

        const numBushes = MathUtils.randomInt(
            GameConfig.terrain.bushCountMin,
            GameConfig.terrain.bushCountMax
        );

        for (let i = 0; i < numBushes; i++) {
            const bush = this.entityFactory.createBush();
            bush.setPosition(
                centerX + (Math.random() - 0.5) * this.tileSize * 0.9,
                0.5,
                centerZ + (Math.random() - 0.5) * this.tileSize * 0.9
            );
            bush.addToScene();
            entities.push(bush);
        }

        return entities;
    }

    update(carPosition) {
        const carTileX = Math.floor(carPosition.x / this.tileSize);
        const carTileZ = Math.floor(carPosition.z / this.tileSize);

        const tilesToRemove = [];

        for (let [key, tile] of this.groundTiles) {
            const [tileX, tileZ] = key.split(',').map(Number);
            const distance = Math.max(Math.abs(tileX - carTileX), Math.abs(tileZ - carTileZ));

            if (distance > this.viewDistance + 1) {
                tilesToRemove.push(key);
            }
        }

        tilesToRemove.forEach(key => {
            const tile = this.groundTiles.get(key);
            this.scene.remove(tile.ground);

            tile.entities.forEach(entity => {
                entity.removeFromScene();
                this.collisionManager.removeObstacle(entity);
                this.collisionManager.removeCollectible(entity);
            });

            this.groundTiles.delete(key);
        });

        for (let x = carTileX - this.viewDistance; x <= carTileX + this.viewDistance; x++) {
            for (let z = carTileZ - this.viewDistance; z <= carTileZ + this.viewDistance; z++) {
                const key = `${x},${z}`;

                if (!this.groundTiles.has(key)) {
                    const ground = this.createGroundTile(x, z);
                    this.scene.add(ground);

                    const entities = this.createTileObjects(x, z);

                    this.groundTiles.set(key, {
                        ground: ground,
                        entities: entities
                    });
                }
            }
        }
    }

    clear() {
        for (let [key, tile] of this.groundTiles) {
            this.scene.remove(tile.ground);
            tile.entities.forEach(entity => entity.removeFromScene());
        }
        this.groundTiles.clear();
    }
}