// Generate a simple colored logo based on app name/id
export function generateLogoColor(seed: string): string {
  // Simple hash function to get consistent colors
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Generate colors in a nice range (not too dark, not too bright)
  const hue = Math.abs(hash) % 360;
  const saturation = 60 + (Math.abs(hash) % 30); // 60-90%
  const lightness = 45 + (Math.abs(hash) % 15); // 45-60%
  
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

// Generate a gradient background for logos
export function generateLogoGradient(seed: string): string {
  const color1 = generateLogoColor(seed);
  const hash2 = seed.split('').reverse().join('');
  const color2 = generateLogoColor(hash2);
  
  return `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)`;
}
