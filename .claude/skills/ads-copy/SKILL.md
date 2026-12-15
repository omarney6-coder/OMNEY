---
name: Platform-Specific Ad Copy Generator
description: Generates 10+ ad copy variations for any major ad platform with A/B testing, character-count compliance, and four proven copy frameworks (PAS, AIDA, BAB, 4Ps). Supports Darija (Moroccan Arabic dialect) for the Moroccan market — optimized for Facebook, Instagram, and TikTok.
---

# Platform-Specific Ad Copy Generator

## Skill Purpose
Generate 10+ production-ready ad copy variations for a specified advertising platform. Every ad is written to exact platform specifications (character limits, format requirements, best practices), includes A/B variations, and uses proven direct-response copy frameworks. Output is copy-paste ready — an ad buyer can drop these directly into the ad platform without editing.

## When to Use
- User runs `/ads copy <platform>`
- User asks to generate ad copy for a specific platform
- Called as a subagent from `/ads strategy` (the main orchestrator)
- User needs ready-to-use ad text for any major ad platform
- User wants multiple copy variations for A/B testing

## Input Requirements
- **Required:** Target platform (facebook, instagram, tiktok, meta) — **للسوق المغربي: facebook | instagram | tiktok**
- **Required:** Business context — either a URL to analyze, or prior audience/strategy data
- **Optional:** Specific product/service to advertise, audience persona to target, offer/promotion details, tone preferences
- **Optional:** `--lang darija` أو `--lang fr` لتحديد لغة الكوبي (الافتراضي: English — للمغرب استخدم darija)
- **Optional:** `--maroc` flag لتفعيل وضع السوق المغربي تلقائياً (يُفعّل الدارجة + benchmarks المغرب + Moroccan cultural context)

## Supported Platforms & Ad Formats

> 🇲🇦 **Moroccan Market Focus:** The three core platforms for Morocco are **Facebook**, **Instagram**, and **TikTok**. These are detailed below with Moroccan-specific specs and Darija copy guidance.

### 📘 Facebook (Primary Platform for Morocco)
| Format | Primary Text | Headline | Description | Other |
|---|---|---|---|---|
| Facebook Feed | 125 chars visible (500+ allowed) | 40 chars | 30 chars | CTA button |
| Stories | Minimal overlay text | Short overlay | N/A | Swipe-up CTA |
| Carousel | 125 chars (shared) | 40 chars/card | 20 chars/card | 2-10 cards |
| Video Feed | 125 chars visible | 40 chars | 30 chars | CTA button |
| Lead Form | 125 chars | 40 chars | 30 chars | Pre-filled form |

**🇲🇦 Darija Copy Notes — Facebook:**
- ضع السعر دائماً في الإعلان (المغاربة يريدون رؤية الثمن مباشرة)
- اذكر "الدفع عند التسليم" إذا كان متاحاً — يرفع التحويلات بنسبة 40%+
- الجملة الأولى لازم تشد الانتباه قبل "اقرأ أكثر" (125 حرف)
- Facebook Live للبيع المباشر فعّال جداً في المغرب
- أوقات الذروة: 19:00-23:00 و12:00-14:00 (GMT+1)

### 📸 Instagram (Visual Platform — Morocco Growing Fast)
| Format | Primary Text | Headline | Description | Other |
|---|---|---|---|---|
| Feed Post | 125 chars visible, 2200 max | 40 chars | N/A | CTA button |
| Stories | Minimal text overlay | Short overlay | N/A | Swipe-up/Link CTA |
| Reels | 72 chars visible in feed | N/A | N/A | Audio + CTA |
| Carousel | 125 chars | 40 chars | N/A | 2-10 cards |
| Shopping | 125 chars | Product name | N/A | Product tag |

**🇲🇦 Darija Copy Notes — Instagram:**
- Reels تحصل على 3x أكثر reach من Posts العادية في المغرب
- Before/After content فعّال جداً في الجمال، العقار، التكوين
- Hashtags بالعربية والفرنسية: #المغرب #Maroc #[مدينة]
- Caption: Hook أول 72 حرف ثم التفاصيل ثم CTA
- UGC (محتوى العملاء بالدارجة) يبني الثقة أكثر من الإعلان الرسمي

### 🎵 TikTok (Fastest Growing — Moroccan Youth 15-28)
| Format | Ad Text | Display Name | Other |
|---|---|---|---|
| In-Feed | 100 chars | 40 chars | CTA button, hashtags |
| TopView | 100 chars | 40 chars | First ad users see |
| Spark Ads | Original post caption | Original creator | Boost existing content |
| Brand Takeover | 100 chars | 40 chars | Full screen on open |

