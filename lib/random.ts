

/**
 * Generates a deterministic pseudo-random number between 0 and 1 based on x, y coordinates.
 * This ensures that a specific grid cell always renders with the same "random" properties.
 */
export function deterministicRandom(x: number, y: number, seedModifier: number = 0): number {
    const seed = x * 12.9898 + y * 78.233 + seedModifier * 43758.5453;
    return Math.abs((Math.sin(seed) * 43758.5453123) % 1);
}

/**
 * Generates visual properties for a tile based on its grid coordinates.
 */
export function getVisualProperties(x: number, y: number) {
    // For a strict zero-gap grid, we must remove relative depth variations.
    // Setting depth to 1 ensures the entire wall moves in unison with the mouse (parallax effect),
    // but individual tiles do not separate or overlap.
    
    return {
        offsetX: 0,
        offsetY: 0,
        rotation: 0, 
        scale: 1,
        depth: 1, // Constant depth to prevent gaps from appearing during mouse movement
        zIndex: 1,
    };
}
