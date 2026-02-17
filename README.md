# PixelPerfect

Image optimization tool for social media. Perfect pixels for Facebook, Instagram, and Threads - no more compression!

## Features

- **Multi-platform support**: Facebook, Instagram, Threads
- **RAW file support**: Process .ARW, .CR2, .NEF, .DNG files from your camera
- **Batch processing**: Process multiple images at once
- **Smart optimization**: Auto-resize to optimal dimensions for each platform
- **Quality preservation**: High-quality output that avoids platform compression
- **Fast processing**: Browser-side processing for JPEG, server-side for RAW

## Tech Stack

- **Frontend**: Next.js 14, React, Tailwind CSS
- **Backend**: Fastify, Node.js
- **Image Processing**: Sharp, ImageMagick (for RAW)

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Run development servers
npm run dev
```

- Frontend: http://localhost:3000
- API: http://localhost:3001

### Production (Docker)

```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build manually
docker build -t pixelperfect .
```

### Deploy to Dokploy

1. Push this repository to GitHub
2. Create a new application in Dokploy
3. Connect your GitHub repository
4. Deploy!

## Supported Platforms

| Platform | Feed Types | Dimensions | Max Size |
|----------|------------|------------|----------|
| Facebook | Landscape, Square, Portrait, Story | 1200×630, 1080×1080, 1080×1350, 1080×1920 | 4MB |
| Instagram | Landscape, Square, Portrait, Story | 1080×566, 1080×1080, 1080×1350, 1080×1920 | 8MB |
| Threads | Landscape, Square, Portrait | 1080×566, 1080×1080, 1080×1350 | 8MB |

## Project Structure

```
PixelPerfect/
├── apps/
│   ├── web/          # Next.js frontend
│   └── api/          # Fastify backend
├── packages/
│   └── shared/       # Shared types and presets
├── docker-compose.yml
├── Dockerfile
└── package.json
```

## Environment Variables

### API (.env)
```
PORT=3001
NODE_ENV=production
```

### Web (.env)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## License

MIT
