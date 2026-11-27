/* Sindh stamp duty calculator UI. Loaded on /stamp-duty-calculator/. */
document.addEventListener("DOMContentLoaded", () => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  TS.esc = TS.esc || esc;
  const OUT = document.getElementById("sd-out"), SD = TS.stampDuty.sindh, LAND = TS.sindhLand;
  const insSel = document.getElementById("sd-ins"), box = document.getElementById("sd-inputs");
  if (!OUT || !insSel || !box) return;
  const groups = [...new Set(SD.instruments.map(i => i.group))];
  insSel.innerHTML = groups.map(g => `<optgroup label="${g}">${SD.instruments.filter(i => i.group === g).map(i => `<option value="${i.id}">${TS.esc(i.name)} — Art. ${TS.esc(i.art)}</option>`).join("")}</optgroup>`).join("");

  /* ---- small builders ---- */
  const num = (id, label, hint, ph) => `<div class="field"><label for="${id}">${label}</label><input type="number" min="0" step="any" inputmode="decimal" id="${id}" placeholder="${ph || "Rs"}">${hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
  const text = (id, label, hint) => `<div class="field"><label for="${id}">${label}</label><input type="text" id="${id}" autocomplete="off">${hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
  const select = (id, label, opts, hint) => `<div class="field"><label for="${id}">${label}</label><select id="${id}">${opts.map(o => Array.isArray(o) ? `<option value="${esc(o[0])}">${esc(o[1])}</option>` : `<option>${esc(o)}</option>`).join("")}</select>${hint ? `<span class="hint">${hint}</span>` : ""}</div>`;
  const row = (a, b) => `<div class="grid grid-2" style="gap:0 16px">${a}${b}</div>`;
  const radio = (name, opts, sel) => `<div class="choice-group" style="margin-bottom:16px">${opts.map(([v, l]) => `<label class="choice"><input type="radio" name="${name}" value="${v}"${v === sel ? " checked" : ""}><span class="c-main">${l}</span></label>`).join("")}</div>`;
  const el = (id) => document.getElementById(id);
  const val = (id) => { const e = el(id); return e ? e.value : ""; };
  const fmt = (n) => "PKR " + Number(n).toLocaleString("en-PK");

  // Keep what the user typed when part of the form is redrawn.
  const snapshot = () => Object.fromEntries([...box.querySelectorAll("input[id], select[id]")].map(e => [e.id, e.value]));
  const restore = (s) => Object.entries(s).forEach(([id, v]) => { const e = el(id); if (e && e.type !== "radio") e.value = v; });

  /* ---- state ---- */
  const st = { vMode: "known", area: "urban", pType: "residential" };
  const district = () => val("sd-district") || "Karachi";
  const isKhi = () => district() === "Karachi";

  /* ---- property: valuation-table inputs ---- */
  const urbanFields = () => {
    let h = `<div class="field"><span class="label">Type of property</span></div>` + radio("sd-ptype", [["plot", "Open plot"], ["residential", "Residential built-up (house or flat)"], ["commercial", "Commercial built-up (shop or office)"], ["industrial", "Industrial"]], st.pType);
    if (st.pType === "industrial") return h + row(num("sd-lrate", "DC rate for land (per sq yd)"), num("sd-larea", "Land area (sq yd)", "", "sq yd"))
      + row(num("sd-srate", "DC rate for structure (per sq ft)"), num("sd-cov", "Total covered area (sq ft)", "Leave empty if nothing is built.", "sq ft"));
    h += row(num("sd-rate", "DC rate (per sq yd)"), num("sd-area", st.pType === "plot" ? "Land area (sq yd)" : "Covered area (sq yd)", "", "sq yd"));
    if (st.pType === "plot") return h;
    if (st.pType === "commercial" && isKhi()) h += select("sd-cat", "Land area category", [["I", "Category I"], ["II", "Category II"], ["III", "Category III"], ["IV", "Category IV"], ["other", "Any other category (e.g. A-I)"]], "As shown in the valuation table for the property's area.");
    h += row(num("sd-floors", "Number of floors", "Above the ground floor. 0 = ground floor only; 1 = ground + 1.", "0"), num("sd-bs", "Number of basements", "", "0"));
    if (st.pType === "commercial" && isKhi())
      h += `<div id="sd-barea-wrap" hidden>` + num("sd-barea", "Basement covered area (sq yd)", "Charged at Rs 13,500 per sq yd. With more than one basement, enter the total area of all basements.", "sq yd") + `</div>`;
    return h;
  };
  const agriFields = () => {
    const d = district(), khi = d === "Karachi";
    const cls = LAND.classDistricts.includes(d);
    const clsVal = cls ? (val("sd-class") || "Survey") : "Survey";
    let h = text("sd-taluka", "Taluka");
    if (LAND.dehDistricts.includes(d)) h += text("sd-deh", "Deh");
    h += select("sd-ltype", "Taluka land type", LAND.landTypes, "For example barrage or non-barrage, as listed for your taluka and deh.");
    if (cls) h += select("sd-class", "Agricultural land classification", ["Survey", "Unsurvey", "Municipal limit"], "Municipal limit applies only to certain dehs.");
    if (!khi && clsVal === "Survey") h += select("sd-irr", "Mode of irrigation", LAND.irrigation);
    if (!khi) h += select("sd-atype", "Agricultural land type", LAND.agriTypes);
    h += `<p class="small muted" style="margin:0 0 14px">The rate per acre comes from the valuation table for this combination of district, taluka, deh and land details.</p>`
      + num("sd-acrerate", "Valuation-table rate per acre")
      + row(num("sd-acres", "Area (acres)", "", "acres"), num("sd-ghuntas", "Plus ghuntas", "40 ghuntas = 1 acre.", "ghuntas"));
    return h;
  };
  const propFields = () => {
    if (st.vMode === "known") return num("sd-val", "Value as per the valuation table", "From the valuation table for your area, or the value on your last challan.");
    return radio("sd-area", [["urban", "Urban (non-agricultural)"], ["agri", "Agricultural land (rural)"]], st.area)
      + select("sd-district", "District", LAND.districts)
      + (st.area === "agri" ? agriFields() : urbanFields());
  };
  const drawProp = () => { const s = snapshot(); el("sd-prop").innerHTML = propFields(); restore(s); };

  /* ---- inputs for the chosen document ---- */
  const drawInputs = () => {
    const ins = SD.instruments.find(i => i.id === insSel.value);
    let h = "";
    if (ins.kind === "fixed") h = `<p class="small muted">This document carries a fixed duty, whatever its value.</p>` + (ins.regLabel ? num("sd-cons", ins.regLabel, "Used only for the registration duty, if the document is registered.") : "");
    else if (ins.kind === "rent") h = row(num("sd-rent", "Monthly rent"), num("sd-months", "Term of the lease (months)", "", "months")) + num("sd-adv", "Advance rent, if any", "Refundable security deposits are usually not rent.");
    else if (ins.kind === "property") h = `<div class="field"><span class="label">Property value</span>${ins.valueHint ? `<span class="hint">${TS.esc(ins.valueHint)}</span>` : ""}</div>`
      + radio("sd-vmode", [["known", "I know the valuation-table value"], ["dc", "Work it out from the valuation-table rate"]], st.vMode)
      + `<div id="sd-prop">${propFields()}</div>`
      + num("sd-dec", "Amount of consideration (value declared in the document)", "Stamp duty is charged on the higher of this and the valuation-table value." + (ins.reg && ins.reg.pct ? " Registration duty is worked out on this amount." : ""));
    else if (ins.kind === "shares") h = row(num("sd-shares", "Number of shares", "", "shares"), num("sd-each", "Value of each share"));
    else if (ins.kind === "receipts") h = `<div class="field"><span class="label">Number of receipts in each band</span><span class="hint">Enter how many receipts fall in each band of amount.</span></div>` + ins.bands.map(([l], i) => num("sd-rc" + i, l, "", "0")).join("");
    else if (ins.unitLabel) h = num("sd-val", ins.unitLabel, "", "");
    else h = num("sd-val", ins.valueLabel || "Value");
    box.innerHTML = h;
    calc();
  };

  /* ---- result ---- */
  const calc = () => {
    const ins = SD.instruments.find(i => i.id === insSel.value);
    const bw = el("sd-barea-wrap");
    if (bw) bw.hidden = !(["I", "II", "III", "IV"].includes(val("sd-cat") || "I") && Number(val("sd-bs")) > 0);
    let value = val("sd-val"), dc = null, landNote = "";
    if (ins.kind === "property" && st.vMode === "dc") {
      const catSel = val("sd-cat") || "I";
      dc = TS.dcValue({ type: st.area === "agri" ? "agri" : st.pType, rate: val("sd-rate"), area: val("sd-area"), floors: val("sd-floors"), basements: val("sd-bs"),
        karachiCat: isKhi() && ["I", "II", "III", "IV"].includes(catSel), bArea: val("sd-barea"),
        landRate: val("sd-lrate"), landArea: val("sd-larea"), struRate: val("sd-srate"), covered: val("sd-cov"),
        acreRate: val("sd-acrerate"), acres: val("sd-acres"), ghuntas: val("sd-ghuntas") });
      value = dc.value;
      if (st.area === "agri") landNote = [district(), val("sd-taluka"), val("sd-deh") && "Deh " + val("sd-deh"), val("sd-ltype"), val("sd-class"), val("sd-irr"), val("sd-atype")].filter(Boolean).join(" · ");
    }
    const r = TS.stampCalc(ins, { value, declared: val("sd-dec"), rent: val("sd-rent"), months: val("sd-months"), advance: val("sd-adv"),
      shares: val("sd-shares"), each: val("sd-each"), counts: (ins.bands || []).map((_, i) => val("sd-rc" + i)) });
    const regBase = ins.regLabel ? Math.max(0, Number(val("sd-cons")) || 0)
      : ins.kind === "property" ? (Number(val("sd-dec")) > 0 ? Number(val("sd-dec")) : r.base) : r.base;
    const reg = TS.regDuty(ins, regBase);
    let lines = "";
    if (landNote) lines += `<li><span>Land</span><span>${TS.esc(landNote)}</span></li>`;
    if (dc && dc.value) lines += `<li><span>Valuation: ${TS.esc(dc.working)}</span><span>${fmt(Math.round(dc.value))}</span></li>`;
    if (ins.kind === "property" && r.base) lines += `<li><span>Value charged (higher of valuation and declared)</span><span>${fmt(Math.round(r.base))}</span></li>`;
    if (ins.kind === "rent" && r.base) lines += `<li><span>Total rent for the term</span><span>${fmt(r.base)}</span></li>`;
    if (ins.kind === "shares" && r.base) lines += `<li><span>Total value of the shares</span><span>${fmt(r.base)}</span></li>`;
    lines += `<li class="total"><span>Stamp duty</span><span>${fmt(r.duty)}</span></li>`;
    const regWhat = !ins.reg ? "" : ins.reg.fixed != null ? "fixed" : ins.reg.slabs ? "for this band" : "1% of the amount of consideration";
    OUT.innerHTML = `
      <span class="label-mono" style="margin:0">First Schedule · Article ${TS.esc(r.art || ins.art)}</span>
      <p class="reason" style="margin-top:12px">${TS.esc(ins.note)}</p>
      ${r.short ? `<p class="small" style="color:#9a3412;margin:8px 0 0">The amount must be at least ${fmt(ins.min)}.</p>` : ""}
      <ul class="lines">${lines}</ul>
      ${reg != null ? `<ul class="lines" style="margin-top:6px"><li class="gov"><span>Registration duty, if the document is registered (${regWhat})</span><span>${fmt(reg)}</span></li></ul>` : ""}
      <p class="small muted" style="margin:12px 0 0">Paid by you directly to the Government of Sindh through e-stamping. It is never part of our fee.</p>
      <p class="reason" style="margin-top:14px">Approximate figure only. We confirm the exact duty before preparing your challan.</p><p class="small muted">Rates last updated: ${new Date(SD.ratesUpdated + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p><div class="qp-actions no-print"><p class="small" style="margin:0"><strong>Stamp duty challan, Sindh</strong>: ${OUT.dataset.fee} per challan</p><a class="btn btn--primary btn--block" href="${OUT.dataset.service}">Order on WhatsApp</a></div>`;
  };

  /* ---- events ---- */
  insSel.addEventListener("change", () => { st.vMode = "known"; drawInputs(); });
  box.addEventListener("change", (e) => {
    const t = e.target;
    if (t.name === "sd-vmode") { st.vMode = t.value; drawInputs(); return; }
    if (t.name === "sd-area") st.area = t.value;
    if (t.name === "sd-ptype") st.pType = t.value;
    if (["sd-area", "sd-ptype"].includes(t.name) || ["sd-district", "sd-class"].includes(t.id)) drawProp();
    calc();
  });
  box.addEventListener("input", calc);
  drawInputs();
});
