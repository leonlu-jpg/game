# Roguelite Beat-'Em-Up Game

A browser-based roguelite game built with **Three.js** and **TypeScript**, combining the horde survival mechanics of *Vampire Survivors* with the active combat system of *Final Fight*.

## 🎮 Game Overview

This is a top-down, 2D pixel-art style roguelite where you control a character fighting against endless waves of enemies. Defeat enemies to collect experience tokens, level up, and choose powerful upgrades to survive as long as possible.

### Core Features

- **Active Combat System**: Press attack buttons to punch and kick enemies (not auto-attack)
- **Top-Down Movement**: 360-degree movement freedom using WASD or Arrow keys
- **Roguelite Progression**: Level up system with random upgrade choices
- **Horde Survival**: Enemies spawn continuously with increasing difficulty
- **Experience System**: Collect XP tokens dropped by defeated enemies
- **Upgrade System**: Choose from 3 random upgrades each level (Damage, Speed, Vitality)

## 🏗️ Architecture & Design

### Technology Stack

- **Three.js**: 3D rendering library used with orthographic camera for 2D gameplay
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and dev server

### Project Structure

```
src/
├── main.ts              # Entry point
├── Game.ts              # Main game loop and orchestration
├── Constants.ts         # Game configuration constants
├── InputManager.ts      # Keyboard input handling
├── EntityManager.ts     # Entity lifecycle management
├── Entity.ts            # Base entity class
├── Player.ts            # Player character with combat states
├── Enemy.ts             # Enemy AI and behavior
├── EnemySpawner.ts      # Enemy spawning system with object pooling
├── ExperienceToken.ts   # XP pickup with magnetic attraction
├── UIManager.ts         # HUD and modal UI management
└── AssetLoader.ts       # Texture loading utilities
```

### Design Patterns

#### 1. **Entity Component System (Simplified)**
- `Entity` base class provides common properties (position, collision radius, update loop)
- `Player`, `Enemy`, and `ExperienceToken` extend `Entity`
- `EntityManager` handles centralized update and cleanup

#### 2. **Object Pooling**
- Enemies are pooled and reused to maintain performance with high entity counts
- When an enemy dies, it returns to the pool instead of being destroyed
- Prevents garbage collection overhead during intense gameplay

#### 3. **State Machine Pattern**
- Player uses explicit states: `IDLE`, `MOVING`, `ATTACKING`
- State transitions control animation, movement speed, and combat logic

#### 4. **Observer Pattern**
- Enemies have `onDeath` callbacks for token spawning
- Level-up events trigger UI modals and pause game state

### Rendering Approach

- **Orthographic Camera**: Provides true 2D perspective (no depth distortion)
- **Pixel Art Rendering**: Uses `THREE.NearestFilter` for crisp, non-blurred textures
- **Camera Follow**: Smoothly tracks player position for infinite world feel

### Game Loop

```
requestAnimationFrame
  ├── Calculate delta time
  ├── Update (if not paused/game over)
  │   ├── EntityManager.update()
  │   ├── EnemySpawner.update()
  │   ├── Handle token pickup & magnetism
  │   ├── Check collisions (player attacks vs enemies, enemies vs player)
  │   └── Update camera position
  ├── Update UI (HP, XP, Level)
  └── Render scene
```

### Collision Detection

- **Player Attacks**: Box3 AABB intersection between attack hitbox and enemy bodies
- **Enemy Damage**: Circle-circle collision using distance squared (optimized)
- **Token Pickup**: Distance-based with magnetic pull when in range

### Combat Mechanics

1. **Attack States**: Player enters ATTACKING state with fixed duration (0.3s)
2. **Hit Registration**: UUID tracking prevents hitting same enemy multiple times per swing
3. **Invulnerability Frames**: Player gets 1 second of i-frames after taking damage (with blink effect)
4. **Knockback**: Enemies are pushed back when hit for visual feedback

### Progression System

- **XP Requirements**: Exponential scaling (base × 1.5 per level)
- **Level Up**: Pauses game and presents 3 upgrade options
- **Upgrade Types**:
  - **Strength Training**: +5 Damage
  - **Cardio**: +10% Movement Speed
  - **Vitality**: +50 HP heal + 20 Max HP increase

## 🚀 How to Run Locally

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

### Installation & Setup

1. **Clone or navigate to the project directory**:
   ```bash
   cd game
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5173
   ```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The output will be in the `dist/` folder.

To preview the production build:

```bash
npm run preview
```

## 🎯 Controls

| Action | Keys |
|--------|------|
| **Move Up** | `W` or `↑` |
| **Move Down** | `S` or `↓` |
| **Move Left** | `A` or `←` |
| **Move Right** | `D` or `→` |
| **Attack** | `Space` or `J` |
| **Secondary Attack** | `K` (reserved for future use) |

## 🎨 Visual Style

- **Pixel Art Aesthetic**: Simple colored boxes as placeholder sprites
- **Color Coding**:
  - 🟢 **Green**: Player character
  - 🟣 **Magenta**: Enemies
  - 🔴 **Red Wireframe**: Attack hitbox (visible during attacks)
  - 🔵 **Cyan**: Experience tokens
- **Camera**: Orthographic projection for true 2D feel
- **Background**: Dark gray (#333333)

## 🔮 Future Enhancements

Potential features to expand the game:

- **Sprite Animations**: Replace colored boxes with actual pixel art sprites
- **More Enemy Types**: Ranged enemies, bosses, different behaviors
- **Special Moves**: Unlockable abilities (dash, area attacks, projectiles)
- **Sound Effects & Music**: Audio feedback for combat and ambiance
- **Procedural Levels**: Different biomes or arenas
- **Persistent Upgrades**: Meta-progression between runs
- **Combo System**: Chain attacks for bonus damage
- **Particle Effects**: Visual polish for hits, deaths, level-ups

## 📝 Development Notes

### Performance Optimizations

- Object pooling for enemies prevents GC spikes
- Distance-squared calculations avoid expensive `sqrt()` calls
- Entity culling could be added for off-screen entities
- Spatial hashing could optimize collision detection at scale

### Known Limitations

- No sprite sheets or animations yet (uses simple geometry)
- Fixed spawn rate curve (could be more dynamic)
- Limited upgrade variety (only 3 types)
- No save/load system

## 📄 License

This project is open source and available for educational purposes.

---

**Built with ❤️ using Three.js and TypeScript**

