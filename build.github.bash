#!/usr/bin/env bash
# Lightweight APK build wrapper for CI or local use.
# Usage:
#   BUILD_TYPE=Debug ./build.github.bash
#   BUILD_TYPE=Debug FLAVOR=demo ./build.github.bash
#
# Environment:
#   ANDROID_SDK_ROOT - optional, defaults to $HOME/Android/Sdk
#   BUILD_TYPE - Debug or Release (default: Debug)
#   FLAVOR - optional product flavor name (case-sensitive as used in gradle)
#   GRADLEW - optional path to gradlew (default: ./gradlew)
set -euo pipefail

# Defaults
ANDROID_SDK_ROOT="${ANDROID_SDK_ROOT:-$HOME/Android/Sdk}"
BUILD_TYPE="${BUILD_TYPE:-Debug}"
FLAVOR="${FLAVOR:-}"
GRADLEW="${GRADLEW:-./gradlew}"
WORKSPACE="${GITHUB_WORKSPACE:-$(pwd)}"

echo "Starting APK build"
echo "WORKSPACE: $WORKSPACE"
echo "ANDROID_SDK_ROOT: $ANDROID_SDK_ROOT"
echo "BUILD_TYPE: $BUILD_TYPE"
if [ -n "$FLAVOR" ]; then
  echo "FLAVOR: $FLAVOR"
fi

# Ensure gradlew exists
if [ ! -x "$GRADLEW" ]; then
  if [ -f "$GRADLEW" ]; then
    chmod +x "$GRADLEW"
  else
    echo "gradlew not found at '$GRADLEW'. Please run this script from project root or set GRADLEW variable." >&2
    exit 2
  fi
fi

# Build task assembly name: assemble{Flavor}{BuildType} or assemble{BuildType}
if [ -n "$FLAVOR" ]; then
  TASK="assemble${FLAVOR}${BUILD_TYPE}"
else
  TASK="assemble${BUILD_TYPE}"
fi

echo "Running Gradle task: $TASK"
# Run gradle build
"$GRADLEW" "$TASK" --no-daemon --console=plain

# Find APK/AAB outputs
echo "Looking for artifacts..."
ARTIFACTS=()
while IFS= read -r -d $'\0' file; do
  ARTIFACTS+=("$file")
done < <(find "$WORKSPACE" -type f \( -name "*.apk" -o -name "*.aab" \) -path "*/build/outputs/*" -print0 || true)

if [ ${#ARTIFACTS[@]} -eq 0 ]; then
  echo "No APK/AAB artifacts found under build/outputs. Listing tree for debugging:"
  ls -la "$WORKSPACE" || true
  exit 0
fi

echo "Found artifacts:"
for f in "${ARTIFACTS[@]}"; do
  echo " - $f"
done

# Create artifact copy directory for CI upload
OUT_DIR="${WORKSPACE}/build_artifacts"
mkdir -p "$OUT_DIR"
for f in "${ARTIFACTS[@]}"; do
  cp -v "$f" "$OUT_DIR/"
done

echo "Artifacts copied to: $OUT_DIR"
echo "Build finished."