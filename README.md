# Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling (Ma trận thử nghiệm Creative TikTok Ads tốc độ cao và nhân rộng Spark Ads)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-tiktok-creative-testing-matrix` | **License:** MIT

- **EN:** Designs a high-velocity TikTok Ads creative testing matrix, modular hook-body-CTA iteration workflow, and Spark Ad scaling protocol.
- **VI:** **Ma trận thử nghiệm Creative TikTok Ads tốc độ cao và nhân rộng Spark Ads** - Thiết kế ma trận thử nghiệm mẫu quảng cáo TikTok Ads tốc độ cao, quy trình lặp lại hook-body-CTA dạng mô-đun và giao thức nhân rộng ngân sách qua Spark Ads.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling** (**Ma trận thử nghiệm Creative TikTok Ads tốc độ cao và nhân rộng Spark Ads**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- TikTok Ads CPAs spike after 5-10 days due to rapid creative fatigue.
- A team needs a repeatable weekly system to produce and test native UGC/lo-fi video ads.
- Organic TikTok posts or creator videos show strong engagement and need paid Spark Ad amplification.

**Sample Prompts (EN / VI):**
- *"Use `gro-tiktok-creative-testing-matrix` to execute Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling for my current project."*
- *"Áp dụng skill `gro-tiktok-creative-testing-matrix` (Ma trận thử nghiệm Creative TikTok Ads tốc độ cao và nhân rộng Spark Ads) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Rapid TikTok Ads Creative Testing Matrix and Spark Ad Scaling."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- The first 2-3 seconds (visual + audio hook) determine 70%+ of TikTok ad performance.
- Test modular components (Hook x Body x CTA) rather than filming completely unrelated concepts every time.
- Native platform aesthetics outperform overly polished studio commercials on TikTok.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Creative Performance Metrics** | 2-second view rate, 6-second view rate, average watch time, CTR, CVR, and CPA by video ID. |
| **Product Angles & Objections** | Top 3-5 customer pain points, desired outcomes, and purchase objections. |
| **Production Capacity** | Weekly volume of creator UGC videos, internal shoots, or modular edits available. |
| **Spark Ad Authorization Codes** | Active TikTok post authorization codes from brand or creator handles. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Creative Performance Metrics": "<2-second view rate, 6-second view rate, average >",
  "Product Angles & Objections": "<Top 3-5 customer pain points, desired outcomes, >",
  "Production Capacity": "<Weekly volume of creator UGC videos, internal sh>",
  "Spark Ad Authorization Codes": "<Active TikTok post authorization codes from bran>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Build the Angle x Hook Testing Matrix
  - Define 3 core messaging angles (e.g., Problem-Agitation, Social Proof/Unboxing, Comparison/Us-vs-Them).
  - Pair each angle with 3 distinct 2-second visual/verbal hooks to create a 9-variation test matrix.

### Step 2: Isolate Creative Tests in Dedicated Ad Groups
  - Run broad targeting (geo, age, language only) in a dedicated Testing Campaign with even budget distribution.
  - Limit each test ad group to 3-5 variations and run for 48-72 hours or 1.5x Target CPA spend.

### Step 3: Diagnose Funnel Drop-Off by Video Second
  - Check 2-second and 6-second retention rates to separate weak hooks from weak body storytelling.
  - Check CTR vs. Landing Page CVR to verify whether the ad over-promises or mismatches the landing page.

### Step 4: Iterate Winners Modularly
  - Take the winning body/offer and pair it with 3 new opening hooks, captions, or trending native audio tracks.
  - Retire losers decisively; never leave fatigued creatives draining budget.

### Step 5: Graduate Winners to Spark Ad Scaling
  - Promote top-performing creator or brand organic posts as Spark Ads inside a separate Scaling Campaign.
  - Monitor comment sentiment daily and pin high-trust social proof replies or FAQ responses.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Thumbstop / 2s Hook Rate Target: >= 30% of impressions.
- 6s Hold Rate Target: >= 12-15% of impressions (or >= 40% of 2s viewers).
- Creative Refresh Cadence: Ship 3-5 new hooks/variants per week for every $5k-$10k/week in spend.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Running polished 16:9 horizontal brand videos cropped into vertical 9:16 with unreadable text.
- [!] Placing critical text overlays in the bottom or right TikTok UI safe-zone where captions and icons cover them.
- [!] Editing a winning ad group directly instead of duplicating winners into a scaling campaign.

### Verification Checklist
- [ ] Monthly Angle x Hook creative testing matrix spreadsheet.
- [ ] TikTok 9:16 safe-zone and modular brief template for creators.
- [ ] Diagnostic scorecard ranking active videos by Hook Rate, Hold Rate, CTR, and CPA.
- [ ] Spark Ad scaling checklist with comment moderation SOP.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-tiktok-creative-testing-matrix.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-tiktok-creative-testing-matrix` (Windows) or `~/.gemini/config/plugins/gro-tiktok-creative-testing-matrix` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-tiktok-creative-testing-matrix/` into `.agents/skills/gro-tiktok-creative-testing-matrix` or `.claude/skills/gro-tiktok-creative-testing-matrix`.

### Repository Layout / Cấu trúc tệp
```text
gro-tiktok-creative-testing-matrix/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-tiktok-creative-testing-matrix/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
