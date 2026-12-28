#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
: "${BLOODSHOT:?Set BLOODSHOT to a configured Bloodshot checkout}"
cp registration.blood "$BLOODSHOT/src/examples/flagship/"
(cd "$BLOODSHOT" && ./scripts/bloodshot verify registration && ./scripts/bloodshot render registration target/registration.mp4 --no-audio)
cp "$BLOODSHOT/target/registration.mp4" registration.mp4
ffmpeg -v error -y -i "$BLOODSHOT/target/registration.wav" -c:a flac registration.flac
