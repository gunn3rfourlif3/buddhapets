# Item 1 — CJ sourcing results (live API data)

**12 October 2026.** All figures below are from CJ's own API, not estimates. Prices USD,
ZAR at 16.1. Freight quotes are CN → ZA, cheapest carrier.

---

## The finding that changes the plan

**Freight to South Africa is $15–19 per item, and it does not come down.**

| Product | CJ pid | Unit cost | Actual wt | Volumetric | Chargeable | Cheapest freight | Landed |
|---|---|---|---|---|---|---|---|
| Teng Wok felt house, 35 cm | 1372398536683032576 | **$1.77** | 1.02 kg | 2.59 kg | 2.59 kg | $18.66 | **$20.43** = R329 |
| Donut felt cave, 50 cm | 1572797129872125952 | **$6.27** | 0.75 kg | 3.19 kg | 3.19 kg | $14.81 | **$21.08** = R339 |
| Wooden puzzle feeder | 2408130817211607600 | **$4.36** | 0.92 kg | 0.42 kg | 0.92 kg | $17.23 | **$21.59** = R348 |

Look at the first and last rows. One product costs **$1.77** and the other **$4.36** — a 2.5×
difference — and they land within **R19 of each other**. Freight is 81–89% of landed cost on all
three.

**What follows from that:** the unit price is almost irrelevant to your economics. Sourcing a
cheaper item saves you nothing meaningful. The lever that matters is **retail price per
shipment** — which means higher-ticket products, not cheaper ones, and it means the Quiet Hours
bundle has to ship as *one* order to be worth anything.

I tested bundling: three units quoted $84.37, against $17.23 for one. Freight scales close to
linearly, so a three-item basket carries roughly three lots of freight. **The bundle does not
amortise shipping** — it only works if the retail prices carry it.

---

## Verdicts

**A1 cat cave — viable, but pick the right one.**
Sell the **Donut felt cave 50 cm** (pid 1572797129872125952): R339 landed, sell at **R799** for
58% gross. 857 merchants already list it, which means the photos are everywhere — reshoot. Comes
in pink, light grey, dark grey; the greys suit the brand, the pink does not.

The **60 cm** version of the same product jumps to **5.92 kg volumetric** — avoid it. Stock on
the parent listing was only 37 units, so confirm depth before launch.

**"Cat Cave Size L" (pid 1990440388647886849) is dead.** It costs $21.77, weighs 327 g, and
measures 40×40×45 cm — **14.4 kg volumetric**. Freight would be several hundred rand on a single
cat bed. This is exactly the trap the volumetric check exists to catch.

**A3 wooden puzzle feeder — viable.** pid 2408130817211607600, R348 landed, sell at **R799**
(56%). The only one of the three with no volumetric penalty — actual weight exceeds volumetric,
which for this catalogue is unusual and good.

**A4 canvas crate cover — not available at the spec I set.** CJ has no cotton or canvas crate
cover. The closest is an **Oxford polyester** cage cover (pid 1520676761867137024, $4.46–8.62),
which my own brief says to reject: shiny synthetic, wrong hand-feel for a premium den. I would
drop A4 rather than compromise it, and put a second cat product in its place.

---

## Two problems you need to decide on

### 1. The delivery estimates now on your live site are wrong

Yesterday I wrote "Estimated 12–25 days" into all 14 product pages from the matrix you supplied.
CJ's own API quotes, for South Africa:

| Carrier | Price (3 kg) | Quoted days |
|---|---|---|
| CJPacket Eub | $14.81 | **12–50** |
| PostNL | $30.53 | 15–45 |
| CJPacket Sensitive | $63.07 | 13–30 |
| CJPacket Ordinary | $81.49 | — |

The cheap carrier you would actually use says **up to 50 days**, not 25. Your pages currently
promise something the supplier does not. With a 60-Day Happy Pet Guarantee on top, a 50-day
delivery leaves a customer ten days to decide — that is a refund problem waiting to happen.

Options: quote the honest range ("12–50 days, usually under 30"), or pay for CJPacket Sensitive
at $63 and quote 13–30 days, which changes every price on the site. **This needs your call, and
it should not wait** — the wrong numbers are live right now.

### 2. The margin maths only works above about R750

At R330–350 landed, anything you sell below ~R700 is not worth shipping. That rules out most of
the "cheap win" products and argues for fewer, better items — which is the direction you wanted
anyway, but now there is a number behind it.

---

## Tooling

`scripts/cj.py` — read-only CJ client. `search`, `detail`, `freight`, `whoami`. It computes
volumetric and chargeable weight per variant automatically, so item 4 is now a one-line command
rather than a manual exercise. The API key lives in `.cj/api-key` (gitignored) and is never
printed. `countryCode=ZA` had to come out of the search call — CJ has no South African warehouse,
so filtering by it returns zero results for everything.

