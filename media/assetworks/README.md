# AssetWorks · Catch the wrong image

[Watch the 36-second film](https://kujo-assetworks-9d00125.devio-digital.workers.dev/) · [Read the narration](transcript.txt) · [Inspect the recorded runs](proof.json)

Both images are 256-byte SVGs. An agent registers the square as cover.svg and checks the file before publishing. A circle takes its place at the same path. AssetWorks reports checksum_drift and exits 1. The demo agent holds the release until the original passes validation again. The example never publishes either image.

## Replay the demo

From this directory, set KUJO_BIN to the absolute path of the Kujo executable. Run `node check.mjs` with Node, FFmpeg and ffprobe installed. The replay uses the repository launcher inside a fresh temporary directory. It compares the three responses, ignoring the per-run history cursor. It also checks the encoded video and captions against the transcript.

The agent reads the JSON even on an unsuccessful exit. It requires a complete, valid result for the single expected record. READY and HOLD belong to the demonstration policy. AssetWorks supplies the validation result. The actor label comes from the caller.

## Production

The first eight seconds show the image swap and equal file sizes. At 8 seconds the agent binds the file and reads the manifest. At 16 seconds the replacement enters the filmstrip. At 20 seconds a Bloodshot registration scan compares the two SHA-256 prefixes. The second comes from hashing the replacement locally in replay.mjs. At 24 seconds the agent reads the error, then restores the square at 28 seconds. The Kujo bumper starts at 32 seconds.

The compositor pairs an original moving contact sheet with the registration animation from kujolang/concord (media/concord). Use bloodshot.sh only in an isolated configured Bloodshot checkout to rebuild that layer. The Kujo SVG, Departure Mono and dither artwork come from the ReaderSignal production. The score is an original Sound instrumental. The mix ducks the score under nine ElevenLabs Siren v4 cues.

Run `npm ci` then `bash render.sh preview` for scene stills. For a full render, restore the private takes directory or authorize new ElevenLabs generation with `node narrate.mjs --allow-tts` using the configured account. Run `bash render.sh` then `node check.mjs`. The deployed player switches among recorded results without sending files to a server.

The master has 864 monochrome frames at 1080p24, stereo audio at −16.6 LUFS and nine caption cues. The live assets matched the production files. Playback and the three recorded states passed at widths of 390 and 1440 pixels.
