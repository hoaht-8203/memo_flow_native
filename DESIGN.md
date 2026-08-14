# DESIGN.md — MemoFlow Native

> **Locked Design System Source of Truth (Phase 2.1 — Thumb-Zone & Binary Recall)**  
> Thiết lập nền tảng UI & Interaction theo chuẩn **Hallmark Design Discipline** (Anti-AI-Slop).  
> Mọi phase tiếp theo BẮT BUỘC phải đọc và tuân thủ tài liệu này.

---

## 1. Product Personality & Identity Triad

MemoFlow là ứng dụng mobile giúp việc học ngoại ngữ và kiến thức chuyên sâu bằng **Spaced Repetition (SRS)** trở nên tĩnh tại, có cảm xúc và phản hồi vật lý sắc nét.

### Tỷ lệ tinh thần định danh (Identity Triad):
- **Visual Foundation: Editorial Memory (~65%)** — Bố cục trang mở, phân cấp bằng Typographic Scale, khoảng trắng và Marginal Index Hairlines. Tuyệt đối không lồng Card trong Card.
- **Interaction Foundation: Kinetic Memory (~30%)** — Tương tác có khối lượng vật lý (mechanical compression, elastic spring return, độ lún `translateY: 2pt`, seam response).
- **Ambient & Progress: Living Memory (~5%)** — Dấu vết tiến độ (progress trace) thanh mảnh, tinh tế, không đồ họa nhấp nháy liên tục hay particle soup.

---

## 2. Identity Invariants (7 Quy Tắc Bất Biến)

1. ⚡ **Content is the Hero**: Kiến thức học tập (chữ Kanji, từ vựng, câu ví dụ) luôn là trung tâm thị giác duy nhất. UI chrome và tab bar phải nhường sự chú ý cho nội dung.
2. ⚡ **Persimmon is a Trace**: Màu Persimmon Ember (`#E25C38`) chủ yếu xuất hiện như dải chỉ thị mép (Edge Seam), vạch tiến trình (Progress Trace), điểm neo từ khóa (Keyword Landmark) hoặc Primary CTA. Không dùng làm nền trang trí cho các khối tĩnh.
3. ⚡ **UI Has Mass**: Mọi tương tác quan trọng (Primary CTA, Recall Switches) phải có đặc tính vật lý: độ nén (compression), độ lún (translateY), độ phản hồi haptic và độ hồi phục đàn hồi (spring return). Không dùng generic duration + ease.
4. ⚡ **Spatial Continuity**: Trạng thái mới phải có mối quan hệ không gian rõ ràng với trạng thái trước (Split Seam unmasking, Backplate settling). Không lạm dụng generic fade-out / fade-in.
5. ⚡ **Calm When Idle, Alive When Touched**:
   - Khi ở trạng thái nghỉ: Giao diện tĩnh lặng, thoáng đãng, dễ đọc, không hiệu ứng chuyển động vô nghĩa.
   - Khi chạm vào: Phản hồi cơ học sống động, tức thì, dứt khoát.
6. ⚡ **Binary Recall Principle**: MemoFlow chỉ hỏi người học một câu duy nhất: *"Bạn có nhớ nội dung này hay không?"* (`Chưa thuộc` vs `Thuộc`). Toàn bộ độ phức tạp của thuật toán (Again / Hard / Good / Easy / FSRS) được giấu kín phía sau kiến trúc `RatingResolver`. Giao diện không bắt người học phải phân vân giữa các mức độ thuật toán trong phiên ôn tập tốc độ cao.
7. ⚡ **Thumb-Zone Principle**: Các thao tác có tần suất cao nhất trong phiên học (Xem đáp án, Đánh dấu Chưa thuộc, Đánh dấu Thuộc) BẮT BUỘC phải nằm trọn trong vùng ngón cái thoải mái (Lower Thumb Zone) trên iPhone khi cầm một tay. Toàn bộ bề mặt thẻ học cũng là vùng chạm mở đáp án.

