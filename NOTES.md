# Hero and scene observations

The reference was inspected manually in Brave during an earlier session. Its opening fills the viewport with a cloud-rich, painterly sky and large centered white name and role text. Further down, a dark full-screen statement leads into a light work section with large image-and-text cards. Those are broad visual observations, not measurements of the reference's animation timings.

The requested Playwright captures of the reference at 1440×900 and 390×844 could not be made: Chromium returned `net::ERR_NETWORK_ACCESS_DENIED` for both viewports. Consequently the exact positions of its train and figures, the timing of its sky changes and lights, and its load sequence could not be verified. The requested matched screenshot comparisons and two reference-based correction rounds remain incomplete.

The previous local hero had a pale sky, an off-screen train at first load, little activity in the upper sky, similar-toned depth layers, and no visual time indicator. This update addresses those five local differences with original assets and motion. The user's requested left-aligned name is retained rather than the reference's centered name.

## Local review and verification

The local screenshots were reviewed in successive passes at desktop and mobile sizes. Five issues identified and addressed were:

1. The hero lacked foreground activity: added a train entrance, platform, figures, sun and birds.
2. The skyline and hills had little separation: deepened their colors and adjusted the text scrims.
3. The clock overlapped a location label: removed the redundant label.
4. The first mobile train placement was clipped: adjusted its position and size.
5. The train and lights were hard to see at night, and the progress indicator ran ahead of the page: adjusted the foreground and light layers and aligned the indicator with scrolling.

These were local review rounds, not comparisons against reference screenshots. The reference's precise sky progression, light timing and entrance behavior remain unknown because the requested capture was blocked. Local screenshots are in `tmp/site-before`, `tmp/site-after-1`, `tmp/site-after-2`, `tmp/site-after-3` and `tmp/site-final-reviewed`.

Twelve sampled desktop and mobile text positions exceeded the WCAG AA 4.5:1 contrast threshold; this is not a complete accessibility audit. A short synthetic headless scroll averaged approximately 59 frames per second, which does not guarantee performance on all devices. The six existing real project videos were preserved and checked; the ATPL project has no local preview media. Sky grading uses opacity fades between original illustrated layers, and text changes to the night palette near dusk rather than continuously interpolating its color.
