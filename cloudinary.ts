
/**
 * Mock Cloudinary upload utility.
 * In a real app, this would use the Cloudinary SDK or signed upload presets.
 * 
 * Flow:
 * 1. Receives a File object from the client.
 * 2. Simulates an asynchronous upload process.
 * 3. Returns a URL that represents the stored asset.
 */
export async function uploadToCloudinary(file: File): Promise<string> {
  // Simulate network delay for a realistic feel
  await new Promise((resolve) => setTimeout(resolve, 2000));
  
  // Create a pseudo-random seed based on the filename to maintain some consistency in the prototype
  const seed = Math.abs(file.name.split('').reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a }, 0));
  const isVideo = file.type.startsWith('video');
  
  // Use a different seed base for video vs image to differentiate in UI if needed
  const finalSeed = isVideo ? `vid_${seed}` : `img_${seed}`;
  
  // Return a mock asset URL from Picsum (since we don't have a real storage backend yet)
  // In production, this would be a URL pointing to Cloudinary or Firebase Storage.
  return `https://picsum.photos/seed/${finalSeed}/1080/1920`;
}
