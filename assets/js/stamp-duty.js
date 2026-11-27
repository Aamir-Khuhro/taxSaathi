/* Sindh stamp duty calculator: rate data and calculation.
 * Loaded on /stamp-duty-calculator/ when SHOW_STAMP_CALCULATOR is true in site.config.js. */
window.TS = window.TS || {};
/* ---------- Sindh stamp duty (free calculator) ----------
 * Rates follow the First Schedule to the Stamp Act 1899 as applied in Sindh,
 * as charged on Sindh e-stamping in 2026. Rates are data, not code.
 * kind:
 *   "fixed"    amount
 *   "pct"      rate x value (optional min)
 *   "property" rate x higher of valuation-table value and declared value
 *   "per"      amount x units (sq yd, sets, policies, tickets) or per `per` rupees or part
 *   "slab"     [[upTo, amount | "x%", sub-article], ...]
 *   "rent"     rate x total rent for the whole term (+ advance rent)
 *   "shares"   rate x number of shares x value of each share
 *   "receipts" number of receipts in each band x the band's duty
 *   "user"     amount entered by the user (minimum `min`)
 * reg: registration duty at the sub-registrar, only if the document is registered:
 *   { pct } on the amount of consideration | { fixed } | { slabs } (same bands as `slabs`).
 *   regLabel: for a fixed-duty document, the amount the percentage is worked out on.
 * Duty is rounded up to the next rupee.
 */
