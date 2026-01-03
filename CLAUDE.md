# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This repository contains two separate projects:

### 1. Snow Tractor Game (Root Directory)
A children's browser game where the player controls a snow plow tractor to clear snow from roads.

**Tech Stack:** Vanilla JavaScript, HTML5 Canvas, Express.js server

### 2. Babylon.js MCP Server (`babylonjs-mcp/`)
An MCP (Model Context Protocol) server that allows Claude Desktop to create and manipulate 3D objects in a Babylon.js scene through text commands.

**Tech Stack:** TypeScript, Babylon.js, React, WebSocket, MCP SDK

---

## Development Commands

### Snow Tractor Game (Root)
```bash
# Start the game server
npm start
# or
npm run dev

# Server runs on http://localhost:3005
# Static files served from root directory
```

### Babylon.js MCP Server (`babylonjs-mcp/`)
```bash
# Install dependencies
npm install

# Build the entire project (browser app + MCP server)
npm run build

# Build only the MCP server
npm run build:server

# Start development server (browser app on port 3000)
npm run dev

# Type check without building
npm run typecheck

# Serve vanilla HTML test page
npm run test:simple
```

**Running the complete MCP system:**
1. Build: `npm run build`
2. Start MCP server: `node dist/mcp-stdio-server.js`
3. In separate terminal, start browser app: `npm run dev`
4. Open browser to http://localhost:3000
5. Configure Claude Desktop with the MCP server path

---

## Architecture

### Snow Tractor Game
- **Single-file architecture**: All game logic in `index.html` using vanilla JavaScript
- **Server**: Simple Express.js static file server (`server.js`)
- **Game mechanics**:
  - Canvas-based 2D rendering with image sprites (tractor, trees, cars)
  - Real-time snow clearing simulation with brush mechanics
  - Touch and keyboard controls
  - Collision detection for objects (trees, lamp posts, cars)
  - Dynamic difficulty via speed control

### Babylon.js MCP Server
Three-tier architecture connecting Claude Desktop → MCP Server → Browser:

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  Claude Desktop │────▶│   MCP Server     │────▶│  Browser App    │
│   (stdio)       │     │  (stdio + WS)    │     │  (Babylon.js)   │
└─────────────────┘     └──────────────────┘     └─────────────────┘
```

**Key Components:**

1. **MCP Server** (`src/mcp-stdio-server.ts`):
   - Communicates with Claude Desktop via stdio transport
   - Manages WebSocket server on port 8080 for browser connections
   - Translates MCP tool calls to browser commands
   - Maintains scene state and handles async command/response flow

2. **Browser Scene Manager** (`src/core/babylon-scene.ts`):
   - Creates and manages 3D objects in Babylon.js scene
   - Handles object selection, deletion, listing
   - Processes commands from WebSocket client

3. **WebSocket Bridge** (`src/core/websocket-client.ts`):
   - Connects browser to MCP server
   - Sends commands and receives responses
   - Syncs scene state with server

4. **Two UI Implementations**:
   - React component: `src/react/BabylonMCP.tsx`
   - Vanilla JS: `src/vanilla/index.ts`

**MCP Tools Exposed:**
- `create_object`: Create 3D shapes (box, sphere, cylinder, cone, torus)
- `delete_object`: Remove objects by name
- `select_object`: Highlight objects
- `list_objects`: Get all scene objects

**TypeScript Configuration:**
- `tsconfig.json`: Main config for browser code (React/Vite)
- `tsconfig.server.json`: Separate config for MCP server (Node.js)
- Uses ES modules throughout

---

## Important Implementation Details

### Snow Tractor Game
- **Image loading**: Tractor, car, and tree images have white background removal via canvas pixel manipulation
- **Scaling**: Dynamic canvas resizing for fullscreen mode while maintaining aspect ratio
- **Touch controls**: Swipe gestures for mobile (horizontal = movement, vertical = speed, tap = jump/shoot)
- **Coordinate system**: Road is centered with symmetric grass/lawn areas on both sides

### Babylon.js MCP Server
- **Async command flow**: MCP server sends commands to browser via WebSocket and awaits responses using Promise-based resolver map
- **Scene state sync**: Browser periodically sends state updates to MCP server
- **Error handling**: 5-second timeout on browser commands
- **Build process**:
  - Vite bundles browser app
  - TypeScript compiles MCP server separately to `dist/`
- **WebSocket protocol**: JSON messages with `type`, `id`, `command`, and `params` fields

### File Paths
- Server.js hardcodes local network IP: `192.168.1.82` (line 23)
- MCP server requires absolute paths in Claude Desktop config
- Image assets in root: `39566.jpg` (tractor), `elka.jpg` (tree), `10382555.png` (car)
