#!/usr/bin/env python3
"""Python runner and input validator for tax-vat-01gtgt-deduction."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "027",
  "slug": "tax-vat-01gtgt-deduction",
  "title": "Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025",
  "description": "Hướng dẫn lập tờ khai thuế GTGT Mẫu 01/GTGT theo Luật Thuế GTGT 48/2024/QH15 và Nghị định 181/2025/NĐ-CP, trọng tâm kiểm soát điều kiện thanh toán không dùng tiền mặt từ 5 triệu đồng trở lên.",
  "category": "Thuế & Kế toán Doanh nghiệp 2026",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Bảng kê hóa đơn đầu ra",
      "detail": "Toàn bộ HĐĐT bán ra phát sinh trong kỳ, phân nhóm KCT, 0%, 5%, 8%, 10%."
    },
    {
      "field": "Bảng kê hóa đơn đầu vào",
      "detail": "Toàn bộ HĐĐT mua vào, chứng từ nộp thuế GTGT khâu nhập khẩu, thuế GTGT nộp thay NTNN."
    },
    {
      "field": "Sổ phụ ngân hàng & chứng từ thanh toán",
      "detail": "Ủy nhiệm chi, báo nợ, chứng từ ví điện tử doanh nghiệp hoặc biên bản bù trừ công nợ."
    },
    {
      "field": "Tờ khai 01/GTGT kỳ trước",
      "detail": "Số thuế GTGT còn được khấu trừ chuyển kỳ sau tại chỉ tiêu [43] của kỳ liền trước."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Sàng lọc hóa đơn đầu vào theo ngưỡng 5 triệu đồng",
      "actions": [
        "Lọc toàn bộ hóa đơn có tổng giá trị thanh toán >= 5.000.000 đồng (đã gồm VAT) và kiểm tra chứng từ thanh toán không dùng tiền mặt tương ứng.",
        "Gom nhóm các hóa đơn mua cùng ngày, cùng nhà cung cấp có giá trị dưới 5 triệu nhưng tổng cộng trong ngày >= 5 triệu để đối chiếu chứng từ chuyển khoản."
      ]
    },
    {
      "stepTitle": "Kiểm tra điều kiện thanh toán trả chậm và ủy quyền",
      "actions": [
        "Với hóa đơn >= 5 triệu chưa đến hạn thanh toán theo hợp đồng, tạm kê khai khấu trừ nhưng gắn cờ theo dõi hạn thanh toán thực tế.",
        "Nếu đến hạn thanh toán theo hợp đồng mà vẫn chưa có chứng từ không dùng tiền mặt (hoặc chi tiền mặt), thực hiện kê khai điều chỉnh giảm thuế GTGT đã khấu trừ."
      ]
    },
    {
      "stepTitle": "Tổng hợp chỉ tiêu đầu vào và đầu ra trên 01/GTGT",
      "actions": [
        "Kết chuyển chỉ tiêu [43] kỳ trước vào chỉ tiêu [22] kỳ này.",
        "Điền chính xác giá trị và thuế GTGT mua vào tại [23], [24], số thuế đủ điều kiện khấu trừ tại [25] và doanh thu, thuế bán ra từ [26] đến [33]."
      ]
    },
    {
      "stepTitle": "Đối chiếu chỉ tiêu hoàn, nộp hoặc khấu trừ chuyển kỳ",
      "actions": [
        "Kiểm tra công thức [36] = [35] - [25] - [22] để xác định thuế phải nộp ([40]) hoặc còn được khấu trừ chuyển kỳ sau ([43]).",
        "Đối chiếu khớp 100% số dư cuối kỳ chỉ tiêu [43] với số dư Nợ TK 133 trên sổ cái kế toán."
      ]
    },
    {
      "stepTitle": "Lưu trữ hồ sơ và kiểm tra hóa đơn rủi ro",
      "actions": [
        "Rà soát trạng thái hoạt động của người bán trên hệ thống Cổng thông tin người nộp thuế để loại trừ hóa đơn của DN bỏ địa chỉ kinh doanh.",
        "Lưu trọn bộ XML/PDF hóa đơn, sao kê ngân hàng và tờ khai đã nộp kèm thông báo chấp nhận của cơ quan thuế."
      ]
    }
  ],
  "rules": [
    "Ngưỡng bắt buộc thanh toán không dùng tiền mặt: >= 5.000.000 đồng (đã bao gồm thuế GTGT) theo NĐ 181/2025/NĐ-CP.",
    "Mua nhiều lần trong cùng một ngày từ một nhà cung cấp có tổng giá trị >= 5.000.000 đồng cũng bắt buộc thanh toán không dùng tiền mặt.",
    "Thuế GTGT phải nộp trong kỳ [40] = Thuế GTGT đầu ra [35] - Thuế GTGT đầu vào được khấu trừ [25] - Thuế GTGT kỳ trước chuyển sang [22]."
  ],
  "pitfalls": [
    "Áp dụng nhầm ngưỡng cũ 20 triệu đồng trước đây, dẫn đến chi tiền mặt cho hóa đơn 6 - 19 triệu đồng và bị loại toàn bộ thuế GTGT đầu vào.",
    "Tách nhỏ nhiều hóa đơn trong cùng một ngày dưới 5 triệu đồng để trả tiền mặt cho cùng một người bán.",
    "Dùng tài khoản cá nhân của nhân viên chuyển khoản cho nhà cung cấp khi chưa có quy chế ủy quyền thanh toán hợp lệ bằng văn bản."
  ],
  "checklist": [
    "Tờ khai 01/GTGT hoàn chỉnh (XML/PDF) khớp sổ cái TK 133 và TK 3331.",
    "Bảng kiểm soát hóa đơn >= 5 triệu đồng kèm trạng thái chứng từ ngân hàng.",
    "Danh sách theo dõi hóa đơn mua trả chậm chưa đến hạn thanh toán.",
    "Báo cáo kiểm tra tình trạng hoạt động của toàn bộ nhà cung cấp trong kỳ."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