---

# Item 4 — volumetric, completed 6 November 2026

The outstanding leg of item 4 was **A7, the ceramic elevated feeder stand**. A1 (cat cave) was
done on 12 October; A4 (den cover) never got a volumetric run because CJ has no canvas crate
cover to run it on. A7 is now done, from CJ's own API.

## A7 candidates — chargeable weight and landed cost

Chargeable = greater of actual and (L×W×H)/5000. Freight is cheapest CN→ZA carrier
(CJPacket Eub). ZAR at 16.1.

| Candidate | CJ pid / vid | Unit | Actual | Volumetric | Chargeable | Freight | Landed |
|---|---|---|---|---|---|---|---|
| **Bamboo + ceramic tray stand** | 2605240832321639300 / …639900 | $6.30 | 1.63 kg | **3.36 kg** | 3.36 kg | $27.37 | **$33.67** = R542 |
| Ceramic double bowl, wooden stand — Large | 1856541696424038400 / …368193 | $7.70 | 1.22 kg | **1.84 kg** | 1.84 kg | $21.49 | **$29.19** = R470 |
| Ceramic double bowl, wooden stand — Small | 1856541696424038400 / …368192 | $7.27 | 0.96 kg | **1.34 kg** | 1.34 kg | $17.73 | **$25.00** = R403 |
| Ceramic elevated, tip-resistant | 2609120518401611200 / …612101 | $4.23 | 0.65 kg | 1.80 kg | 1.80 kg | not quoted | — |

**Volumetric binds on every one of them**, even the ceramic ones — which is not what I expected
from "heavy, check volumetric". Ceramic bowls are dense but the *packed box* is mostly air around
them, so the box decides the freight, not the stoneware.

**Chosen: the bamboo + ceramic tray stand**, despite being the dearest to land.

- It is the only candidate that matches the A7 description in the shortlist — stoneware on a
  bamboo frame, rather than a plastic-looking adjustable feeder.
- **listedNum 2.** Almost no other merchant lists it, so the photos are not already on 800 other
  stores (the donut cave's problem, at 857 merchants).
- At **R1 299** it carries 58% gross on R542 landed. That is above the R849–1 149 band in the
  shortlist — the band was written before freight was known, and R1 149 would be 53%.

**Rejected: the tip-resistant ceramic range** (2609120518401611200). Cheapest to land, but every
variant is a printed pattern — "Beaded Wisteria Flowers", "Dotted Heart", "Dotted Strawberry".
The brief rejects printed patterns, and these are the reason why.

**Fallback if the bamboo stand's stock disappoints:** the double bowl Large at R470 landed,
R1 149 retail, 59% gross. Per-variant stock came back empty from the API on all four candidates,
so **stock depth is unconfirmed** — parent listings showed 8 503 (bamboo) and 25 233 (double bowl),
which is the figure to re-check in the account before launch.

## A new fact about carriers — this bears on your delivery decision

My 12 October note recorded **CJPacket Ordinary** with no quoted transit time. It has one:
**7–13 days.** That is the fast option you were missing. But its price does not scale the way
Eub's does, and that changes the shape of the problem:

| Product | Eub $ / days | Ordinary $ / days | Landed on Ordinary | Retail needed for ~57% |
|---|---|---|---|---|
| Donut felt cave 50 cm | $14.81 / 12–50 | **$81.49** / 7–13 | R1 413 | ~R3 300 — **not sellable** |
| Wooden puzzle feeder | $17.23 / 12–50 | **$31.47** / 7–13 | R577 | ~R1 349 |
| Bamboo feeder stand | $27.37 / 12–50 | **$85.52** / 7–13 | R1 478 | ~R3 450 — **not sellable** |
| Ceramic double bowl, Small | $17.73 / 12–50 | **$32.62** / 7–13 | R642 | ~R1 499 |

So a 7–13 day promise is affordable only on **dense** products and impossible on bulky ones. A
single site-wide delivery promise cannot be both fast and true. The three realistic policies:

1. **Quote 12–50 days honestly, site-wide.** Keeps every price as it stands. Ugliest number,
   zero risk, and it is what the supplier actually says.
2. **Per-product carrier.** Dense items ship Ordinary and advertise 7–13 days; bulky items ship
   Eub and advertise 12–50. Honest, better conversion on half the catalogue, and it means two
   delivery strings rather than one — which `content.ts` already supports, since delivery is a
   per-product field.
3. **Fast site-wide.** Requires dropping every bulky product and roughly doubling the rest.

I would take 2. But the live pages still say 15–25 days, which is true of nothing, and that is
the part that should not wait.
