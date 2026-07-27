#!/bin/bash
INPUT=$(cat)
FILE_PATH=$(echo "$INPUT" | jq -r '.tool_input.file_path // empty')

if [ -z "$FILE_PATH" ]; then
  exit 0
fi

case "$FILE_PATH" in
  *.ts|*.tsx|*.js|*.jsx|*.json|*.css)
    cd "$CLAUDE_PROJECT_DIR" && pnpm exec oxfmt -- "$FILE_PATH"
    exit $?
    ;;
esac
