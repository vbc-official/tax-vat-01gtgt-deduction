#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="027"
SKILL_SLUG="tax-vat-01gtgt-deduction"
REPO_URL="https://github.com/vbc-official/tax-vat-01gtgt-deduction.git"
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
  printf '  - %s: %s\n' "Bảng kê hóa đơn đầu ra" "Toàn bộ HĐĐT bán ra phát sinh trong kỳ, phân nhóm KCT, 0%, 5%, 8%, 10%."
  printf '  - %s: %s\n' "Bảng kê hóa đơn đầu vào" "Toàn bộ HĐĐT mua vào, chứng từ nộp thuế GTGT khâu nhập khẩu, thuế GTGT nộp thay NTNN."
  printf '  - %s: %s\n' "Sổ phụ ngân hàng & chứng từ thanh toán" "Ủy nhiệm chi, báo nợ, chứng từ ví điện tử doanh nghiệp hoặc biên bản bù trừ công nợ."
  printf '  - %s: %s\n' "Tờ khai 01/GTGT kỳ trước" "Số thuế GTGT còn được khấu trừ chuyển kỳ sau tại chỉ tiêu [43] của kỳ liền trước."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Tờ khai 01/GTGT hoàn chỉnh (XML/PDF) khớp sổ cái TK 133 và TK 3331."
  printf '%s\n' "2. [ ] Bảng kiểm soát hóa đơn >= 5 triệu đồng kèm trạng thái chứng từ ngân hàng."
  printf '%s\n' "3. [ ] Danh sách theo dõi hóa đơn mua trả chậm chưa đến hạn thanh toán."
  printf '%s\n' "4. [ ] Báo cáo kiểm tra tình trạng hoạt động của toàn bộ nhà cung cấp trong kỳ."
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
