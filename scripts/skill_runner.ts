import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
