---
name: str-ecommerce-dtc-contribution-margin
description: >-
  Use when: Scaling Meta, TikTok, or Google Shopping ad spend and needing to know the exact breakeven ROAS. Calculates true DTC ecommerce order and customer contribution margin after landed COGS, shipping, payment fees, returns, and paid acquisition (MER/ROAS) to prevent unprofitable scaling. Produces: Order-level CM1, CM2, and CM3 waterfall model. | Kích hoạt khi cần: Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC - Tính toán chính xác biên đóng góp thực tế trên từng đơn hàng và khách hàng DTC sau giá vốn nhập kho, vận chuyển, phí thanh toán, đổi trả và chi phí quảng cáo (MER/ROAS) để tránh mở rộng lỗ..
---

# Direct-to-Consumer (DTC) Ecommerce Unit Economics and Contribution Margin (Kinh tế học đơn vị và biên đóng góp cho thương mại điện tử DTC)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Startup, SaaS & Business Finance | **Repository:** `vbc-official/str-ecommerce-dtc-contribution-margin`
> **VI Summary:** Tính toán chính xác biên đóng góp thực tế trên từng đơn hàng và khách hàng DTC sau giá vốn nhập kho, vận chuyển, phí thanh toán, đổi trả và chi phí quảng cáo (MER/ROAS) để tránh mở rộng lỗ.

## 1. When to Use / Khi nào kích hoạt
- Scaling Meta, TikTok, or Google Shopping ad spend and needing to know the exact breakeven ROAS.
- Auditing why top-line Shopify/storefront revenue is growing while bank cash is shrinking.
- Evaluating bundle pricing, free-shipping thresholds, and wholesale vs DTC channel margins.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Measure Contribution Margin 1 (CM1: Gross Margin after landed COGS), CM2 (after fulfillment/shipping/returns), and CM3 (after paid ad spend).
- Track Marketing Efficiency Ratio (MER = Total Revenue / Total Ad Spend) alongside platform ROAS to catch attribution inflation.
- Model cash tied up in inventory reorder cycles separately from P&L order profitability.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Order & AOV Data** | Gross sales, discounts, refunds/returns %, and Average Order Value (AOV). |
| **Landed COGS & Fulfillment** | Product manufacturing, freight/duties, pick-pack labor, packaging, and outbound shipping. |
| **Payment & Platform Fees** | Gateway fees (e.g., 2.9% + $0.30), Shopify/marketplace commissions, and 3PL storage. |
| **Ad Spend & Repeat Rate** | Total paid media spend, agency fees, and 60/90/180-day repeat purchase rates. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
### Step 1: Compute Net Revenue and Landed COGS (CM1)
  - Start with Gross Order Value, subtract discounts and expected return/refund allowance to get Net Revenue.
  - Subtract true landed COGS (unit cost + inbound freight + customs/duties) to establish CM1.

### Step 2: Deduct Variable Fulfillment and Processing (CM2)
  - Subtract pick-and-pack fees, box/insert packaging, outbound shipping, and payment processing fees.
  - Calculate Breakeven ROAS = 1 / CM2 % (the minimum return on ad spend needed before losing money on first order).

### Step 3: Apply Paid Acquisition Cost (CM3)
  - Subtract Customer Acquisition Cost (or Ad Spend per Order) from CM2 to get true Contribution Margin 3 (CM3).
  - Compare first-order CM3 against 90-day and 180-day repeat cohort contribution to validate payback.

### Step 4: Audit MER and Cash Conversion
  - Compute blended MER (Total Net Sales / Total Marketing Spend) weekly to detect diminishing ad returns.
  - Check inventory days on hand and supplier deposit terms to ensure CM3 funds the next inventory PO.

### Step 5: Identify Margin Levers
  - Test raising free-shipping thresholds, bundling high-margin accessories, or renegotiating 3PL/freight rates.
  - Set hard ad-spend guardrails tied to CM3 % and MER floors.

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- CM1 = Net Revenue - Landed COGS; CM2 = CM1 - Fulfillment - Shipping - Payment Fees - Return Cost.
- CM3 = CM2 - Paid Marketing Spend; Breakeven ROAS = 1 / (CM2 / Net Revenue).
- MER (Marketing Efficiency Ratio) = Total Net Revenue / Total Paid Ad Spend.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Using factory unit cost without inbound freight, duties, and packaging, overstating gross margin by 10-15%.
- [!] Trusting platform-reported ROAS (which double-counts view-through conversions) instead of blended MER and CM3.
- [!] Offering site-wide 20% discounts plus free shipping on low-AOV orders, turning CM2 negative.

### Verification Checklist
- [ ] Order-level CM1, CM2, and CM3 waterfall model
- [ ] Breakeven ROAS and target MER guardrail table
- [ ] First-order vs 90/180-day cohort payback analysis
- [ ] AOV, bundle, and shipping-threshold margin optimization recommendations
