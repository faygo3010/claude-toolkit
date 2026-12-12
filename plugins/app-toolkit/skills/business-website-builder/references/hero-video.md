# Scroll-scrubbed hero video

The signature piece: a full-screen hero that pins while the visitor scrolls,
and scrolling plays a short generated clip forward/back, ending on a smooth
zoom into the payoff frame. Component: `src/components/HeroScrollVideo.tsx`.

## 1. Pick a concept for the trade

The best concepts show the business's transformation, before → after, in
one continuous shot. Examples:

| Trade | Beat 1 | Beat 2 | Zoom target |
|---|---|---|---|
| Web design | Pencil wireframe on a desk; paper slides aside | MacBook opens, finished site on screen | The screen |
| Cleaning | Dull, cluttered room | Sunlit, spotless room, curtains open | The window |
| Builder / joiner | Bare plaster shell | Finished fitted kitchen | The island |
| Landscaper | Overgrown garden | Finished patio at dusk | The seating area |
| Café / bakery | Flour, dough on a bench | Plated pastry on the counter | The plate |
| Salon | Stylist's tools laid out | Finished look in the mirror | The mirror |

Offer 2–3 of these written for the client in Round 6.

## 2. Costs and accounts (Higgsfield MCP)

Check before generating, every time:
- `balance` and `list_workspaces`. The account may have a paid workspace
  that isn't selected. Ask before switching (`select_workspace`); it
  persists.
- **"Unlimited" and "free gens" on Higgsfield plans only work on
  higgsfield.ai, not through MCP/CLI** (it says so in the plan small print).
  Don't promise them; generation here spends credits.
- Preflight with `get_cost: true`, then tell the user the total and get a yes.

Typical costs seen (Oct 2026, will drift):
| Item | Model | Credits |
|---|---|---|
| Image, best for readable text | `gpt_image_2_5` | 0.25 |
| Image, high-fidelity photo | `flux_2` (variant `pro`, `1k`) | 1 |
| Image, text-heavy, 2k | `nano_banana_pro` | 2 |
| 5s clip, start+end frames, silent | `kling3_0` (`mode: "std"`, `sound: "off"`) | 7.5 |
| 5s clip, budget | `seedance_2_0_mini` | 5 |
| Upscale video | `upscale_video` | no preflight; ask first |

If the generator returns a `preset_recommendation` for an unrelated preset,
retry literally with `declined_preset_id`. Don't swap the user's concept for
a preset.

## 3. Keyframes first, one per beat

Separate beats so things never happen at the same time (users notice
overlap). For two beats you need 3 keyframes:

1. **Start**: the "before" state
2. **Middle**: end of beat 1 / start of beat 2
3. **End**: the payoff, subject **centred** in frame (the zoom pushes in
   on it)

Rules that saved re-dos:
- **Any words in an image: spell them out exactly in the prompt** and use
  `gpt_image_2_5`. FLUX and Kling invent gibberish text ("HEARD HANDLVE").
  List every word and say "No other words anywhere."
- Use the business's real name and CTA labels in generated screens/signs.
  If the name might change, decide it **before** generating; changing it
  later means regenerating.
- Generate keyframe N+1 **from keyframe N as a reference image** (pass its
  job id in `medias` with role `image_references`) and say "Recreate the
  reference exactly… The ONLY change: …". Objects stay consistent.
- Specify orientation ("paper in LANDSCAPE orientation") and leave empty
  space where headline copy will sit.
- User reference photos (e.g. their actual laptop/van/shopfront): get them
  through `media_upload_widget`, then pass the media ids as references.
- Look at every frame (download with curl, view it) before spending on video.

## 4. One clip per beat

`generate_video` with `kling3_0`, `start_image` = keyframe N,
`end_image` = keyframe N+1, 5s, silent. Prompt pattern:

> "One continuous smooth [locked-off / gimbal] move. [Exactly what moves].
> [What stays still: list the props]. No hands, no people, no cuts, no
> shaking, no morphing."