**🇲🇦 Darija Copy Notes — TikTok:**
- أول 3 ثوان تحدد نجاح الإعلان — Hook صادم بالدارجة إلزامي
- اكتب كـ content creator مغربي، مش كعلامة تجارية رسمية
- استخدم الموسيقى المغربية الشائعة (rap mghribi، chaabi، pop)
- Hashtags: #المغرب #fyp #foryoupage + hashtags خاصة بالقطاع
- Spark Ads (تعزيز منشور عضوي) أفضل ROI في المغرب

---

> **ملاحظة:** Google Ads وLinkedIn وYouTube وPinterest مدعومة للأسواق الأخرى — للسوق المغربي ركّز على Facebook وInstagram وTikTok.

## How to Execute

### Step 1: Gather Business Context

If a URL is provided, fetch it using `WebFetch` and extract:
- Business name and industry
- Core value proposition
- Key products/services and pricing
- Target audience indicators
- Tone of voice and brand personality
- Unique selling points (USPs)
- Social proof elements (reviews, client count, years in business)
- Current offers or promotions

If audience data exists from a prior `/ads audience` run, reference the top personas.

Run supplementary research:
```
WebSearch: "[Business Name]" ads OR advertising
WebSearch: "[Industry]" best performing ad copy examples
WebSearch: "[Industry]" [platform] ad examples
```

### Step 2: Define Copy Inputs

Before writing any ad, establish these foundational elements:

```markdown
## Copy Foundation

**Business:** [Name]
**Industry:** [Category]
**Platform:** [facebook / instagram / tiktok]
**Primary Offer:** [What they're selling/promoting]
**USP:** [What makes them different — the #1 differentiator]
**Target Persona:** [Primary persona from audience research]
**Desired Action:** [What do we want the viewer to DO]
**Tone:** [Professional / Casual / Bold / Playful / Urgent / Authoritative]
**Proof Points:** [Stats, testimonials, awards, client count, results]
**Price/Offer:** [Pricing, discount, free trial, free consultation]

## 🇲🇦 Moroccan Market Context (if --maroc flag or Moroccan audience detected)
**Language:** [Darija / French / Mix (70% Darija + 20% French + 10% Fusha)]
**Price Currency:** [درهم مغربي — MAD]
**Payment Mention:** [هل الدفع عند التسليم متاح؟ — ذكره يرفع التحويلات]
**Season/Occasion:** [رمضان / العيد / الدخول المدرسي / الصيف / عادي]
**Target Cities:** [الدار البيضاء / الرباط / مراكش / فاس / طنجة / كل المغرب]
**Device:** [Mobile-first — Android 85% في المغرب]
```

### Step 3: Generate Ad Variations Using 4 Copy Frameworks

For each ad, apply one of the four frameworks:

#### Framework 1: PAS (Problem-Agitate-Solve)
- **Problem:** State the pain point the audience feels
- **Agitate:** Twist the knife — make them feel the cost of inaction
- **Solve:** Present the product/service as the relief

#### Framework 2: AIDA (Attention-Interest-Desire-Action)
- **Attention:** Bold opening that stops the scroll
- **Interest:** Interesting fact, story, or angle that pulls them in
- **Desire:** Paint the outcome — what life looks like after buying
- **Action:** Clear, compelling CTA

#### Framework 3: BAB (Before-After-Bridge)
- **Before:** Their current painful situation
- **After:** The transformed state they want
- **Bridge:** The product/service that gets them there

#### Framework 4: 4Ps (Promise-Picture-Proof-Push)
- **Promise:** Bold claim or guarantee
- **Picture:** Vivid image of the result
- **Proof:** Evidence (testimonial, stat, case study)
- **Push:** Urgency or scarcity to act now

### Step 4: Write Platform-Specific Ads

Generate **at least 10 ad variations** with A/B pairs for each. Use this structure:

---

#### Ad Variation Template (Google RSA Example)

