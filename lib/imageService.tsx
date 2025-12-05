

/**
 * Deterministically picks an aspect ratio based on coordinates.
 */
export const getAspectRatio = (x: number, y: number): "1:1" | "3:4" | "4:3" | "16:9" | "9:16" => {
    const ratios: ("1:1" | "3:4" | "4:3" | "16:9" | "9:16")[] = ["1:1", "3:4", "4:3", "16:9", "9:16"];
    // Simple hash
    const index = Math.abs((x * 37 + y * 17) % ratios.length);
    return ratios[index];
}

/**
 * Generates a deterministic "Art Gallery" style title based on coordinates.
 */
export const getDeterministicTitle = (x: number, y: number): string => {
    return "Untitled Artwork";
}

/**
 * Selects a local image based on coordinates.
 */
export const generateAbstractImage = async (x: number, y: number): Promise<string> => {
    // There are 20 images in public/images, named 1.jpg to 20.jpg
    const totalImages = 20;
    // Deterministic selection based on coordinates to ensure the same coordinates always get the same image
    // Using a different multiplier than title to mix it up
    const imageIndex = (Math.abs(x * 7 + y * 13) % totalImages) + 1;
    
    return `/images/${imageIndex}.jpg`;
};

/**
 * Generates a title (deterministic)
 */
export const generateTitle = async (x: number, y: number): Promise<string> => {
    return getDeterministicTitle(x, y);
}
