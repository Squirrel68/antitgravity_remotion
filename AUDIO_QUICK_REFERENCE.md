# 🎵 Audio Assets - Quick Reference

## Required Files

Place these files in: `public/assets/`

### 1. cassette-insert.mp3 ⚠️ MISSING

- **Timing**: Frame 0 (0 seconds)
- **Duration**: ~1 second
- **Volume**: 0.7
- **Description**: Mechanical cassette tape insertion sound
- **Download**:
  - Freesound.org: Search "cassette insert"
  - Pixabay: Search "cassette click"
  - Alternative: Any mechanical "click" or "snap" sound

### 2. HiIamTek.m4a ✅ PRESENT

- **Timing**: Frame 60 (2 seconds)
- **Duration**: ~2 seconds
- **Volume**: 0.85
- **Description**: Voice line "Hi I am Tekko"
- **Optional**: Apply high-pass filter for vintage radio effect

### 3. music.mp3 ⚠️ MISSING

- **Timing**: Frame 150 (5 seconds)
- **Duration**: 10+ seconds (will loop)
- **Volume**: Fade 0→1 over frames 150-180
- **Description**: Energetic Lo-fi / Synthwave background music
- **Download**:
  - Pixabay Music: Search "lofi" or "synthwave"
  - YouTube Audio Library: Electronic genre
  - Chosic: Free lo-fi tracks
  - Uppbeat: Free tier available

---

## Quick Download Commands

### Windows PowerShell

```powershell
# After downloading, move files to assets folder
Move-Item -Path "$env:USERPROFILE\Downloads\cassette-insert.mp3" -Destination "public\assets\"
Move-Item -Path "$env:USERPROFILE\Downloads\music.mp3" -Destination "public\assets\"
```

### Windows Command Prompt

```cmd
move "%USERPROFILE%\Downloads\cassette-insert.mp3" "public\assets\"
move "%USERPROFILE%\Downloads\music.mp3" "public\assets\"
```

---

## Verification

After adding files, verify they exist:

```bash
ls public/assets/
```

You should see:

- ✅ cassette-insert.mp3
- ✅ HiIamTek.m4a
- ✅ music.mp3

---

## Audio Timing Diagram

```
0s ────── 1s ────── 2s ────── 4s ────── 5s ────── 15s
│         │         │         │         │          │
│ Insert  │         │ Voice   │         │ Music    │
│ Sound   │         │ Line    │         │ (fade)   │
│         │         │         │         │          │
Frame 0   30        60        120       150        450
```

---

## Testing

1. Start dev server: `npm run dev`
2. Open Remotion Studio
3. Select "TekkoSayHi" composition
4. Play and verify:
   - ✅ Cassette insert sound at 0s
   - ✅ Voice at 2s with typewriter text
   - ✅ Music fades in at 5s with visualizer

---

## Troubleshooting

**No sound?**

- Check files are in `public/assets/` not `src/assets/`
- Verify file names match exactly (case-sensitive)
- Check browser console for errors

**Wrong timing?**

- Verify composition FPS is 30
- Check audio file durations
- Ensure files aren't corrupted

**Visualizer not showing?**

- Only appears after frame 150 (5 seconds)
- Requires valid `music.mp3` file
- Check `@remotion/media-utils` is installed

---

## Recommended Sources

### Cassette Insert Sound

1. **Freesound.org** (Best quality)
   - https://freesound.org
   - Search: "cassette insert" or "cassette click"
   - Filter: CC0 (Public Domain)

2. **Pixabay Sound Effects**
   - https://pixabay.com/sound-effects/
   - Search: "cassette" or "mechanical"
   - All royalty-free

### Lo-fi Music

1. **Pixabay Music** (Easiest)
   - https://pixabay.com/music/
   - Search: "lofi" or "synthwave"
   - Filter: 15-30 seconds

2. **YouTube Audio Library**
   - https://studio.youtube.com
   - Genre: Electronic
   - Mood: Bright/Happy

3. **Chosic**
   - https://www.chosic.com/free-music/lofi/
   - Free lo-fi tracks
   - Check license (most CC0)

---

## License Compliance

✅ **CC0 (Public Domain)**: No attribution needed
⚠️ **CC BY**: Attribution required in description
📋 **Royalty-Free**: Check specific terms

Always verify license before commercial use!