```markdown
### Ad [Number] — [Framework Used] | Angle: [Pain/Benefit/Social Proof/Urgency]

**Version A:**

| Element | Copy | Chars |
|---|---|---|
| Headline 1 | [headline text] | [count]/30 |
| Headline 2 | [headline text] | [count]/30 |
| Headline 3 | [headline text] | [count]/30 |
| Description 1 | [description text] | [count]/90 |
| Description 2 | [description text] | [count]/90 |
| Display Path 1 | [path text] | [count]/15 |
| Display Path 2 | [path text] | [count]/15 |
| CTA | [call to action] | — |

**Version B (A/B Variation):**

| Element | Copy | Chars |
|---|---|---|
| Headline 1 | [alternate headline] | [count]/30 |
| Headline 2 | [alternate headline] | [count]/30 |
| Headline 3 | [alternate headline] | [count]/30 |
| Description 1 | [alternate description] | [count]/90 |
| Description 2 | [alternate description] | [count]/90 |
| Display Path 1 | [path text] | [count]/15 |
| Display Path 2 | [path text] | [count]/15 |
| CTA | [call to action] | — |

**Why this works:** [2-3 sentences explaining the psychology and angle]
**Best for:** [which audience persona / funnel stage]
**Testing note:** [what's being tested between A and B]
```

#### Ad Variation Template (Meta Example)

```markdown
### Ad [Number] — [Framework Used] | Angle: [Pain/Benefit/Social Proof/Urgency]

**Version A:**

| Element | Copy | Chars |
|---|---|---|
| Primary Text | [full ad copy — can be multi-line, include emojis where appropriate] | [count] |
| Headline | [headline text] | [count]/40 |
| Description | [description text] | [count]/30 |
| CTA Button | [Shop Now / Learn More / Sign Up / Get Offer / Book Now / Contact Us] | — |

**Version B (A/B Variation):**

| Element | Copy | Chars |
|---|---|---|
| Primary Text | [alternate copy] | [count] |
| Headline | [alternate headline] | [count]/40 |
| Description | [alternate description] | [count]/30 |
| CTA Button | [alternate CTA] | — |

**Why this works:** [explanation]
**Best for:** [persona / funnel stage]
**Testing note:** [what's being tested]
```

### Step 5: Ad Distribution Across Frameworks and Angles

Ensure the 10+ ads are distributed across frameworks and angles:

| # | Framework | Angle | Funnel Stage |
|---|---|---|---|
| Ad 1-2 | PAS | Pain/Problem | TOFU (awareness) |
| Ad 3-4 | AIDA | Benefit/Transformation | TOFU (awareness) |
| Ad 5-6 | BAB | Before/After | MOFU (consideration) |
| Ad 7-8 | 4Ps | Social Proof/Authority | MOFU (consideration) |
| Ad 9-10 | PAS | Urgency/Scarcity | BOFU (conversion) |
| Ad 11-12 | AIDA | Objection Handling | BOFU (conversion) |

### Step 6: Platform-Specific Best Practices

Include a best practices section at the end of the output:

**📘 Facebook (المغرب):**
- الجملة الأولى لازم تشد الانتباه — 125 حرف فقط تظهر قبل "اقرأ أكثر"
- ضع السعر بالدرهم مع ذكر العرض الخاص بوضوح
- اذكر "الدفع عند التسليم" إذا كان متاحاً — محوري في المغرب
- استخدم فواصل بين الفقرات وemojis لتحسين القراءة
- الـ Social proof (شهادات عملاء بالدارجة) يفوق وصف المنتج
- الأسئلة في Headline تزيد التفاعل 30-50%
- أوقات النشر المثلى: 12:00-14:00 و19:00-23:00 (GMT+1)
- الـ Facebook Live للبيع المباشر فعّال جداً للمغرب

**📸 Instagram (المغرب):**
- Reels أولاً — تحصل على 3x أكثر reach من Posts في المغرب
- Hook أول 72 حرف يظهر قبل "مزيد من المعلومات"
- Before/After content = أعلى engagement للجمال والتكوين والعقار
- استخدم Hashtags بالعربية والفرنسية: #المغرب #Maroc #[المدينة]
- UGC (محتوى العملاء) أفضل من المحتوى الرسمي — يبني الثقة
- Stories التفاعلية (Polls، Questions) تزيد الـ engagement
- الـ Aesthetic المغربي: ألوان دافئة، ديكور مغربي، هوية محلية

**🎵 TikTok (المغرب):**
- اكتب كـ Content Creator مغربي مش كعلامة تجارية رسمية
- أول 3 ثوان = كل شيء — Hook صادم بالدارجة إلزامي
- استخدم الموسيقى المغربية الشائعة (rap mghribi، chaabi)
- Hashtag strategy: #المغرب #fyp #[قطاعك] — 4-6 hashtags
- Spark Ads (تعزيز منشور عضوي) أفضل ROI من الإعلان المباشر
- الـ Tutorials والـ Storytelling بالدارجة = أعلى completion rate
- أوقات الذروة: 17:00-22:00 (GMT+1)

### Step 7: Headline Bank

