# Audio Assets Required

This composition requires the following audio files in the `public/assets/` directory:

## 1. cassette-insert.mp3

- **Duration**: ~1 second
- **Description**: Mechanical cassette tape insertion sound effect
- **Usage**: Plays from 0s-1s as the cassette scales in
- **Suggested sources**:
  - Freesound.org (search: "cassette insert")
  - Pixabay Sound Effects
  - Record your own cassette tape insertion

## 2. HiIamTek.m4a ✅

- **Status**: Already present
- **Duration**: ~2 seconds
- **Usage**: Voice line playing from 1s-3s
- **Note**: Will have high-pass filter effect applied in post-processing

## 3. lofi-track.mp3

- **Duration**: 12+ seconds (will loop)
- **Description**: Energetic Lo-fi / Synthwave background music
- **Usage**: Starts at 3s with fade-in, continues to end
- **Suggested sources**:
  - YouTube Audio Library (Lo-fi category)
  - Pixabay Music
  - Uppbeat (free with attribution)
  - Chosic (royalty-free lo-fi)

## Installation Instructions

1. Download the required audio files
2. Place them in: `public/assets/`
3. Ensure filenames match exactly:
   - `cassette-insert.mp3`
   - `lofi-track.mp3`

## Audio Timing Summary

```
0s ────────── 1s ────────── 3s ──────────────────── 15s
│             │             │                        │
│ Cassette    │ Voice:      │ Lo-fi Music           │
│ Insert SFX  │ "Hi I am    │ (with fade-in)        │
│             │  Tek"       │                        │
└─────────────┴─────────────┴────────────────────────┘
```

## High-Pass Filter Note

The voice line should ideally be processed with a high-pass filter to create a vintage radio speaker effect. This can be done:

- In Remotion using Web Audio API (advanced)
- Pre-processed in audio editing software (Audacity, Adobe Audition)
- Using online audio filters before importing

For now, the voice plays as-is. Consider pre-processing the audio file for the vintage effect.
