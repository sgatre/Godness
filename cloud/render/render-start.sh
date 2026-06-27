#!/bin/sh
set -eu

cd /home/node/app

DATA_ROOT="${SILLYTAVERN_DATAROOT:-/home/node/app/data}"
DEFAULT_USER_DIR="$DATA_ROOT/default-user"
SETTINGS_FILE="$DEFAULT_USER_DIR/settings.json"
DEFAULT_SETTINGS="/home/node/app/default/content/settings.json"

mkdir -p "$DATA_ROOT"
chown -R node:node "$DATA_ROOT"

run_as_node() {
  if command -v su >/dev/null 2>&1; then
    su node -c "$*"
  else
    "$@"
  fi
}

run_as_node npm run init

mkdir -p "$DEFAULT_USER_DIR"

for dir in \
  "thumbnails" \
  "thumbnails/bg" \
  "thumbnails/avatar" \
  "thumbnails/persona" \
  "worlds" \
  "user" \
  "User Avatars" \
  "user/images" \
  "groups" \
  "group chats" \
  "chats" \
  "characters" \
  "backgrounds" \
  "NovelAI Settings" \
  "KoboldAI Settings" \
  "OpenAI Settings" \
  "TextGen Settings" \
  "themes" \
  "movingUI" \
  "extensions" \
  "instruct" \
  "context" \
  "QuickReplies" \
  "assets" \
  "user/workflows" \
  "user/files" \
  "vectors" \
  "backups" \
  "sysprompt" \
  "reasoning"; do
  mkdir -p "$DEFAULT_USER_DIR/$dir"
done

mkdir -p "$DATA_ROOT/_css" "$DATA_ROOT/_errors" "$DATA_ROOT/_cache" "$DATA_ROOT/_storage"

if [ ! -s "$SETTINGS_FILE" ]; then
  echo "Seeding default-user settings.json into persistent data disk..."
  cp "$DEFAULT_SETTINGS" "$SETTINGS_FILE"
fi

rm -f "$DATA_ROOT/content.log" "$DEFAULT_USER_DIR/content.log"
chown -R node:node "$DATA_ROOT"

if command -v su >/dev/null 2>&1; then
  exec su node -c "npm run start"
else
  exec npm run start
fi
