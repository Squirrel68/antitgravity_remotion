# Tekko Say Hi - 15 Second Intro Sequence

## 🎬 Complete Visual & Audio Timeline

```
Frame:  0        30       60       120      150      180      450
Time:   0s       1s       2s       4s       5s       6s       15s
        │        │        │        │        │        │        │
        ├────────┼────────┼────────┼────────┼────────┼────────┤
        │        │        │        │        │        │        │
VISUAL  │ Slide  │ Play   │ Type   │ Text   │ Music  │ Full   │
        │ In     │ Button │ writer │ Fades  │ Visual │ Visual │
        │ Vignette Press  │ Effect │ Out    │ izer   │ izer   │
        │        │ Reels  │        │ Breath │        │        │
        │        │ Spin   │        │ ing    │        │        │
        │        │ Up     │        │        │        │        │
        │        │        │        │        │        │        │
AUDIO   │ Insert │        │ Voice  │        │ Music  │ Music  │
        │ Sound  │        │ Line   │        │ Fade   │ Full   │
        │        │        │        │        │ In     │ Vol    │
```

## 📋 Detailed Phase Breakdown

### Phase 1: Cassette Insert (Frames 0-30 / 0s-1s)

**Visual:**

- Cassette slides in from top with fast spring animation
- Dark gray SVG cassette (no text initially)
- Vignette effect appears (opacity 0 → 0.6 → 0.4)
- Background: Dark vintage (#1a1a1a)

**Audio:**

- `cassette-insert.mp3` plays (mechanical insertion sound)

**Animation Details:**

- Spring config: damping 15, stiffness 100
- Slide from Y: -600 to 0
- Vignette peaks at frame 15, then fades to subtle

---

### Phase 2: Play Button Press (Frames 30-60 / 1s-2s)

**Visual:**

- Play button on cassette visually depresses
- Button scales: 1.0 → 0.85 → 1.0
- Cassette reels START spinning
- Reels spin up from 0 to full speed over 20 frames
- Continuous rotation after spin-up

**Audio:**

- Silent (transition period)

**Animation Details:**

- Play button spring: damping 8, stiffness 200
- Reel acceleration: 0-20 frames for spin-up
- Rotation speed: 12 degrees per frame after spin-up

---

### Phase 3: Voice & Text (Frames 60-120 / 2s-4s)

**Visual:**

- Text "Tekko Say Hi" types out character by character
- 12 characters over 60 frames (~5 frames per character)
- Font: Courier Prime / IBM Plex Mono (monospace)
- Color: Vintage green (#00ff88) with glow effect
- CRT flicker: opacity oscillates 0.8-1.0
- Blinking cursor while typing

**Audio:**

- `HiIamTek.m4a` plays (voice line)
- Volume: 0.85

**Animation Details:**

- Text appears at frame 60 (synced with voice start)
- Typewriter effect: interpolate 0 to 12 characters
- Flicker: sin wave at 0.5 frequency
- Text shadow: 0 0 10px glow + 0 0 20px outer glow

---

### Phase 4: Text Fade Out (Frames 120-150 / 4s-5s)

**Visual:**

- Text fades from opacity 1.0 to 0.0 over 30 frames
- Cassette remains visible
- Breathing animation begins: scale 1.0 ↔ 1.02
- Breathing frequency: sin((frame - 120) \* 0.05)

**Audio:**

- Silent (transition)

**Animation Details:**

- Fade out: linear interpolation over 30 frames
- Breathing: subtle continuous animation
- Reels continue rotating

---

### Phase 5: Music Visualizer (Frames 150-450 / 5s-15s)

**Visual:**

- Audio visualizer appears on cassette label
- 24 bars reacting to music amplitude
- Bars: vintage green (#00ff88), 50% opacity
- Cassette continues breathing animation
- All vintage effects remain (scanlines, noise, chromatic aberration)

**Audio:**

- `music.mp3` starts at frame 150
- Fade in: volume 0 → 1 over 30 frames (150-180)
- Full volume at frame 180
- Loops continuously

**Animation Details:**

- Visualizer uses `@remotion/media-utils`
- 24 samples for rich visualization
- Bar height: 0-60px based on audio amplitude
- Positioned center of cassette label

---

## 🎨 Visual Effects (Throughout)

### Vignette

- Frames 0-15: Fade in to 0.6 opacity
- Frames 15-30: Fade to 0.4 opacity
- Frames 30-45: Fade to 0.2 opacity
- Remains subtle throughout

### Scanlines

- Horizontal lines, 4px spacing
- Opacity: 0.4
- Color: rgba(0,0,0,0.05)

### Film Grain / Noise

- SVG feTurbulence filter
- Base frequency: 0.65
- Opacity: 0.15
- Stitched tiles for seamless loop

### Chromatic Aberration

- Subtle radial gradient
- Red to blue shift
- Mix blend mode: screen
- Opacity: 0.02

---

## 🎵 Audio Files Required

### ✅ Present

- `public/assets/HiIamTek.m4a` - Voice line

### ⚠️ Required (Missing)

1. **cassette-insert.mp3**
   - Duration: ~1 second
   - Type: Mechanical cassette insertion sound
   - Volume: 0.7

2. **music.mp3**
   - Duration: 10+ seconds (will loop)
   - Type: Energetic Lo-fi / Synthwave
   - Fade-in: 0 → 1 over 1 second
   - Full volume: 1.0

---

## 🎯 Component Structure

```
TekkoSayHiComposition (index.tsx)
├── Cassette.tsx
│   ├── Slide-in animation (0-30)
│   ├── Play button press (30-60)
│   ├── Reel spin-up (30-50)
│   ├── Breathing animation (120+)
│   └── AudioVisualizer (150+)
├── TextLayer.tsx
│   ├── Typewriter effect (60-120)
│   ├── CRT flicker
│   └── Fade out (120-150)
├── Effects.tsx
│   ├── Vignette (animated)
│   ├── Scanlines
│   ├── Film grain
│   └── Chromatic aberration
└── AudioLayer.tsx
    ├── Cassette insert (0-30)
    ├── Voice line (60+)
    └── Music (150+ with fade)
```

---

## 🔧 Technical Implementation

### Spring Animations

- **Cassette slide**: damping 15, stiffness 100
- **Play button**: damping 8, stiffness 200

### Interpolations

- **Reel spin-up**: frames 30-50, speed 0→1
- **Text typing**: frames 60-120, chars 0→12
- **Text fade**: frames 120-150, opacity 1→0
- **Music fade**: frames 150-180, volume 0→1
- **Vignette**: frames 0-45, multi-stage fade

### Oscillations

- **CRT flicker**: sin(frame \* 0.5), range 0.8-1.0
- **Breathing**: sin((frame-120) \* 0.05), range 1.0-1.02

---

## 🎨 Color Palette

- **Background**: #1a1a1a (dark vintage)
- **Cassette body**: #2d3748 (dark gray)
- **Cassette label**: #2d3748 (slightly lighter)
- **Reel window**: #0a0a0a (very dark)
- **Reels/buttons**: #4a5568 (medium gray)
- **Text**: #00ff88 (vintage green)
- **Visualizer bars**: #00ff88 (vintage green)

---

## 📐 Typography

- **Font**: Courier Prime, IBM Plex Mono, Courier New (fallback)
- **Size**: 48px
- **Weight**: 700 (bold)
- **Letter spacing**: 0.1em
- **Text transform**: uppercase
- **Effects**: Glow shadow, CRT flicker

---

## ✅ Checklist

### Setup

- [x] All components created
- [x] Fonts imported (Courier Prime, IBM Plex Mono)
- [x] @remotion/media-utils installed
- [x] Dark background applied
- [ ] Audio files added to `public/assets/`

### Visual Sequence

- [x] Cassette slides in from top
- [x] Vignette effect on entry
- [x] Play button press animation
- [x] Reels spin up smoothly
- [x] Typewriter text effect
- [x] CRT flicker on text
- [x] Text fade out
- [x] Breathing animation
- [x] Audio visualizer

### Audio Sequence

- [ ] Cassette insert sound at frame 0
- [x] Voice line at frame 60
- [ ] Music fade-in at frame 150

### Effects

- [x] Vignette (animated)
- [x] Scanlines
- [x] Film grain
- [x] Chromatic aberration

---

## 🚀 Next Steps

1. **Download Audio Files**
   - Get `cassette-insert.mp3` (Freesound.org)
   - Get `music.mp3` (Pixabay, YouTube Audio Library)
   - Place in `public/assets/`

2. **Optional: High-Pass Filter**
   - Process `HiIamTek.m4a` in Audacity
   - Apply high-pass filter (300-500Hz cutoff)
   - Adds vintage radio/telephone effect

3. **Test & Adjust**
   - Preview in Remotion Studio
   - Verify timing synchronization
   - Adjust volumes if needed
   - Fine-tune visualizer sensitivity

4. **Render**
   - `npm run build` to create production bundle
   - Render final video

---

## 🎥 Expected Result

A polished 15-second intro with:

- Smooth cassette insertion with mechanical sound
- Satisfying play button press
- Synchronized voice and typewriter text
- Vintage green CRT aesthetic
- Energetic music with reactive visualizer
- Professional vintage VHS/cassette tape feel

All animations are precisely timed and synchronized for maximum impact!
