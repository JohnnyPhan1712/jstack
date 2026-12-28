# Source this file from the project root before running the inventory helpers.
case "${1:-}" in
  claude) root="$HOME/.claude"; project=.claude ;;
  antigravity) root="$HOME/.gemini/config"; project=.agents ;;
  codex|chatgpt) root="$HOME/.agents"; project=.agents ;;
  *) echo "Select claude, antigravity, chatgpt or codex" >&2; return 1 ;;
esac
export SKILL_STOCKTAKE_GLOBAL_DIR="$root/skills"
export SKILL_STOCKTAKE_PROJECT_DIR="$PWD/$project/skills"
export SKILL_STOCKTAKE_OBSERVATIONS=/dev/null
RESULTS_JSON="$root/skill-stocktake-$1-results.json"
if [[ "$1" == claude ]]; then
  export SKILL_STOCKTAKE_OBSERVATIONS="$root/observations.jsonl"
  RESULTS_JSON="$root/skill-stocktake-results.json"
fi
unset root project