---

## 3. Product Copy Rules

Toàn bộ copy trên production UI phải tự nhiên, đơn giản và trực tiếp bằng Tiếng Việt:
- ✅ *Dùng*: "42 thẻ cần ôn", "Bắt đầu ôn tập", "Tiếp tục phiên học", "Xem đáp án", "Chưa thuộc", "Thuộc", "Hoàn thành phiên học", "Hôm nay đã xong."
- ❌ *CẤM*: "Pressure Load", "Discharge Queue", "Tension Resistance", "Memory Seeds", "Stack Equilibrium", "Again/Hard/Good/Easy", "Sai/Đúng".

---

## 4. Canonical Color Tokens (Warm Editorial & Persimmon)

```typescript
colors: {
  // Canvas & Surfaces
  canvas: '#FBF9F5',          // Nền chính toàn màn hình (Parchment ấm)
  canvasSubtle: '#F3EFE6',    // Nền phụ, rãnh tiến trình
  surface: '#FFFFFF',         // Bề mặt nổi
  surfaceElevated: '#FFFFFF',
  surfaceSunken: '#EDE7DC',

  // Inks
  ink: '#1C1A17',             // Chữ chính (Carbon obsidian, APCA > 90)
  inkSecondary: '#5C5851',    // Chữ phụ, mô tả (APCA > 65)
  inkTertiary: '#8E887E',     // Metadata, marginalia
  inkInverse: '#FBF9F5',      // Chữ trên nền tối

  // Lines & Dividers
  border: '#E8E2D5',          // Hairline border
  borderStrong: '#D1C8B8',    // Border nhấn
  divider: '#EFEAE0',         // Đường phân cách mỏng

  // Accent & Action
  accent: '#E25C38',          // Persimmon Ember (Edge Seam, Primary CTA)
  accentSubtle: '#FBECE7',    // Nền chip/tag accent
  accentInk: '#FFFFFF',       // Chữ trên nền accent
  accentPressed: '#C74826',

  // Recall States & Feedback
  stateNew: '#3B82F6',        // Thẻ mới (Electric Blue)
  stateLearning: '#E25C38',   // Thẻ đang học (Persimmon)
  stateReview: '#D97706',     // Thẻ đến hạn (Amber)
  stateMastered: '#2E7D56',   // Thẻ đã thuộc (Forest Sage Moss)

  stateSuccess: '#2E7D56',    // Hoàn thành / Thuộc
  stateSuccessSubtle: '#E8F4EE',
  stateSuccessInk: '#FFFFFF',

  stateWarning: '#D97706',    // Cảnh báo
  stateWarningSubtle: '#FEF3C7',
  stateWarningInk: '#FFFFFF',

  stateDestructive: '#D9383A',// Chưa thuộc / Quên
  stateDestructiveSubtle: '#FEE2E2',
  stateDestructiveInk: '#FFFFFF',

  focusRing: '#E25C38',
  scrim: 'rgba(28, 26, 23, 0.45)',
}
```

---

## 5. Study Interaction Standards (Phase 2.1)

1. **Full Surface Touch-to-Reveal**: Người dùng có thể chạm vào bất kỳ đâu trên thân thẻ hoặc bấm thanh `Xem đáp án` ở vùng ngón cái để mở đáp án.
2. **Binary Recall Rail**: Hai nút bấm `Chưa thuộc` (trái) và `Thuộc` (phải) có chiều cao tối thiểu 56pt, phản hồi cơ học riêng biệt và vị trí cân bằng hoàn hảo cho cả người thuận tay trái lẫn tay phải.
3. **RatingResolver Boundary**: Tách biệt hoàn toàn giữa ý định học tập nhị phân của người dùng (`RecallOutcome`) và thuật toán xếp lịch FSRS trong tương lai (`FSRSRating`).
