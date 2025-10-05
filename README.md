# 🚗 3D Car Game

An immersive 3D car racing game built with **Three.js** featuring dynamic terrain generation, day/night cycles, particle effects, and engaging gameplay mechanics.

![Game Banner](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=for-the-badge&logo=webgl&logoColor=white)

## 🎮 Features

### Core Gameplay

- **🏎️ Realistic Car Physics** - Smooth acceleration, braking, drifting, and turning mechanics
- **⚡ Boost System** - Collectible energy-based boost with visual effects
- **💎 Collectibles** - Gather diamonds to increase score and recharge boost
- **🌍 Infinite Terrain** - Procedurally generated endless world with dynamic tile management
- **🚧 Obstacles** - Trees, stones, and bushes to avoid while racing

### Visual Effects

- **🌅 Dynamic Day/Night Cycle** - Real-time lighting changes with sun/moon transitions
- **☁️ Animated Clouds** - Dynamic cloud system with realistic movement
- **💨 Particle Systems** - Dust trails, boost effects, and collision particles
- **💡 Car Headlights** - Toggle-able headlights for night driving
- **🎥 Multiple Camera Views** - 4 different camera perspectives (Behind, Far, Top-Down, Cinematic)

### UI & HUD

- **📊 Real-time Stats** - Distance traveled, top speed, and drift counter
- **🗺️ Minimap** - Bird's-eye view navigation system
- **⚡ Boost Meter** - Visual indicator for boost energy
- **🏆 Score System** - Points for collectibles with collision penalties

## 🎯 Controls

### 🖥️ Desktop Controls

| Key                | Action             |
| ------------------ | ------------------ |
| **⬆️ Arrow Up**    | Accelerate         |
| **⬇️ Arrow Down**  | Brake/Reverse      |
| **⬅️ Arrow Left**  | Turn Left          |
| **➡️ Arrow Right** | Turn Right         |
| **Space**          | Activate Boost     |
| **L**              | Toggle Headlights  |
| **C**              | Change Camera View |

### 📱 Mobile Controls

The game features responsive touch controls for mobile devices with an intuitive on-screen interface:

- **D-Pad (Left Side)** - Movement controls

  - ⬆️ Up Button: Accelerate
  - ⬇️ Down Button: Brake/Reverse
  - ⬅️ Left Button: Turn Left
  - ➡️ Right Button: Turn Right

- **Action Buttons (Right Side)**
  - 🚀 Large Boost Button: Activate boost
  - 🎥 Camera Button: Switch camera views
  - 💡 Lights Button: Toggle headlights

**Features:**

- Responsive design that adapts to different screen sizes
- Touch-optimized controls with visual feedback
- Works on both portrait and landscape orientations
- Optimized UI layout for mobile screens
- Support for iOS and Android devices

## 🚀 Getting Started

### Prerequisites

- Modern web browser with WebGL support (Chrome, Firefox, Edge, Safari)
- Local web server (for development)

### Installation

1. **Clone or download the project**

   ```bash
   git clone <repository-url>
   cd car/project
   ```

2. **Start a local server**

   Using Python 3:

   ```bash
   python -m http.server 8000
   ```

   Using Node.js (http-server):

   ```bash
   npx http-server -p 8000
   ```

   Using PHP:

   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 📁 Project Structure

```
project/
├── index.html              # Main HTML entry point
├── main.js                 # Application initialization
├── style.css               # Styles and UI layout
├── car.glb                 # 3D car model
│
├── config/
│   └── GameConfig.js       # Game configuration and constants
│
├── core/
│   ├── GameManager.js      # Main game loop and coordination
│   ├── InputManager.js     # Keyboard input handling
│   └── SceneManager.js     # Three.js scene setup
│
├── entities/
│   ├── BaseEntity.js       # Base class for all game entities
│   ├── Car.js              # Player car with physics
│   ├── Bush.js             # Bush obstacle
│   ├── Cloud.js            # Animated cloud
│   ├── Collectible.js      # Diamond collectibles
│   ├── Obstacle.js         # Base obstacle class
│   ├── Stone.js            # Stone obstacle
│   └── Tree.js             # Tree obstacle
│
├── factories/
│   └── EntityFactory.js    # Factory pattern for entity creation
│
├── managers/
│   ├── CameraManager.js    # Camera system and view modes
│   ├── CollisionManager.js # Collision detection system
│   ├── ParticleManager.js  # Particle effects management
│   ├── TerrainManager.js   # Terrain generation and management
│   └── UIManager.js        # HUD and UI updates
│
├── systems/
│   ├── EnvironmentSystem.js # Day/night cycle and clouds
│   └── PhysicsSystem.js     # Game physics calculations
│
└── utils/
    ├── EventEmitter.js      # Event system for game events
    ├── MathUtils.js         # Mathematical utility functions
    └── ModelLoader.js       # 3D model loading utilities
```

