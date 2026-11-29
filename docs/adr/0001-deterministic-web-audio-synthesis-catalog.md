# 0001: Deterministic Web Audio Synthesis Catalog

Status: accepted

We need at least 300 genuinely playable Montagem, Neck Hurt Funk, Mega Miguel Phonk, and Brainrot versions in the browser without relying on brittle third-party embeds or shipping hundreds of copyrighted audio binaries. We decided to model the vault deterministically as 30 distinct TrackFamily compositions paired with 12 standardized EditPreset transforms (360 TrackVariants) synthesized live via the Web Audio API, supplemented by a CustomAudioSlot for user-supplied local audio files.

## Consequences

- Every single one of the 360 versions works offline, loads instantly with zero broken external links, and drives live FFT spectrum visualization.
- Tracks stay deterministic across sessions and test suites while remaining distinct across families and edit variants.
