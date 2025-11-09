# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Audio Booster** is a static website offering free browser-based audio processing tools (trim silence, amplify, normalize, boost volume, noise removal). The entire application runs client-side with no backend or data storage.

**Primary Goals:**
1. Maximum SEO ranking through optimal structure and internal linking
2. Exceptional performance (Core Web Vitals optimization)
3. AdSense monetization with compliant, stable ad placement
4. Seamless UX across desktop and mobile

## Technology Stack

- **Framework**: Next.js 16+ with App Router (SSG/ISR for static export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Audio Processing**:
  - `ffmpeg.wasm` for final transformations (trim, convert, normalize)
  - Web Audio API for pre-analysis (silence detection, volume measurement)
  - Web Workers for non-blocking ffmpeg execution
- **Hosting**: Vercel (or Cloudflare Pages)
- **Analytics**: Google Analytics 4
- **Monetization**: Google AdSense

**Key Constraint**: No backend, no databases, no server APIs. All processing happens in the browser.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (with Turbopack)
npm run dev

# Build static site for production
npm run build

# Preview production build locally
npm run start

# Lint code
npm run lint
```

The development server runs at `http://localhost:3000`.

## Project Structure

```
/app                    # Next.js App Router pages
  /trim-silence        # Individual tool pages (SSG)
  /amplify-audio
  /normalize-audio
  /boost-volume
  /remove-background-noise
  /audio-cutter
  /privacy-policy
  /terms
  layout.tsx           # Root layout with metadata
  page.tsx             # Landing page
  globals.css          # Global styles

/components            # React components
  FileUploader.tsx     # Drag & drop + file selection
  AudioPlayer.tsx      # Before/after audio preview
  ProcessingControls.tsx # Silence threshold, gain sliders, normalize toggle
  ResultDownload.tsx   # Download processed files (MP3/WAV/M4A)
  AdsenseBlock.tsx     # Stable ad container (prevents CLS)
  Breadcrumb.tsx       # Navigation breadcrumbs
  InternalLinks.tsx    # SEO internal linking module
  FAQ.tsx              # Expandable FAQ with Schema markup

/lib                   # Utilities and business logic
  /workers
    ffmpeg.worker.ts   # Web Worker for ffmpeg.wasm execution
  audio-utils.ts       # Web Audio API helpers (silence detection, volume analysis)
  ffmpeg-loader.ts     # Lazy-load ffmpeg.wasm
  seo-schemas.ts       # JSON-LD generators (Breadcrumb, FAQ, SoftwareApplication)

/public                # Static assets
  /icons
  robots.txt
  sitemap.xml
```

## Architecture & Patterns

### Audio Processing Pipeline

1. **Upload** (`FileUploader`): User selects/drags audio file (MP3, WAV, M4A). Validate format and size (max 50-200MB depending on device).
2. **Pre-Analysis** (`audio-utils.ts` + Web Audio API): Decode audio to detect silence regions or measure peak volume. This is fast and non-blocking.
3. **Processing** (`ffmpeg.worker.ts`): Run ffmpeg.wasm in Web Worker to apply transformations (trim, amplify, normalize). Display progress if possible.
4. **Download** (`ResultDownload`): Offer processed file in MP3/WAV/M4A format.

### Component Architecture

- **FileUploader**: Handles file input (drag-and-drop + click), validates formats, displays file name and size.
- **AudioPlayer**: Plays original and processed audio with simple controls (play/pause, seek).
- **ProcessingControls**: Provides UI for silence threshold (dB slider), gain adjustment (dB slider), normalization toggle, and "Process" button.
- **ResultDownload**: Shows download button once processing completes, with format selection.
- **AdsenseBlock**: Dedicated ad container with fixed `min-height` to prevent Cumulative Layout Shift (CLS).

### Performance Optimizations

- **Lazy Loading**: Load `ffmpeg.wasm` only when user uploads a file (use dynamic import).
- **Web Workers**: Execute ffmpeg transformations in background thread to keep UI responsive.
- **Static Generation**: All pages are pre-rendered as static HTML (SSG) via `output: "export"` in `next.config.ts`.
- **Minimal Bundle**: Avoid heavy client-side libraries. Use built-in Web APIs where possible.
- **Image Optimization**: Use Next.js Image component (unoptimized mode for static export).

### File Size Limits

- **Desktop**: Up to 200MB
- **Mobile**: Up to 50MB (detect via user agent or screen width)
- Display warning if file too large: "Large files may take longer to process. For files over [limit], consider using desktop tools."

## SEO Requirements (Critical)

### Page Structure

Each tool page must include:
1. **H1**: Primary keyword-rich heading (e.g., "Trim Silence from Audio Online - Free Tool")
2. **H2/H3**: Section headings (How It Works, Use Cases, FAQ)
3. **Metadata**: Unique `<title>` and `<meta name="description">` per page
4. **URL**: Clean, keyword-rich (e.g., `/trim-silence/`, `/boost-volume/`)
5. **Content Sections**:
   - Tool interface (uploader + controls + player)
   - "How It Works" (3-5 steps)
   - "Use Cases" (bulleted list)
   - FAQ (expandable, with JSON-LD Schema)
   - Internal links to other tools

### Required Pages

- `/` - Landing page (overview + links to all tools)
- `/trim-silence/` - Trim Silence tool
- `/amplify-audio/` - Amplify Audio tool
- `/normalize-audio/` - Normalize Audio tool
- `/boost-volume/` - Boost Volume tool
- `/remove-background-noise/` - Noise Removal tool
- `/audio-cutter/` - Audio cutter tool
- `/privacy-policy/` - Privacy policy
- `/terms/` - Terms of service

### Internal Linking Strategy

Each tool page should link to:
- Home page (`/`)
- `/audio-cutter/`
- At least 2-3 other tool pages (related tools)

Use descriptive anchor text with keywords (e.g., "normalize your audio levels" instead of "click here").

### JSON-LD Schemas

Include structured data on every tool page:

1. **Breadcrumb Schema**: Show navigation path
2. **FAQ Schema**: Mark up FAQ section
3. **SoftwareApplication Schema**: Describe the tool (name, description, operatingSystem: "Any", applicationCategory: "MultimediaApplication")

Generate these in `lib/seo-schemas.ts` and inject via `<script type="application/ld+json">` in page head.

### Content Guidelines

- **Minimum 800-1200 words per tool page** (including How It Works, Use Cases, FAQ)
- Use natural language, avoid keyword stuffing
- Answer user intent (how to solve specific audio problems)
- Include long-tail keywords in FAQ questions

## AdSense Integration

### Placement Rules

- **Maximum 2-3 ad blocks per page**
- **Stable Positioning**: Each ad must have a fixed `min-height` (e.g., 250px) to prevent CLS
- **Separation from CTAs**: Ads must not be adjacent to action buttons (Upload, Process, Download)
- **Async Loading**: Load AdSense script asynchronously, defer to avoid blocking render

### Recommended Ad Locations

1. **Above the fold**: Between page intro and tool interface
2. **Mid-content**: After "How It Works" section
3. **Below results**: After download area (if user scrolled down)

### Implementation

Use `AdsenseBlock.tsx` component:
```tsx
<div className="ad-container">
  <AdsenseBlock slotId="1234567890" />
</div>
```

CSS in `globals.css`:
```css
.ad-container {
  min-height: 250px;
  margin: 2rem 0;
}
```

## Audio Processing Details

### ffmpeg.wasm Usage

**Trim Silence Example:**
```bash
ffmpeg -i input.mp3 -af silenceremove=start_periods=1:start_duration=0:start_threshold=-50dB:stop_periods=-1:stop_duration=0.5:stop_threshold=-50dB output.mp3
```

**Amplify Audio Example:**
```bash
ffmpeg -i input.mp3 -af "volume=2.0" output.mp3  # 2x volume
```

**Normalize Audio Example:**
```bash
ffmpeg -i input.mp3 -af loudnorm output.mp3
```

### Web Audio API (Pre-Analysis)

Use `AudioContext` to:
- Decode uploaded file (`decodeAudioData`)
- Analyze buffer for silence regions (scan samples below threshold)
- Measure peak/RMS volume

This provides instant feedback (e.g., "Detected 12 seconds of silence") before heavy ffmpeg processing.

### FFmpeg Loading (Local Bundled Files)

**IMPORTANT:** We bundle FFmpeg locally instead of using CDN to avoid CORS issues.

**Setup:**
1. Install: `@ffmpeg/core@0.12.6` (matches `@ffmpeg/ffmpeg@0.12.15`)
2. Copy script in package.json:
```json
"copy:ffmpeg": "mkdir -p public/ffmpeg && cp node_modules/@ffmpeg/core/dist/umd/ffmpeg-core.js node_modules/@ffmpeg/core/dist/umd/ffmpeg-core.wasm public/ffmpeg/"
```
3. Run before build: `npm run copy:ffmpeg`

**Loading in code (lib/audio-processor.ts):**
```typescript
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';

const baseURL = `${window.location.origin}/ffmpeg`;
const coreURL = await toBlobURL(`${baseURL}/ffmpeg-core.js`, 'text/javascript');
const wasmURL = await toBlobURL(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm');

await ffmpeg.load({ coreURL, wasmURL });
```

**Note:** We use main thread processing (not Web Workers) to avoid Turbopack dynamic import issues.

Main thread:
```typescript
const worker = new Worker(new URL('@/lib/workers/ffmpeg.worker.ts', import.meta.url));
worker.postMessage({ file, command: 'trim' });
worker.onmessage = (e) => {
  // Handle result
};
```

## Core Web Vitals Targets

- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

**Strategies:**
- Preload critical assets (fonts, hero image)
- Reserve space for ads (`min-height`)
- Avoid layout shifts during audio processing (use skeleton/spinner in fixed container)
- Optimize images (WebP, lazy load)

## Configuration Files

### next.config.ts

- `output: "export"` for static site generation
- `images.unoptimized: true` (required for static export)
- **Important**: CORS headers do NOT work with static export. We use `@ffmpeg/core-st` (single-threaded version) which doesn't require SharedArrayBuffer or special headers.

### tsconfig.json

- Include `"webworker"` in `lib` array (for Web Worker types)
- Strict mode enabled
- Path alias `@/*` for imports

## Development Workflow

1. **Create new tool page**: Add route in `/app/[tool-name]/page.tsx`
2. **Add metadata**: Set SEO title, description, canonical URL
3. **Build tool UI**: Use existing components (FileUploader, ProcessingControls, etc.)
4. **Implement processing logic**: Add transformation to `ffmpeg.worker.ts` or `audio-utils.ts`
5. **Add SEO content**: Write How It Works, Use Cases, FAQ sections
6. **Generate schemas**: Use `seo-schemas.ts` to create JSON-LD
7. **Internal linking**: Link from other relevant pages
8. **Test performance**: Run Lighthouse, check Core Web Vitals
9. **Ad placement**: Add AdsenseBlock components in stable positions
10. **Build and deploy**: `npm run build`, deploy to Vercel

## Testing Checklist

Before deploying a new tool or feature:

- [ ] File upload works (drag & drop + click)
- [ ] Processing completes without blocking UI
- [ ] Download produces valid audio file
- [ ] SEO metadata correct (title, description, canonical)
- [ ] JSON-LD schemas validate (use Google Rich Results Test)
- [ ] Internal links present and functional
- [ ] Ads load without causing layout shift
- [ ] Lighthouse score: Performance > 90, SEO > 95
- [ ] Mobile responsive (test on small screens)
- [ ] File size limits enforced (show error for oversized files)

## Common Pitfalls

- **FFmpeg not loading**: We use `@ffmpeg/core-st` (single-threaded) which works without CORS headers. Do NOT add CORS headers to `next.config.ts` - they don't work with `output: "export"`.
- **Worker not loading**: Use `new Worker(new URL(..., import.meta.url))` syntax for Next.js.
- **CLS from ads**: Always set `min-height` on ad containers.
- **Large bundle size**: Lazy-load ffmpeg.wasm and heavy dependencies.
- **Blocking UI**: Run ffmpeg in Web Worker, show progress indicator.
- **SEO duplicate content**: Each tool page must have unique content (not copy-paste).
- **Missing schemas**: Always include Breadcrumb, FAQ, and SoftwareApplication JSON-LD.

## Important Constraints

- **No server-side code**: All logic runs in browser (Next.js SSG only, no API routes).
- **No user data storage**: Files processed locally, not uploaded to server.
- **File size cap**: Enforce limits to prevent browser crashes (50-200MB).
- **Format support**: MP3, WAV, M4A (common formats supported by ffmpeg.wasm).
- **Browser compatibility**: Modern browsers with Web Audio API and WebAssembly support (Chrome, Firefox, Safari, Edge).

## Deployment

1. **Build static site**: `npm run build`
2. **Output directory**: `/out` (contains static HTML/CSS/JS)
3. **Deploy to Vercel**:
   ```bash
   vercel --prod
   ```
4. **Set environment variables** (if needed for GA4 or AdSense IDs)
5. **Verify**: Check all pages load, tools work, ads display correctly

## Analytics & Monitoring

- **Google Analytics 4**: Track page views, tool usage (events for Upload, Process, Download)
- **AdSense reporting**: Monitor ad impressions, clicks, revenue
- **Vercel Analytics**: Check Core Web Vitals in production

## Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **ffmpeg.wasm**: https://github.com/ffmpeg/ffmpeg.wasm
- **Web Audio API**: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
- **Google Search Console**: Monitor SEO performance, indexing status
- **PageSpeed Insights**: Test Core Web Vitals
