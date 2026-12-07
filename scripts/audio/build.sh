#!/bin/bash
# Rebuilds public/audio (recorded clips) from the content. Needs: Linux/macOS/WSL, python3, ffmpeg, espeak-ng, internet (GitHub) for the voices.
# usage: bash scripts/audio/build.sh
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
WORK="${AUDIO_WORK:-$HOME/.cache/mugox-audio}"; mkdir -p "$WORK/voices" "$WORK/wav" public/audio
[ -d "$WORK/venv" ] || python3 -m venv "$WORK/venv"
"$WORK/venv/bin/pip" install --quiet piper-tts
fetch() { # name url-name
  [ -f "$WORK/voices/$1.onnx" ] && return 0
  curl -sL "https://github.com/rhasspy/piper/releases/download/v0.0.2/$2.tar.gz" -o "$WORK/v.tgz"; tar -xzf "$WORK/v.tgz" -C "$WORK/voices"; rm -f "$WORK/v.tgz"
}
fetch en-us-lessac-medium voice-en-us-lessac-medium; fetch es-carlfm-x-low voice-es-carlfm-x-low; fetch zh_CN-huayan-medium voice-zh_CN-huayan-medium
find "$WORK/voices" -name '*.onnx*' -exec mv -n {} "$WORK/voices/" \; 2>/dev/null || true
npx tsx scripts/audio/collect.cts > "$WORK/items.json"
"$WORK/venv/bin/python" scripts/audio/synth.py "$WORK/items.json" "$WORK/wav" "$WORK/voices"
node scripts/audio/finish.mjs "$WORK/wav" public/audio
