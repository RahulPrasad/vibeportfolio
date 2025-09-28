const fs = require('fs');
const path = require('path');

// Create placeholder SVG images
const createPlaceholder = (width, height, text, filename, color = '#3b82f6') => {
  const svg = `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${color}CC;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#grad)"/>
  <text x="${width/2}" y="${height/2}" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${text}</text>
</svg>`;

  fs.writeFileSync(path.join(__dirname, '..', 'public', 'images', filename), svg);
};

// Create project placeholders
createPlaceholder(800, 600, 'VibePortfolio', 'projects/vibeportfolio.jpg', '#3b82f6');
createPlaceholder(800, 600, 'VibePortfolio', 'projects/vibeportfolio-2.jpg', '#1d4ed8');
createPlaceholder(800, 600, 'VibePortfolio', 'projects/vibeportfolio-3.jpg', '#2563eb');

createPlaceholder(800, 600, 'E-commerce Dashboard', 'projects/ecommerce-dashboard.jpg', '#059669');
createPlaceholder(800, 600, 'Dashboard Analytics', 'projects/ecommerce-dashboard-2.jpg', '#047857');

createPlaceholder(800, 600, 'FitTracker', 'projects/fittracker.jpg', '#dc2626');
createPlaceholder(800, 600, 'Fitness App', 'projects/fittracker-2.jpg', '#b91c1c');
createPlaceholder(800, 600, 'Workout Planner', 'projects/fittracker-3.jpg', '#991b1b');

createPlaceholder(800, 600, 'AI Content Generator', 'projects/ai-content-generator.jpg', '#7c3aed');
createPlaceholder(800, 600, 'Blockchain Voting', 'projects/blockchain-voting.jpg', '#ea580c');
createPlaceholder(800, 600, 'Weather Analytics', 'projects/weather-analytics.jpg', '#0891b2');

// Create blog placeholders
createPlaceholder(800, 600, 'Next.js 15', 'blog/nextjs-15.jpg', '#000000');
createPlaceholder(800, 600, 'TypeScript', 'blog/typescript-best-practices.jpg', '#3178c6');
createPlaceholder(800, 600, 'CSS Grid', 'blog/css-grid-layouts.jpg', '#1572b6');
createPlaceholder(800, 600, 'API Design', 'blog/api-design-principles.jpg', '#68d391');
createPlaceholder(800, 600, 'Machine Learning', 'blog/machine-learning-beginners.jpg', '#ff6b35');
createPlaceholder(800, 600, 'Performance', 'blog/web-performance-optimization.jpg', '#fbbf24');

// Create other assets
createPlaceholder(1200, 630, 'VibePortfolio', 'og-image.png', '#3b82f6');
createPlaceholder(512, 512, 'VP', 'logo.png', '#3b82f6');
createPlaceholder(500, 600, 'Alex Developer', 'profile.jpg', '#6366f1');

console.log('Placeholder images generated successfully!'); 