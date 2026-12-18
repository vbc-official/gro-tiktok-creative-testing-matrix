#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="330"
SKILL_SLUG="gro-tiktok-creative-testing-matrix"
REPO_URL="https://github.com/vbc-official/gro-tiktok-creative-testing-matrix.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Creative Performance Metrics" "2-second view rate, 6-second view rate, average watch time, CTR, CVR, and CPA by video ID."
  printf '  - %s: %s\n' "Product Angles & Objections" "Top 3-5 customer pain points, desired outcomes, and purchase objections."
  printf '  - %s: %s\n' "Production Capacity" "Weekly volume of creator UGC videos, internal shoots, or modular edits available."
  printf '  - %s: %s\n' "Spark Ad Authorization Codes" "Active TikTok post authorization codes from brand or creator handles."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Monthly Angle x Hook creative testing matrix spreadsheet."
  printf '%s\n' "2. [ ] TikTok 9:16 safe-zone and modular brief template for creators."
  printf '%s\n' "3. [ ] Diagnostic scorecard ranking active videos by Hook Rate, Hold Rate, CTR, and CPA."
  printf '%s\n' "4. [ ] Spark Ad scaling checklist with comment moderation SOP."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
