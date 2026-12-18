# Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025

> **Nhóm chuyên môn:** Thuế & Kế toán Doanh nghiệp 2026 | **Kho độc lập:** `vbc-official/tax-vat-01gtgt-deduction` | **Giấy phép:** MIT

Hướng dẫn lập tờ khai thuế GTGT Mẫu 01/GTGT theo Luật Thuế GTGT 48/2024/QH15 và Nghị định 181/2025/NĐ-CP, trọng tâm kiểm soát điều kiện thanh toán không dùng tiền mặt từ 5 triệu đồng trở lên.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Kê khai thuế GTGT định kỳ tháng hoặc quý trên Mẫu 01/GTGT (kèm các phụ lục nếu có).
- Kiểm tra điều kiện khấu trừ thuế GTGT đầu vào đối với hóa đơn mua hàng hóa, dịch vụ có giá trị từ 5 triệu đồng trở lên.
- Xử lý các trường hợp mua nhiều lần trong ngày từ cùng một nhà cung cấp hoặc thanh toán trả chậm, bù trừ công nợ.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `tax-vat-01gtgt-deduction` để thực hiện: Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Kê khai 01/GTGT và kiểm soát ngưỡng thanh toán 5 triệu NĐ 181/2025."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Luật Thuế GTGT số 48/2024/QH15 (có hiệu lực từ 01/07/2025) quy định mọi hàng hóa dịch vụ mua vào đều phải có chứng từ thanh toán không dùng tiền mặt theo ngưỡng mới.
- Nghị định 181/2025/NĐ-CP quy định chi tiết ngưỡng thanh toán không dùng tiền mặt từ 5 triệu đồng trở lên (đã bao gồm thuế GTGT).
- Thông tư hướng dẫn kê khai mẫu biểu thuế GTGT 01/GTGT và các chỉ tiêu [21] đến [43].

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Bảng kê hóa đơn đầu ra** | Toàn bộ HĐĐT bán ra phát sinh trong kỳ, phân nhóm KCT, 0%, 5%, 8%, 10%. |
| **Bảng kê hóa đơn đầu vào** | Toàn bộ HĐĐT mua vào, chứng từ nộp thuế GTGT khâu nhập khẩu, thuế GTGT nộp thay NTNN. |
| **Sổ phụ ngân hàng & chứng từ thanh toán** | Ủy nhiệm chi, báo nợ, chứng từ ví điện tử doanh nghiệp hoặc biên bản bù trừ công nợ. |
| **Tờ khai 01/GTGT kỳ trước** | Số thuế GTGT còn được khấu trừ chuyển kỳ sau tại chỉ tiêu [43] của kỳ liền trước. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Bảng kê hóa đơn đầu ra": "<Toàn bộ HĐĐT bán ra phát sinh trong kỳ, phân nhó>",
  "Bảng kê hóa đơn đầu vào": "<Toàn bộ HĐĐT mua vào, chứng từ nộp thuế GTGT khâ>",
  "Sổ phụ ngân hàng & chứng từ thanh toán": "<Ủy nhiệm chi, báo nợ, chứng từ ví điện tử doanh >",
  "Tờ khai 01/GTGT kỳ trước": "<Số thuế GTGT còn được khấu trừ chuyển kỳ sau tại>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Sàng lọc hóa đơn đầu vào theo ngưỡng 5 triệu đồng
  - Lọc toàn bộ hóa đơn có tổng giá trị thanh toán >= 5.000.000 đồng (đã gồm VAT) và kiểm tra chứng từ thanh toán không dùng tiền mặt tương ứng.
  - Gom nhóm các hóa đơn mua cùng ngày, cùng nhà cung cấp có giá trị dưới 5 triệu nhưng tổng cộng trong ngày >= 5 triệu để đối chiếu chứng từ chuyển khoản.

