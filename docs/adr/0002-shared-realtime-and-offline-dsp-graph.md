# 0002: Shared Real-Time and Offline DSP Graph

Status: accepted

Users can tweak live DJ effects (speed/pitch, sub-bass drive, cathedral reverb, krush distortion, 8D panning) and export any TrackVariant or custom session to a downloadable `.wav` file. Rather than maintaining separate preview and render codebases that drift in sound, both real-time playback (`AudioContext`) and offline export (`OfflineAudioContext`) execute the exact same pure pattern scheduler and DSP graph builder.

## Consequences

- Exported `.wav` files match the tonal character, rhythm, and applied FX overrides heard during live Deck playback.
- All synthesis math and pattern scheduling can be unit-tested deterministically against `BaseAudioContext` fakes without waiting for real-time audio clocks.