Include a supplementary headline bank organized by angle:

```markdown
## Headline Bank (Quick-Reference)

### Benefit-Driven Headlines
1. [headline] ([char count])
2. [headline] ([char count])
3. [headline] ([char count])
4. [headline] ([char count])
5. [headline] ([char count])

### Pain-Point Headlines
1. [headline] ([char count])
2. [headline] ([char count])
3. [headline] ([char count])
4. [headline] ([char count])
5. [headline] ([char count])

### Social Proof Headlines
1. [headline] ([char count])
2. [headline] ([char count])
3. [headline] ([char count])

### Urgency/Scarcity Headlines
1. [headline] ([char count])
2. [headline] ([char count])
3. [headline] ([char count])

### Question Headlines
1. [headline] ([char count])
2. [headline] ([char count])
3. [headline] ([char count])
```

## Output Format

Save the complete output to `ADS-COPY-[PLATFORM].md` in the current working directory.

Replace `[PLATFORM]` with the actual platform name in caps: `FACEBOOK`, `INSTAGRAM`, `TIKTOK`.
For Moroccan market: `ADS-COPY-FACEBOOK-MAROC.md`, `ADS-COPY-INSTAGRAM-MAROC.md`, `ADS-COPY-TIKTOK-MAROC.md`

**File structure:**
```
# Ad Copy — [Platform]: [Business Name]
> Generated [date] | Source: [URL]
> Platform: [Platform] | Formats: [list of ad formats covered]
> Framework Mix: PAS, AIDA, BAB, 4Ps

## Copy Foundation
[copy inputs section]

## Ad Variations

### Ad 1 — [Framework] | [Angle]
[full ad with A/B variation]

### Ad 2 — [Framework] | [Angle]
[full ad with A/B variation]

[...continue for all 10+ ads]

## Headline Bank
[organized headline collection]

## Platform Best Practices
[platform-specific tips]

## Next Steps
1. Upload ads to [Platform] Ads Manager
2. Set up A/B tests: start with Ad [X]a vs Ad [X]b
3. Run `/ads hooks` to generate additional scroll-stopping openers
4. Run `/ads video <product>` if video ads are needed
5. Monitor CTR for first 72 hours, pause underperformers at [threshold]
```

## Quality Checklist
Before delivering the output, verify:
- [ ] At least 10 ad variations generated
- [ ] Every ad has an A/B variation
- [ ] All character counts are within platform limits
- [ ] Character counts are displayed next to every copy element
- [ ] All 4 copy frameworks are represented
- [ ] Ads cover TOFU, MOFU, and BOFU funnel stages
- [ ] Each ad includes "why this works" explanation
- [ ] Platform-specific formatting is correct (emojis for Meta, professional for LinkedIn, etc.)
- [ ] CTA buttons/text match platform options
- [ ] Headline bank is included
- [ ] Best practices section is included
- [ ] Output file is named correctly: ADS-COPY-[PLATFORM].md

## Copy Quality Standards

Every piece of ad copy must follow these rules:
1. **Specific over vague** — "Save 3 hours per week" beats "Save time"
2. **Numbers beat words** — "4.9-star rated" beats "highly rated"
3. **You over we** — "You'll get..." beats "We offer..."
4. **Active voice only** — "Cut your costs by 40%" beats "Costs can be reduced"
5. **One CTA per ad** — Never split attention between two actions
6. **Proof over claims** — "Trusted by 10,000+ businesses" beats "The best solution"
7. **Benefit over feature** — "Sleep better tonight" beats "Memory foam mattress"
8. **Platform-native tone** — TikTok reads like a Moroccan friend, Instagram reads like a lifestyle creator, Facebook reads like a trusted recommendation

## 🇲🇦 Darija Copy Quality Standards

When writing in Darija for the Moroccan market, every piece of copy must:
1. **Sound natural** — Use real Moroccan Darija, not translated Fusha or Egyptian dialect
2. **Price transparency** — Always include the price in MAD (درهم) — Moroccans expect it
3. **COD mention** — "الدفع عند التسليم متاح" if applicable — critical trust signal
4. **Delivery scope** — "التوصيل لجميع مدن المغرب" increases conversion significantly
5. **Cultural resonance** — Reference Moroccan seasons, occasions, cities where relevant
6. **Mix ratio** — 70% Darija + 20% French + 10% Fusha is the natural Moroccan communication style
7. **Avoid** — Egyptian, Lebanese, or Gulf dialect words not used in Morocco
8. **WhatsApp CTA** — "راسلنا على واتساب" is often more effective than website links in Morocco