### Bước 2: Kiểm tra điều kiện thanh toán trả chậm và ủy quyền
  - Với hóa đơn >= 5 triệu chưa đến hạn thanh toán theo hợp đồng, tạm kê khai khấu trừ nhưng gắn cờ theo dõi hạn thanh toán thực tế.
  - Nếu đến hạn thanh toán theo hợp đồng mà vẫn chưa có chứng từ không dùng tiền mặt (hoặc chi tiền mặt), thực hiện kê khai điều chỉnh giảm thuế GTGT đã khấu trừ.

### Bước 3: Tổng hợp chỉ tiêu đầu vào và đầu ra trên 01/GTGT
  - Kết chuyển chỉ tiêu [43] kỳ trước vào chỉ tiêu [22] kỳ này.
  - Điền chính xác giá trị và thuế GTGT mua vào tại [23], [24], số thuế đủ điều kiện khấu trừ tại [25] và doanh thu, thuế bán ra từ [26] đến [33].

### Bước 4: Đối chiếu chỉ tiêu hoàn, nộp hoặc khấu trừ chuyển kỳ
  - Kiểm tra công thức [36] = [35] - [25] - [22] để xác định thuế phải nộp ([40]) hoặc còn được khấu trừ chuyển kỳ sau ([43]).
  - Đối chiếu khớp 100% số dư cuối kỳ chỉ tiêu [43] với số dư Nợ TK 133 trên sổ cái kế toán.

### Bước 5: Lưu trữ hồ sơ và kiểm tra hóa đơn rủi ro
  - Rà soát trạng thái hoạt động của người bán trên hệ thống Cổng thông tin người nộp thuế để loại trừ hóa đơn của DN bỏ địa chỉ kinh doanh.
  - Lưu trọn bộ XML/PDF hóa đơn, sao kê ngân hàng và tờ khai đã nộp kèm thông báo chấp nhận của cơ quan thuế.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Ngưỡng bắt buộc thanh toán không dùng tiền mặt: >= 5.000.000 đồng (đã bao gồm thuế GTGT) theo NĐ 181/2025/NĐ-CP.
- Mua nhiều lần trong cùng một ngày từ một nhà cung cấp có tổng giá trị >= 5.000.000 đồng cũng bắt buộc thanh toán không dùng tiền mặt.
- Thuế GTGT phải nộp trong kỳ [40] = Thuế GTGT đầu ra [35] - Thuế GTGT đầu vào được khấu trừ [25] - Thuế GTGT kỳ trước chuyển sang [22].

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Áp dụng nhầm ngưỡng cũ 20 triệu đồng trước đây, dẫn đến chi tiền mặt cho hóa đơn 6 - 19 triệu đồng và bị loại toàn bộ thuế GTGT đầu vào.
- [!] Tách nhỏ nhiều hóa đơn trong cùng một ngày dưới 5 triệu đồng để trả tiền mặt cho cùng một người bán.
- [!] Dùng tài khoản cá nhân của nhân viên chuyển khoản cho nhà cung cấp khi chưa có quy chế ủy quyền thanh toán hợp lệ bằng văn bản.

### Checklist đầu ra bắt buộc
- [ ] Tờ khai 01/GTGT hoàn chỉnh (XML/PDF) khớp sổ cái TK 133 và TK 3331.
- [ ] Bảng kiểm soát hóa đơn >= 5 triệu đồng kèm trạng thái chứng từ ngân hàng.
- [ ] Danh sách theo dõi hóa đơn mua trả chậm chưa đến hạn thanh toán.
- [ ] Báo cáo kiểm tra tình trạng hoạt động của toàn bộ nhà cung cấp trong kỳ.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/tax-vat-01gtgt-deduction.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\tax-vat-01gtgt-deduction` (Windows) hoặc `~/.gemini/config/plugins/tax-vat-01gtgt-deduction` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/tax-vat-01gtgt-deduction/` vào `.agents/skills/tax-vat-01gtgt-deduction` hoặc `.claude/skills/tax-vat-01gtgt-deduction`.

### Cấu trúc tệp trong Repository
```text
tax-vat-01gtgt-deduction/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/tax-vat-01gtgt-deduction/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