TS.stampDuty = {
  sindh: {
    source: "First Schedule to the Stamp Act 1899, as applied in Sindh",
    ratesUpdated: "2026-11-27", // shown as "Rates last updated"
    karachiBasementRate: 13500, // per sq yd of basement, commercial built-up, Karachi land categories I–IV
    instruments: [
      // Property (valued from the valuation table)
      { id: "conveyance", group: "Property", name: "Sale deed / conveyance", art: "16(A)(ii)", kind: "property", rate: 0.02, reg: { pct: 0.01 }, note: "2% of the valuation-table value or the declared value, whichever is higher." },
      { id: "reit", group: "Property", name: "Conveyance to or from a REIT", art: "16(A)(i)", kind: "property", rate: 0.02, reg: { pct: 0.01 }, note: "2% of the valuation-table value or the declared value, whichever is higher." },
      { id: "lease-assign", group: "Property", name: "Transfer of lease by assignment", art: "16(B)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "gift-family", group: "Property", name: "Gift between spouse, parents, children, grandparents, grandchildren, brother or sister", art: "20(i)", kind: "property", rate: 0.004, note: "One-fifth of the conveyance duty (0.4%)." },
      { id: "gift-other", group: "Property", name: "Gift to anyone else", art: "20(ii)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "exchange", group: "Property", name: "Exchange of property", art: "18", kind: "property", rate: 0.02, valueHint: "Use the property of greater value.", note: "Same duty as conveyance, on the property of greater value." },
      { id: "cert-sale", group: "Property", name: "Certificate of sale (public auction)", art: "11", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "partition", group: "Property", name: "Partition", art: "25", kind: "property", rate: 0.01, reg: { fixed: 500 }, valueHint: "Value of the separated share(s) only.", note: "1% of the value of the separated share(s)." },
      { id: "release", group: "Property", name: "Release of a claim on property", art: "29", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "settlement", group: "Property", name: "Settlement, including a deed of dower (any other case)", art: "30(A)(ii)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "trust-property", group: "Property", name: "Trust of immovable property", art: "32(i)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "poa-sale-paid", group: "Property", name: "Power of attorney to sell property, given for consideration", art: "27(b)", kind: "property", rate: 0.02, reg: { fixed: 500 }, note: "Same duty as conveyance: 2%." },
      // Lease and rent
      { id: "lease-rent", group: "Lease and rent", name: "Rent agreement / rent-based lease or licence", art: "21(iii)", kind: "rent", rate: 0.015, reg: { pct: 0.01 }, note: "1.5% of the total rent for the entire period of the lease." },
      { id: "lease-property", group: "Lease and rent", name: "Lease of plot, flat, shop, office, town house or bungalow", art: "21(i)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      { id: "lease-surrender", group: "Lease and rent", name: "Surrender of lease, sub-lease or pre-lease (urban)", art: "21(ii)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2% (not for surrender to KDA, DHA or another government agency)." },
      { id: "lease-reit", group: "Lease and rent", name: "Lease or sub-lease to or from a REIT", art: "21(iv)", kind: "property", rate: 0.02, note: "Same duty as conveyance: 2%." },
      // Allotment orders
      { id: "allot-res-small", group: "Allotment orders", name: "Allotment / transfer of allotment: residential plot up to 399 sq yd", art: "4(A)(i)(a)", kind: "per", amount: 10, per: 1, unitLabel: "Area (sq yd)", note: "Rs 10 per sq yd." },
      { id: "allot-res-large", group: "Allotment orders", name: "Allotment / transfer of allotment: residential plot 400 sq yd or more", art: "4(A)(i)(b)", kind: "per", amount: 30, per: 1, unitLabel: "Area (sq yd)", note: "Rs 30 per sq yd." },
      { id: "allot-com", group: "Allotment orders", name: "Allotment / transfer of allotment: commercial plot", art: "4(A)(ii)", kind: "per", amount: 40, per: 1, unitLabel: "Area (sq yd)", note: "Rs 40 per sq yd." },
      { id: "allot-ind", group: "Allotment orders", name: "Allotment / transfer of allotment: industrial plot", art: "4(A)(iii)", kind: "per", amount: 20, per: 1, unitLabel: "Area (sq yd)", note: "Rs 20 per sq yd." },
      { id: "allot-house", group: "Allotment orders", name: "Allotment / transfer of allotment: residential house", art: "4(B)(i)", kind: "per", amount: 10, per: 1, unitLabel: "Area (sq yd)", note: "Rs 10 per sq yd." },
      { id: "allot-flat", group: "Allotment orders", name: "Allotment / transfer of allotment: residential flat", art: "4(B)(ii)", kind: "per", amount: 5, per: 1, unitLabel: "Area (sq yd)", note: "Rs 5 per sq yd." },
      { id: "allot-office", group: "Allotment orders", name: "Allotment / transfer of allotment: commercial office or shop", art: "4(B)(iii)", kind: "per", amount: 15, per: 1, unitLabel: "Area (sq yd)", note: "Rs 15 per sq yd." },
      { id: "allot-factory", group: "Allotment orders", name: "Allotment / transfer of allotment: industrial unit or factory", art: "4(B)(iv)", kind: "per", amount: 15, per: 1, unitLabel: "Area (sq yd)", note: "Rs 15 per sq yd." },
      { id: "sanad", group: "Allotment orders", name: "Government allotment order or sanad (issue or renewal)", art: "4(A)", kind: "fixed", amount: 5000, note: "Fixed Rs 5,000." },
      // Loans and security
      { id: "mortgage-poss", group: "Loans and security", name: "Mortgage deed, possession given", art: "23(a)", kind: "pct", rate: 0.03, reg: { pct: 0.01 }, valueLabel: "Amount secured", note: "3% of the amount secured." },
      { id: "mortgage", group: "Loans and security", name: "Mortgage deed, possession not given", art: "23(b)", kind: "pct", rate: 0.02, reg: { pct: 0.01 }, valueLabel: "Amount secured", note: "2% of the amount secured." },
      { id: "mortgage-collateral", group: "Loans and security", name: "Collateral, additional or substituted security", art: "23(c)", kind: "pct", rate: 0.03, reg: { pct: 0.01 }, valueLabel: "Amount secured", note: "3% of the amount secured, as charged on e-stamping." },
      { id: "hypothecation", group: "Loans and security", name: "Hypothecation of movable property (not interest-based)", art: "23(d)", kind: "pct", rate: 0.002, reg: { pct: 0.01 }, valueLabel: "Amount of loan or finance", note: "0.2% of the loan or finance amount." },
      { id: "bank-loan", group: "Loans and security", name: "Mortgage or other financing instrument for an interest-based loan", art: "23(A)", kind: "pct", rate: 0.01, reg: { pct: 0.01 }, valueLabel: "Entire amount of loan advanced", note: "1% of the entire loan advanced." },
      { id: "financing", group: "Loans and security", name: "Financing document (not interest-based)", art: "19", kind: "slab", valueLabel: "Finance amount",
        slabs: [[500000, "0.3%", "19(i)"], [1000000, 1500, "19(i)(a)"], [10000000, 3800, "19(ii)"], [50000000, 15000, "19(iii)"], [100000000, 38000, "19(iv)"], [300000000, 53000, "19(v)"], [500000000, 75000, "19(vi)"], [Infinity, 150000, "19(vii)"]],
        reg: { slabs: [2000, 3000, 5000, 7000, 10000, 10000, 10000, 10000] }, note: "0.3% up to Rs 0.5 million, then a fixed amount for each band, up to Rs 150,000." },
      { id: "bank-guarantee", group: "Loans and security", name: "Bank guarantee", art: "6", kind: "per", amount: 100, per: 100000, valueLabel: "Amount of the guarantee", note: "Rs 100 for every Rs 100,000 or part." },
      { id: "bond-indemnity", group: "Loans and security", name: "Indemnity bond, security bond or surety bond", art: "10(A)", kind: "fixed", amount: 500, note: "Fixed Rs 500." },
      { id: "bond-custom", group: "Loans and security", name: "Custom bond", art: "10(B)", kind: "fixed", amount: 500, note: "Fixed Rs 500." },
      { id: "debenture", group: "Loans and security", name: "Debenture, TFC, participation term certificate or commercial paper", art: "10(C)", kind: "pct", rate: 0.0002, min: 500, valueLabel: "Amount", note: "0.02% of the amount, minimum Rs 500, as charged on e-stamping." },
      { id: "bond-bottomry", group: "Loans and security", name: "Bottomry bond", art: "10(D)", kind: "pct", rate: 0.045, valueLabel: "Amount of the bond", note: "4.5% of the amount of the bond." },
      { id: "bond-respondentia", group: "Loans and security", name: "Respondentia bond", art: "10(E)", kind: "pct", rate: 0.045, valueLabel: "Amount of the bond", note: "4.5% of the amount of the bond." },
      { id: "bond-other", group: "Loans and security", name: "Any other bond not otherwise provided for", art: "10(F)", kind: "pct", rate: 0.045, valueLabel: "Amount of the bond", note: "4.5% of the amount of the bond." },
      { id: "lc", group: "Loans and security", name: "Letter of credit", art: "22", kind: "slab", valueLabel: "Amount of the letter of credit", slabs: [[2000000, 1000, "22(a)"], [5000000, 1500, "22(b)"], [10000000, 2000, "22(c)"], [Infinity, 3000, "22(d)"]], note: "Rs 1,000 up to Rs 2 million; 1,500 up to 5 million; 2,000 up to 10 million; 3,000 above." },
      { id: "pn-demand", group: "Loans and security", name: "Promissory note payable on demand", art: "28(a)", kind: "slab", valueLabel: "Amount of the note", slabs: [[250000, 1000, "28(a)(i)"], [Infinity, 2000, "28(a)(ii)"]], note: "Rs 1,000 up to Rs 250,000; Rs 2,000 above." },
      { id: "pn-other", group: "Loans and security", name: "Promissory note payable otherwise than on demand", art: "28(b)", kind: "pct", rate: 0.002, min: 500, valueLabel: "Amount payable", note: "0.2% of the amount, minimum Rs 500." },
      { id: "receipt", group: "Loans and security", name: "Acknowledgement or receipt of money for immovable property", art: "1", kind: "receipts",
        bands: [["Up to Rs 50,000", 10], ["Rs 50,001 to 200,000", 20], ["Rs 200,001 to 500,000", 50], ["Rs 500,001 to 1 million", 100], ["Rs 1 million to 2.5 million", 500], ["Rs 2.5 million to 5 million", 1000], ["Above Rs 5 million", 2000]],
        note: "Rs 10 to Rs 2,000 for each receipt, depending on its amount." },
      // Company and business
      { id: "partnership", group: "Company and business", name: "Partnership deed or dissolution of partnership", art: "24(A)", kind: "fixed", amount: 5000, note: "Fixed Rs 5,000." },
      { id: "share-transfer", group: "Company and business", name: "Transfer of shares", art: "31(a)", kind: "pct", rate: 0.015, valueLabel: "Face value of the shares", note: "1.5% of the face value." },
      { id: "debenture-transfer", group: "Company and business", name: "Transfer of debentures", art: "31(b)", kind: "pct", rate: 0.03, valueLabel: "Face amount of the debentures", note: "3% of the face amount." },
      { id: "share-cert", group: "Company and business", name: "Share certificate or other document (shares)", art: "12", kind: "shares", rate: 0.005, note: "0.5% of the total value (number of shares × value of each share)." },
      { id: "contract", group: "Company and business", name: "Works or services contract (including a work order)", art: "15(a)", kind: "pct", rate: 0.0035, reg: { pct: 0.01 }, valueLabel: "Amount of the contract", note: "0.35% of the amount of the contract." },
      { id: "purchase-order", group: "Company and business", name: "Purchase order for supply of stores or materials", art: "15(b)", kind: "pct", rate: 0.0025, valueLabel: "Amount of the purchase order", note: "0.25% of the amount of the purchase order." },
      { id: "bill-entry", group: "Company and business", name: "Bill of entry / goods declaration", art: "7", kind: "fixed", amount: 2000, note: "Fixed Rs 2,000." },
      { id: "bill-exchange", group: "Company and business", name: "Bill of exchange or foreign bill (not payable on demand)", art: "8", kind: "pct", rate: 0.003, valueLabel: "Amount of the bill", note: "0.3% of the amount of the bill." },
      { id: "bill-lading", group: "Company and business", name: "Bill of lading", art: "9", kind: "per", amount: 1000, per: 1, unitLabel: "Number of sets", note: "Rs 1,000 for each set." },
      { id: "charter", group: "Company and business", name: "Charter party", art: "13", kind: "pct", rate: 0.001, valueLabel: "Value of the charter party", note: "0.1% of the value of the charter party." },
      { id: "trust-worship", group: "Company and business", name: "Trust for a mosque, madrassah, imambargah, temple, church or other place of worship", art: "32(ii)", kind: "fixed", amount: 500, note: "Fixed Rs 500." },
      { id: "trust-other", group: "Company and business", name: "Trust (any other)", art: "32(iii)", kind: "pct", rate: 0.02, valueLabel: "Trust fund", note: "2% of the trust fund." },
      { id: "settlement-dower", group: "Company and business", name: "Settlement, including a deed of dower (religious or charitable)", art: "30(A)(i)", kind: "pct", rate: 0.045, valueLabel: "Amount or value settled", note: "4.5% of the amount or value settled." },
      // Agreements and personal documents
      { id: "agr-vehicle", group: "Agreements and personal", name: "Agreement for sale or transfer of a registered motor vehicle", art: "3(a)(i)", kind: "fixed", amount: 1000, reg: { pct: 0.01 }, regLabel: "Amount of consideration", note: "Fixed Rs 1,000." },
      { id: "agr-sale", group: "Agreements and personal", name: "Agreement to sell immovable property", art: "3(a)(ii)", kind: "fixed", amount: 1000, reg: { fixed: 200 }, note: "Fixed Rs 1,000." },
      { id: "agr-reconvey", group: "Agreements and personal", name: "Agreement for re-conveyance of mortgaged property", art: "3(a)(iii)", kind: "fixed", amount: 1000, reg: { pct: 0.01 }, regLabel: "Amount of consideration", note: "Fixed Rs 1,000." },
      { id: "agr-builder", group: "Agreements and personal", name: "Builder / developer booking agreement (SBCA-approved project)", art: "3(b)", kind: "fixed", amount: 5000, reg: { pct: 0.01 }, regLabel: "Amount of consideration", note: "Fixed Rs 5,000." },
      { id: "agr-other", group: "Agreements and personal", name: "Any other agreement", art: "3(c)", kind: "fixed", amount: 1000, reg: { fixed: 500 }, note: "Fixed Rs 1,000." },
      { id: "affidavit", group: "Agreements and personal", name: "Affidavit", art: "2", kind: "fixed", amount: 200, note: "Fixed Rs 200 (affidavits for court use are exempt)." },
      { id: "poa-sale-free", group: "Agreements and personal", name: "Power of attorney to sell property, not for consideration", art: "27(a)", kind: "fixed", amount: 7000, reg: { fixed: 500 }, note: "Fixed Rs 7,000." },
      { id: "poa-other", group: "Agreements and personal", name: "Power of attorney (any other)", art: "27(c)", kind: "fixed", amount: 1000, reg: { fixed: 500 }, note: "Fixed Rs 1,000." },
      { id: "counterpart", group: "Agreements and personal", name: "Counterpart or duplicate of a stamped document", art: "17", kind: "fixed", amount: 1000, reg: { fixed: 500 }, note: "Fixed Rs 1,000." },
      { id: "will", group: "Agreements and personal", name: "Will", art: "—", kind: "fixed", amount: 1000, reg: { fixed: 500 }, note: "Rs 1,000 as charged on Sindh e-stamping." },
      { id: "air-dom", group: "Agreements and personal", name: "Air ticket, domestic flight", art: "3(A)(i)", kind: "per", amount: 50, per: 1, unitLabel: "Number of tickets", note: "Rs 50 per ticket." },
      { id: "air-int", group: "Agreements and personal", name: "Air ticket, international flight", art: "3(A)(ii)", kind: "per", amount: 400, per: 1, unitLabel: "Number of tickets", note: "Rs 400 per ticket." },
      { id: "penalty", group: "Agreements and personal", name: "Penalty imposed by the Chief Revenue Authority", art: "73(ii)", kind: "user", min: 1000, valueLabel: "Amount of the penalty", note: "The amount of the penalty imposed (at least Rs 1,000)." },
      // Insurance
      { id: "ins-voyage", group: "Insurance", name: "Sea insurance, for each voyage", art: "26(A)(1)", kind: "pct", rate: 0.0002, min: 500, valueLabel: "Sum insured", note: "0.02% of the sum insured, minimum Rs 500." },
      { id: "ins-time", group: "Insurance", name: "Sea insurance, for time", art: "26(A)(2)", kind: "pct", rate: 0.0009, min: 500, valueLabel: "Sum insured", note: "0.09% of the sum insured, minimum Rs 500." },
      { id: "ins-fire", group: "Insurance", name: "Fire insurance", art: "26(B)", kind: "per", amount: 500, per: 1, unitLabel: "Number of policies", note: "Rs 500 per policy." },
      { id: "ins-life", group: "Insurance", name: "Life or health insurance", art: "26(C)", kind: "pct", rate: 0.0015, valueLabel: "Sum insured", note: "0.15% of the sum insured." },
      { id: "ins-other", group: "Insurance", name: "Insurance not otherwise provided for", art: "26(D)", kind: "fixed", amount: 500, note: "Fixed Rs 500." }
    ]
  }
};

/* Districts of Sindh and the rules for the agricultural-land fields. */
TS.sindhLand = {
  districts: ["Karachi", "Badin", "Dadu", "Ghotki", "Hyderabad", "Jacobabad", "Jamshoro", "Kashmore", "Khairpur", "Larkana", "Matiari", "Mirpurkhas", "Naushero Feroz", "Qambar Shahdadkot", "Sanghar", "Shaheed Benazirabad", "Shikarpur", "Sujawal", "Sukkur", "Tando Allahyar", "Tando Muhammad Khan", "Tharparkar", "Thatta", "Umerkot"],
  // Deh is asked only in these districts (shown but not used for Kashmore and Shikarpur).
  dehDistricts: ["Karachi", "Hyderabad", "Badin", "Ghotki", "Jamshoro", "Kashmore", "Larkana", "Matiari", "Mirpurkhas", "Naushero Feroz", "Qambar Shahdadkot", "Sanghar", "Shaheed Benazirabad", "Shikarpur", "Sujawal", "Sukkur", "Tando Muhammad Khan", "Tharparkar", "Thatta", "Umerkot", "Khairpur"],
  // "Agriculture land classification" (survey / unsurvey / municipal) is asked only here;
  // everywhere else the land is treated as surveyed. "Municipal limit" applies to certain dehs only.
  classDistricts: ["Mirpurkhas", "Sanghar", "Sukkur", "Tharparkar", "Umerkot"],
  landTypes: ["Barrage", "Non-barrage", "All"],
  irrigation: ["Flow", "Lift", "Combined"],
  agriTypes: ["Normal", "Banjar Jadeed", "Banjar Qadeem"]
};

/* Property value from the valuation table (DC rates).
 *  plot:        DC rate (per sq yd) x land area
 *  residential: DC x covered area + DC x covered area x floors x 0.25 + DC x covered area x basements x 0.25
 *               (floors are counted above the ground floor; every district alike)
 *  commercial:  DC x covered area + DC x covered area x floors, plus basements:
 *               Karachi land categories I–IV: Rs 13,500 x basement covered area (sq yd)
 *               anywhere else: DC x covered area x number of basements
 *  industrial:  land DC rate x land area (sq yd) + structure DC rate x total covered area (sq ft)
 *  agri:        rate per acre x area (acres + ghuntas / 40)
 */
TS.dcValue = function (p) {
  const n = (k) => Math.max(0, Number(p[k]) || 0);
  const f = (x) => Number(Math.round(x)).toLocaleString("en-PK");
  const rate = n("rate"), area = n("area"), fl = Math.floor(n("floors")), bs = Math.floor(n("basements"));
  const s = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;
  switch (p.type) {
    case "plot": return { value: rate * area, working: `${f(rate)} × ${f(area)} sq yd` };
    case "residential": {
      const stru = rate * area + rate * area * fl * 0.25, bsmt = rate * area * bs * 0.25;
      return { value: stru + bsmt, working: `Ground + ${s(fl, "floor")} + ${s(bs, "basement")}: (${f(rate)} × ${f(area)}) + (${f(rate)} × ${f(area)} × ${fl} × 0.25) + (${f(rate)} × ${f(area)} × ${bs} × 0.25)` };
    }
    case "commercial": {
      const stru = rate * area + rate * area * fl;
      const khi = p.karachiCat && bs > 0;
      const bsmt = bs ? (khi ? TS.stampDuty.sindh.karachiBasementRate * n("bArea") : rate * area * bs) : 0;
      return { value: stru + bsmt, working: `Ground + ${s(fl, "floor")} + ${s(bs, "basement")}: (${f(rate)} × ${f(area)}) + (${f(rate)} × ${f(area)} × ${fl})` + (bs ? (khi ? ` + (13,500 × ${f(n("bArea"))} sq yd basement)` : ` + (${f(rate)} × ${f(area)} × ${bs})`) : "") };
    }
    case "industrial": {
      const v = n("landRate") * n("landArea") + n("struRate") * n("covered");
      return { value: v, working: `(${f(n("landRate"))} × ${f(n("landArea"))} sq yd) + (${f(n("struRate"))} × ${f(n("covered"))} sq ft)` };
    }
    case "agri": {
      const acres = n("acres") + n("ghuntas") / 40;
      return { value: n("acreRate") * acres, working: `${f(n("acreRate"))} per acre × ${Number(acres.toFixed(3))} acre${acres === 1 ? "" : "s"}` };
    }
  }
  return { value: 0, working: "" };
};

// Returns { duty, base, art } where base is the amount the rate was applied to.
TS.stampCalc = function (ins, v) {
  const val = Math.max(0, Number(v.value) || 0);
  const up = (x) => Math.max(0, Math.ceil(x - 1e-9));
  switch (ins.kind) {
    case "fixed": return { duty: ins.amount, base: null };
    case "pct": return { duty: val ? Math.max(ins.min || 0, up(val * ins.rate)) : 0, base: val };
    case "property": { const base = Math.max(val, Math.max(0, Number(v.declared) || 0)); return { duty: up(base * ins.rate), base }; }
    case "per": return { duty: val ? up(Math.ceil(val / ins.per - 1e-9) * ins.amount) : 0, base: val };
    case "slab": {
      if (!val) return { duty: 0, base: 0 };
      const s = ins.slabs.find(([upTo]) => val <= upTo);
      return { duty: typeof s[1] === "string" ? up(val * parseFloat(s[1]) / 100) : s[1], base: val, art: s[2] };
    }
    case "rent": {
      const base = (Number(v.rent) || 0) * (Number(v.months) || 0) + (Number(v.advance) || 0);
      return { duty: up(base * ins.rate), base };
    }
    case "shares": {
      const base = Math.max(0, Number(v.shares) || 0) * Math.max(0, Number(v.each) || 0);
      return { duty: up(base * ins.rate), base };
    }
    case "receipts": return { duty: ins.bands.reduce((t, [, amt], i) => t + Math.max(0, Math.floor(Number((v.counts || [])[i]) || 0)) * amt, 0), base: null };
    case "user": return { duty: up(val), base: val, short: val > 0 && val < ins.min };
  }
  return { duty: 0, base: null };
};
// Registration duty. `base` is the amount of consideration (or the finance amount for slabs).
TS.regDuty = function (ins, base) {
  if (!ins.reg) return null;
  if (ins.reg.fixed != null) return ins.reg.fixed;
  if (!base) return 0;
  if (ins.reg.slabs) return ins.reg.slabs[ins.slabs.findIndex(([upTo]) => base <= upTo)];
  return Math.ceil(base * ins.reg.pct - 1e-9);
};
