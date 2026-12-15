# Miguelhub

Domain vocabulary for Miguelhub, an interactive Montagem, Neck Hurt Funk, Mega Miguel Phonk, and Brainrot audio vault and live DJ deck.

## Language

**TrackFamily**:
A canonical base composition defined by its subgenre identity, tempo baseline, rhythmic percussion pattern, bass contour, and melodic lead motif.
_Avoid_: Song, BaseTrack, ParentTrack

**EditPreset**:
A standardized DJ transformation profile that alters playback speed, pitch, sub-bass drive, reverb, distortion, gating, or spatial panning.
_Avoid_: Filter, EffectType, RemixStyle

**TrackVariant**:
A single playable audio entry formed by pairing one TrackFamily with one EditPreset.
_Avoid_: Version, Remix, SoundItem

**Subgenre**:
One of the five stylistic waves organizing TrackFamilies in the catalog: Neck Hurt & Mango Funk, Mega Miguel Phonk, Brainrot & Resurrected Memes, Krushfunk & Glitch, and Cathedral Baile.
_Avoid_: Category, Genre, Tag

**Deck**:
The active playback unit controlling transport state, current TrackVariant or CustomAudioSlot, live parameter overrides, and audio visualization.
_Avoid_: Player, AudioController, Turntable

**FxRackState**:
The live set of real-time DJ effect parameters (speed rate, bass drive, reverb mix, krush drive, spatial pan) overriding or shaping audio output.
_Avoid_: Equalizer, Settings, AudioConfig

**CustomAudioSlot**:
A user-supplied local audio file loaded into the Deck so its audio flows through the live FxRackState and offline export pipeline.
_Avoid_: Upload, UserTrack, LocalFile

**Crate**:
A named collection of TrackVariant identifiers saved by the listener, including the built-in Favorites crate.
_Avoid_: Playlist, Folder, Collection

**Category**:
The single folder a catalog track belongs to (`misery`, `neck-hurt`, `mashups`, …). It drives the folder chips and is the track's home in the catalog.
_Avoid_: Genre, Subgenre, Tag

**Curated Folder**:
An editorially defined overlay that lists catalog track ids which also surface as one dedicated crate view, such as `misery-neck-hurt`. Generated from the catalog by `scripts/build-misery-neck-hurt-folder.mjs`; ids are referenced, never duplicated.
_Avoid_: Smart folder, Saved search, Playlist

**Collection**:
An ordered group of folders exposed as a top-level filter (`meme-brainrot`, `funk-montagem`, `mashups-battles`, `special`).
_Avoid_: Crate, Section, Tab