Check each clip with a contact sheet before encoding:
```bash
ffmpeg -i clip.mp4 -vf "fps=1.2,scale=400:-1,tile=6x1" -frames:v 1 sheet.jpg
```
AI clips can glitch mid-move (e.g. a duplicated coffee cup). Tell the user;
re-roll only with their OK.

## 5. Join and encode for scrubbing

Scrubbing seeks to arbitrary frames, so keyframes must be frequent. Join the
clips (dropping the duplicate first frame of clip 2) and make two cuts:

```bash
# Desktop 1080p (~11 MB for 10s): sharper, keyframe every 8 frames
ffmpeg -i c1.mp4 -i c2.mp4 -filter_complex "[1:v]trim=start_frame=1,setpts=PTS-STARTPTS[b];[0:v][b]concat=n=2:v=1:a=0,scale=1920:-2:flags=lanczos,unsharp=5:5:0.6[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 19 -g 8 -keyint_min 8 -bf 0 -pix_fmt yuv420p -movflags +faststart public/hero/hero-scrub-1080.mp4

# Mobile 720p (~5.6 MB): every frame a keyframe, instant seeks
ffmpeg -i c1.mp4 -i c2.mp4 -filter_complex "[1:v]trim=start_frame=1,setpts=PTS-STARTPTS[b];[0:v][b]concat=n=2:v=1:a=0[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 24 -g 1 -keyint_min 1 -pix_fmt yuv420p -movflags +faststart public/hero/hero-scrub-720.mp4
```

All-intra 1080p comes out 18–27 MB, which is too heavy. Kling outputs 720p, so
re-encoding can't add detail; for real sharpness offer `upscale_video`
(costs credits). Save `start.jpg` (poster) and `end.jpg` (reduced-motion
still) next to the videos.

ffmpeg on Windows: `winget install --id Gyan.FFmpeg -e`; the binary lands
under `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg*\…\bin`. This
build has no SVG decoder.

## 6. Wire it up

In `HeroScrollVideo.tsx` (`DESKTOP` and `MOBILE` configs, picked at ≥1024px):
- Desktop scrubs the video. Mobile draws a WebP frame sequence on a canvas
  instead (phones seek video badly and it lags): export the mobile clip as
  `public/hero/m/001.webp`…, e.g.
  `ffmpeg -i mobile.mp4 -vf "fps=12,scale=720:-2" -c:v libwebp -quality 72 public/hero/m/%03d.webp`,
  then set `frames.count` to the number of files and `end` to a sharp
  still of the last frame for the zoom
- `SCROLL_LENGTH`: viewport-heights the pin lasts (≈2 per 5s of clip + 1
  for the zoom; 4 for a 10s clip)
- `ZOOM_SCALE` / `ZOOM_ORIGIN`: find the payoff subject's centre on the
  last frame. Draw a grid to measure:
  `ffmpeg -sseof -0.1 -i video.mp4 -frames:v 1 -vf "drawgrid=w=iw/10:h=ih/10:t=1:c=red@0.6" last.jpg`
- Timeline: video 0→0.7, headline fades out at ~0.04 (before anything
  moves), zoom 0.72→0.94, payoff line at 0.9
- Headline copy sits along the bottom over a `night` gradient so it never
  covers the centred subject
- Reduced motion: shows `end.jpg` with copy, no pin

## 7. Verify

The in-app browser pane often stops painting when the window is covered
(rAF pauses; screenshots time out). Use headless Edge instead:
```bash
node <skill>/scripts/shoot.mjs <outDir> 1440 900 0 http://localhost:3001/ 0,1800,3600
node <skill>/scripts/shoot.mjs <outDir> 390 844 1 http://localhost:3001/ 0,2000
```
It scrolls in steps (so reveals fire), screenshots each position, and prints
page width vs viewport (catches horizontal overflow). Check: video at each
beat, zoom ends centred, copy readable.
