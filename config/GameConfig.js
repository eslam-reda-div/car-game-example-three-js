export const GameConfig = {
    physics: {
        maxSpeed: 1.2,
        initialMaxSpeed: 0.3,
        acceleration: 0.02,
        friction: 0.98,
        turnSpeed: 0.03,
        boostAccelerationMultiplier: 2,
        boostSpeedMultiplier: 1.8,
        brakeMultiplier: 0.8,
        reverseSpeedFraction: 0.5
    },

    terrain: {
        tileSize: 100,
        viewDistance: 4,
        stoneCountMin: 8,
        stoneCountMax: 20,
        treeCountMin: 12,
        treeCountMax: 30,
        bushCountMin: 10,
        bushCountMax: 25,
        diamondSpacing: 20
    },

    camera: {
        fov: 75,
        near: 0.1,
        far: 1000,
        modes: ['Behind', 'Far', 'Top-Down', 'Cinematic'],
        offsets: {
            behind: {
                x: 0,
                y: 8,
                z: -15
            },
            far: {
                x: 0,
                y: 15,
                z: -25
            },
            topDown: {
                x: 0,
                y: 40,
                z: -5
            },
            cinematic: {
                x: 0,
                y: 12,
                z: -20,
                angleOffset: Math.PI / 4
            }
        }
    },

    boost: {
        maxEnergy: 100,
        drainRate: 0.05,
        rechargeRate: 0.01,
        cooldown: 1000,
        diamondRecharge: 10
    },

    collision: {
        carRadius: 2.5,
        collectibleRadius: 3,
        impactDamping: -0.3,
        scorePenalty: 1
    },

    scoring: {
        diamondValue: 1,
        speedIncreaseInterval: 3000,
        speedIncreaseAmount: 0.05
    },

    environment: {
        cloudCount: 30,
        cloudRespawnDistance: 600,
        dayNightSpeed: 0.01
    },

    particles: {
        dustLifetime: 1,
        dustDecayRate: 0.02,
        boostLifetime: 1,
        boostDecayRate: 0.04,
        dustSpawnThreshold: 40
    },

    colors: {
        sky: 0x87ceeb,
        carBody: 0xff0000,
        carCabin: 0x1a1a1a,
        carWindow: 0x88ccff,
        ground: 0x3a5f2f,
        stone: 0x808080,
        treeTrunk: 0x4a2511,
        treeFoliage: 0x2d5016,
        bush: 0x3a6022,
        diamond: 0x00ffff,
        diamondEmissive: 0x00aaff
    },

    ui: {
        notificationDuration: 2000,
        minimapSize: 180,
        minimapScale: 0.8,
        minimapViewRadius: 80
    }
};