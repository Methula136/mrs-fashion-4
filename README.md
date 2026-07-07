# Mrs. Fashion - Band Website

A modern, responsive band website featuring a full-screen video background with synchronized animations and loading screen.

## Features

✨ **Video Background Integration**
- Full-screen autoplay video background
- Automatic looping without play button controls
- Muted for autoplay compatibility
- Responsive object-fit for all screen sizes

⏱️ **Loading Screen & Animation Sequence**
- 2-second loading screen with spinner
- Smooth fade-out transition
- Timed band name appearance at 2.5 seconds
- Progressive video dimming as band name appears

🎨 **Visual Effects**
- Band name fade-in animation (preserved)
- Navigation menu fade-in
- Brightness overlay that gradually darkens video
- Smooth transitions and easing functions

📱 **Responsive Design**
- Works on desktop, tablet, and mobile devices
- Adaptive font sizes and spacing
- Mobile-friendly video playback

## Setup Instructions

### 1. Add Your Video File
Place your video file `Woman_walking_toward_camera_202607071852.mp4` in the root directory of the project.

**Supported video formats:**
- MP4 (recommended for browser compatibility)
- WebM
- Ogg

### 2. File Structure
```
mrs-fashion-4/
├── index.html                                          # Main HTML file
├── styles.css                                          # All styling
├── script.js                                           # JavaScript logic
├── Woman_walking_toward_camera_202607071852.mp4       # Your video file
└── README.md                                           # This file
```

### 3. Video Optimization
For best performance, optimize your video:
- **Resolution:** 1920x1080 or higher
- **Format:** MP4 (H.264 codec)
- **File Size:** Keep under 50MB for fast loading
- **Duration:** Looping video (any length works)

**Command to optimize with ffmpeg:**
```bash
ffmpeg -i Woman_walking_toward_camera_202607071852.mov -c:v libx264 -crf 23 -preset fast -c:a aac -b:a 128k Woman_walking_toward_camera_202607071852.mp4
```

## Timeline & Animation Sequence

| Time | Event |
|------|-------|
| 0s - 2s | Loading screen visible with spinner |
| 2s | Loading screen fades out, video playing in background |
| 2.5s | Band name begins fade-in animation |
| 2.5s - 6.5s | Video brightness gradually reduces (4s transition) |
| 3s+ | Navigation menu fades in, band name fully visible |
| 3s+ | Video remains dimmed (30% opacity), loops continuously |

## Customization

### Change Loading Duration
Edit `script.js` line 17:
```javascript
setTimeout(function() {
    loadingScreen.classList.add('hidden');
}, 2000); // Change 2000 to desired milliseconds
```

### Adjust Video Fade Duration
Edit `styles.css` lines 89-91:
```css
.video-background {
    transition: opacity 4s ease-in-out; /* Change 4s to desired duration */
}
```

### Modify Video Brightness
Edit `styles.css` lines 100-102:
```css
.brightness-overlay.active {
    background: rgba(0, 0, 0, 0.5); /* Change 0.5 to 0-1 (0=transparent, 1=black) */
}
```

### Change Band Name & Content
Edit `index.html`:
- Line 39: Change "Mrs. Fashion" to your band name
- Line 42-48: Update navigation links
- Line 54: Update tagline

### Customize Colors & Typography
Edit `styles.css` to modify:
- Font sizes (`.band-name`, `.tagline`, `.nav a`)
- Colors (change `#fff` for white, `#000` for black)
- Animation timing functions (e.g., `ease-out`, `ease-in-out`)

## Browser Compatibility

✅ Chrome/Edge (88+)
✅ Firefox (87+)
✅ Safari (14+)
✅ Mobile Chrome/Firefox
✅ Safari iOS (14+)

**Note:** Some browsers require user interaction before video autoplay. The JavaScript includes a fallback click handler.

## Performance Tips

1. **Optimize video file size** - Compress videos to reduce load time
2. **Use WebP format** (with MP4 fallback) for better compression
3. **Enable lazy loading** for additional content below the fold
4. **Cache video files** using service workers for repeat visits
5. **Test on slow connections** to ensure smooth loading screen appearance

## Troubleshooting

**Video not playing:**
- Ensure video file is in the root directory with exact filename
- Check browser console for error messages
- Verify video format is MP4 with H.264 codec
- Try disabling browser extensions that block autoplay

**Loading screen appears too long:**
- Adjust timeout in `script.js` (currently 2 seconds)
- Check browser's network throttling settings

**Video not autoplaying on mobile:**
- Video must be muted (already configured)
- Some iOS versions require user gesture
- Try adding `playsinline` attribute (already included)

**Animations not smooth:**
- Check for GPU acceleration in browser dev tools
- Reduce video resolution if needed
- Disable other animations if browser is struggling

## Future Enhancements

- [ ] Add multiple background videos
- [ ] Implement video switching on user interaction
- [ ] Add music player integration
- [ ] Create additional pages (About, Music, Contact)
- [ ] Implement social media links
- [ ] Add mobile menu toggle

## License

This project is provided as-is for Mrs. Fashion band website.

## Support

For questions or issues, please contact the development team.
