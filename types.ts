export interface GridItem {
  id: string; // unique key based on coordinates
  gridX: number;
  gridY: number;
  // Visual properties for randomness
  visuals: {
    offsetX: number;
    offsetY: number;
    rotation: number;
    scale: number;
    depth: number;
    zIndex: number;
  };
}

export interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  initialOffsetX: number;
  initialOffsetY: number;
}

// Configuration for the visuals
// TILE_SIZE equals CELL_SIZE for zero gaps
export const TILE_SIZE = 360;
export const CELL_SIZE = 360;
export const GAP_SIZE = 0;
