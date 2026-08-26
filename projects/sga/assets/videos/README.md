# Video assets

Drop your rendered comparison clips here using this exact naming pattern:

```
assets/videos/t1_raw.mp4
assets/videos/t1_sga.mp4
assets/videos/t1_vlm.mp4
assets/videos/t2_raw.mp4
...
assets/videos/t6_vlm.mp4
```

- `raw` = unmodified LLM-generated scene
- `sga` = after SGA's symbolic correction
- `vlm` = VLM-critic baseline output

`t4` and `t5` are the false-positive-overlap case study trials referenced in
the Results section — RAW and SGA should look nearly identical there, while
VLM Critic visibly over-corrects.

The page checks for each file automatically. Any file that isn't present yet
just shows a placeholder tile with its expected filename — no HTML editing
needed, just add the `.mp4` files with the right names and refresh.

Keep clips reasonably small (H.264 MP4, under ~10MB each is plenty for a
short Manim scene) so the page loads quickly on GitHub Pages.
