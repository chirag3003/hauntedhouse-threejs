# Haunted House 👻

A atmospheric 3D scene built with **Three.js** and **Vite**. This project was created as part of a journey into learning 3D web development, focusing on procedural generation, advanced texturing, and lighting.

## 🌟 Features

- **Procedural Graveyard**: 30 unique graves randomly distributed around the house with varied rotations and slight burial depths.
- **Advanced Texturing**: 
  - Implementation of **ARM maps** (Ambient Occlusion, Roughness, Metalness) for realistic surface reflections.
  - **Displacement Mapping** on the floor and door for added geometric depth.
  - **sRGB Color Space** management for accurate color reproduction.
- **Atmospheric Lighting**: 
  - Moonlit ambiance using blue-tinted `AmbientLight` and `DirectionalLight`.
  - Realistic shadows and texture-driven depth.
- **Interactive Controls**: Full 360° exploration using `OrbitControls`.
- **Debug UI**: Integrated `lil-gui` for real-time parameter tweaking.

## 🛠️ Tech Stack

- **Three.js**: 3D Engine
- **Vite**: Frontend Tooling
- **lil-gui**: Debugging Interface
- **JavaScript**: Core Logic

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd hauntedhouse-threejs
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

### Build

Create a production-ready build:
```bash
npm run build
```

## 📖 Learning Highlights

- **Texture Repeat Wrapping**: Efficiently tiling sand and roof textures.
- **Object Grouping**: Organizing the house and graveyard into `THREE.Group` instances for cleaner scene management.
- **Responsive Design**: Automatic canvas resizing and pixel ratio handling for high-DPI screens.

---
*Created during my Three.js learning journey.*
