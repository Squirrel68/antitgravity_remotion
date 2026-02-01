# Quick Audio Asset Download Guide

## 🎵 Cassette Insert Sound Effect

### Option 1: Freesound.org (Recommended)

1. Visit: https://freesound.org
2. Search: "cassette insert" or "cassette click"
3. Filter by: Creative Commons 0 (Public Domain)
4. Download and rename to: `cassette-insert.mp3`

**Suggested Sounds:**

- "Cassette Insert" by InspectorJ
- "Cassette Click" by various artists
- "VCR Insert" (similar mechanical sound)

### Option 2: Pixabay

1. Visit: https://pixabay.com/sound-effects/
2. Search: "cassette" or "mechanical click"
3. Download royalty-free
4. Convert to MP3 if needed

### Option 3: Quick Alternative

Use a simple "click" or "snap" sound effect as a placeholder

---

## 🎶 Lo-fi / Synthwave Background Music

### Option 1: Pixabay Music (Easiest)

1. Visit: https://pixabay.com/music/
2. Search: "lofi" or "synthwave"
3. Filter: 15-30 seconds duration
4. Download and rename to: `lofi-track.mp3`

**Recommended Tracks:**

- "Chill Lofi" by various artists
- "Synthwave Vibes"
- "Retro Gaming Music"

### Option 2: YouTube Audio Library

1. Visit: https://studio.youtube.com (requires Google account)
2. Go to: Audio Library
3. Filter by: Genre → Electronic, Mood → Bright/Happy
4. Download royalty-free

### Option 3: Chosic

1. Visit: https://www.chosic.com/free-music/lofi/
2. Browse lo-fi tracks
3. Download (check license - most are CC0)

### Option 4: Uppbeat

1. Visit: https://uppbeat.io
2. Free tier available
3. Search: "lofi" or "synthwave"
4. Download with attribution

---

## 🎤 Voice Line Processing (Optional)

### Add High-Pass Filter in Audacity (Free)

1. **Download Audacity**: https://www.audacityteam.org/
2. **Open** `HiIamTek.m4a`
3. **Select All** (Ctrl+A)
4. **Effect → Filter Curve → EQ**
5. **High-Pass Filter Settings:**
   - Cutoff: 300-500 Hz
   - Rolloff: 24 dB/octave
6. **Add slight distortion** (optional):
   - Effect → Distortion → Overdrive
   - Drive: 10-20%
7. **Export** as M4A or MP3

This creates a vintage radio/telephone speaker effect!

---

## 📥 Quick Setup Commands

After downloading files, place them in the correct directory:

```bash
# Windows (PowerShell)
Move-Item -Path "Downloads\cassette-insert.mp3" -Destination "public\assets\"
Move-Item -Path "Downloads\lofi-track.mp3" -Destination "public\assets\"

# Windows (Command Prompt)
move "%USERPROFILE%\Downloads\cassette-insert.mp3" "public\assets\"
move "%USERPROFILE%\Downloads\lofi-track.mp3" "public\assets\"
```

---

## ✅ Verification Checklist

After adding files, verify:

- [ ] `public/assets/cassette-insert.mp3` exists
- [ ] `public/assets/lofi-track.mp3` exists
- [ ] `public/assets/HiIamTek.m4a` exists (should already be there)
- [ ] Files are in MP3 or M4A format
- [ ] Cassette insert sound is ~1 second
- [ ] Lo-fi track is at least 12 seconds

---

## 🎬 Test in Remotion

1. Ensure dev server is running: `npm run dev`
2. Open Remotion Studio in browser
3. Select "TekkoSayHi" composition
4. Play and check:
   - Cassette insert sound at 0s
   - Voice line at 1s with visualizer
   - Background music fades in at 3s
   - Text appears at 1.2s

---

## 🆘 Troubleshooting

**Audio not playing?**

- Check file paths match exactly
- Ensure files are in `public/assets/` not `src/assets/`
- Check browser console for errors

**Wrong timing?**

- Verify FPS is set to 30 in composition
- Check audio file durations

**Visualizer not showing?**

- Ensure `@remotion/media-utils` is installed
- Check that `HiIamTek.m4a` is valid audio file
- Visualizer only shows during frames 30-90 (1s-3s)

---

## 📄 License Compliance

When using free music/sounds:

- **CC0 (Public Domain)**: No attribution needed ✅
- **CC BY**: Attribution required in video description
- **Royalty-Free**: Check specific license terms

Always verify license before commercial use!
