#!/bin/bash
set -u
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL_DIR="$(dirname "$SCRIPT_DIR")"
bash "$SCRIPT_DIR/../../../../../tests/skill-structure-check.sh" "$SKILL_DIR"