## 🏗️ Architecture

### Design Patterns

- **Singleton Pattern** - GameManager ensures single instance
- **Factory Pattern** - EntityFactory for creating game objects
- **Observer Pattern** - EventEmitter for decoupled communication
- **Entity-Component System** - BaseEntity with specialized subclasses

### Key Systems

#### 1. **Game Manager**

Central coordinator that manages the game loop and orchestrates all systems.

#### 2. **Scene Manager**

Handles Three.js scene, renderer, lighting, and fog setup.

#### 3. **Terrain Manager**

- Procedural terrain generation
- Tile-based infinite world
- Dynamic entity spawning
- Efficient memory management through tile recycling

#### 4. **Physics System**

- Realistic car movement
- Acceleration and friction
- Collision response
- Speed management

#### 5. **Collision Manager**

- Spatial detection using distance checks
- Entity categorization (collectibles vs obstacles)
- Score updates and penalties

#### 6. **Environment System**

- Day/night cycle with smooth transitions
- Dynamic sun/moon positioning
- Cloud generation and movement
- Atmospheric effects

#### 7. **Camera Manager**

- Multiple camera perspectives
- Smooth camera transitions
- Dynamic camera positioning based on car movement

#### 8. **UI Manager**

- Real-time HUD updates
- Minimap rendering
- Score and statistics display
- Boost meter visualization

## ⚙️ Configuration

The game is highly configurable through `config/GameConfig.js`:

```javascript
// Example: Adjust car physics
physics: {
    maxSpeed: 1.2,
    acceleration: 0.02,
    turnSpeed: 0.03,
    // ... more settings
}

// Example: Modify terrain generation
terrain: {
    tileSize: 100,
    viewDistance: 4,
    stoneCountMin: 8,
    // ... more settings
}
```

### Key Configuration Sections

- **Physics** - Car movement and behavior
- **Terrain** - World generation parameters
- **Camera** - View modes and positioning
- **Boost** - Energy system settings
- **Collision** - Detection and response
- **Environment** - Visual effects
- **Particles** - Effect lifetimes and spawn rates

## 🎨 Customization

### Changing Colors

Edit the `colors` object in `GameConfig.js`:

```javascript
colors: {
    sky: 0x87ceeb,
    carBody: 0xff0000,
    ground: 0x3a5f2f,
    // ... more colors
}
```

### Adjusting Difficulty

Modify terrain density and obstacle counts:

```javascript
terrain: {
    stoneCountMin: 8,    // Increase for more obstacles
    stoneCountMax: 20,
    treeCountMin: 12,
    // ...
}
```

### Camera Behavior

Customize camera positions and angles:

```javascript
camera: {
    offsets: {
        behind: { x: 0, y: 8, z: -15 },
        // Adjust y for height, z for distance
    }
}
```

## 🔧 Development

### Adding New Entities

1. Create a new class extending `BaseEntity`
2. Implement `update()` method
3. Add factory method in `EntityFactory.js`
4. Update `TerrainManager.js` to spawn the entity

### Adding New Features

1. Create system in `/systems` or manager in `/managers`
2. Initialize in `GameManager.js`
3. Update game loop if needed
4. Add configuration in `GameConfig.js`

## 📊 Performance Optimization

- **Tile Recycling** - Reuses terrain tiles instead of creating new ones
- **Frustum Culling** - Only renders visible objects
- **Efficient Collision Detection** - Spatial partitioning for collision checks
- **Particle Pooling** - Reuses particle objects
- **LOD (Implicit)** - Simple geometries for distant objects

## 🐛 Known Limitations

- No mobile touch controls (keyboard only)
- Fixed car model (requires car.glb file)
- No save/load functionality
- Single player only

## 🚀 Future Enhancements

- [ ] Mobile touch controls
- [ ] Multiplayer support
- [ ] Multiple car models and customization
- [ ] Power-ups and special abilities
- [ ] Level/track system
- [ ] Save progress and high scores
- [ ] Sound effects and background music
- [ ] Weather effects (rain, snow)
- [ ] Different terrain biomes
- [ ] AI opponents

## 🛠️ Technologies Used

- **[Three.js](https://threejs.org/)** - 3D graphics library
- **WebGL** - Hardware-accelerated graphics
- **JavaScript ES6+** - Modern JavaScript features
- **CSS3** - Styling and UI
- **GLTF/GLB** - 3D model format

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 👨‍💻 Author

Created with ❤️ using Three.js

## 🙏 Acknowledgments

- Three.js community for excellent documentation
- WebGL for enabling browser-based 3D graphics
- All contributors and testers

---

**Enjoy the game! 🎮🏁**
