/* HydroBlox website -> HydroBlox CRM.
   1. Remembers where a visitor first came from (tracking tags, ad click ids, landing page, referring site) for 90 days.
   2. When the contact form or the engineering-guide form is sent, also sends the lead to the CRM, with that
      "where from" information. The Netlify form still submits as before, so the email copy keeps coming.
   3. Loads Google Analytics only once HB_GA_ID below is filled in.
   The form token can only create leads in the CRM, and only from this website. It is meant to be public. */
(function () {
  var CRM = "https://rsldhtlvouvoxlinjwxf.supabase.co/functions/v1/api/v2/intake/form";
  var TOKEN = "hcit_l4aSXOxYfFTxCTRoNmG46mrWOG5lITXM";
  var HB_GA_ID = ""; // Google Analytics measurement id, like "G-XXXXXXXXXX"
  var KEY = "hb_first_touch", DAYS = 90, loadedAt = Date.now();
  var TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

  function store() { try { return window.localStorage; } catch (e) { return null; } }
  function firstTouch() {
    var s = store(), saved = null;
    try { saved = s && JSON.parse(s.getItem(KEY) || "null"); } catch (e) { saved = null; }
    if (saved && saved.at && Date.now() - saved.at > DAYS * 864e5) saved = null;
    var q = new URLSearchParams(location.search), now = {}, tagged = false;
    TAGS.forEach(function (t) { var v = q.get(t); if (v) { now[t] = v.slice(0, 500); tagged = true; } });
    var ref = document.referrer && document.referrer.indexOf(location.origin) !== 0 ? document.referrer : "";
    // a new tagged visit replaces an untagged one; otherwise the first visit wins
    if (!saved || (tagged && !saved.tagged)) {
      now.landing_page_url = (location.origin + location.pathname + location.search).slice(0, 500);
      if (ref) now.referrer_url = ref.slice(0, 500);
      saved = { at: Date.now(), tagged: tagged, f: now };
      try { s && s.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
    }
    return saved.f || {};
  }
  var touch = firstTouch();

  function val(form, name) { var el = form.elements[name]; return el && el.value ? String(el.value).trim() : ""; }

  // contact form "project type" -> the CRM's project type and buyer type
  var CONTACT = {
    "Residential — yard or foundation drainage": ["residential_yard", "homeowner"],
    "Retaining Walls & Pavers": ["foundation_or_retaining_wall", ""],
    "Commercial / Industrial": ["commercial_site", ""],
    "Municipal Stormwater": ["stormwater", "municipal"],
    "Golf Course": ["golf_course", "golf_superintendent"],
    "Sports Field / Complex": ["sports_field", "sports_field_manager"],
    "Contractor / Distributor Inquiry": ["", "contractor_installer"],
    "Technical / Engineering Question": ["", "engineer_spec"],
    "Other": ["other", ""]
  };
  // engineering-guide form "role" -> the CRM's buyer type
  var ROLE = {
    "Civil / site engineer": "engineer_spec", "Landscape architect": "engineer_spec", "Contractor": "contractor_installer",
    "Municipality / public works": "municipal", "Distributor": "landscape_supply", "Other": "other"
  };

  function lead(form) {
    var d = { _ts: loadedAt, _gotcha: val(form, "bot-field") };
    var name = form.getAttribute("name");
    if (name === "contact") {
      d.first_name = val(form, "first_name"); d.last_name = val(form, "last_name");
      d.email = val(form, "email"); d.phone = val(form, "phone");
      var pt = val(form, "project_type"), m = CONTACT[pt] || ["", ""];
      if (m[0]) d.project_type = m[0];
      if (m[1]) d.buyer_type = m[1];
      if (pt === "Technical / Engineering Question") d.inquiry_reason = "learn_how_it_works";
      d.message = (pt ? "Project type: " + pt + "\n\n" : "") + val(form, "message");
    } else if (name === "engineering-guide") {
      d.name = val(form, "name"); d.email = val(form, "email"); d.company = val(form, "company");
      var st = val(form, "state"), role = val(form, "role");
      if (/^[A-Za-z]{2}$/.test(st)) d.state = st.toUpperCase();
      if (ROLE[role]) d.buyer_type = ROLE[role];
      if (d.buyer_type === "other" && role) d.buyer_type_other = role;
      d.inquiry_reason = "learn_how_it_works";
      d.message = "Downloaded the engineering guide." + (role ? "\nRole: " + role : "") + (st && !d.state ? "\nState: " + st : "");
    } else return null;
    for (var k in touch) if (touch.hasOwnProperty(k)) d[k] = touch[k];
    return d;
  }

  document.addEventListener("submit", function (e) {
    var form = e.target, d = form && form.tagName === "FORM" ? lead(form) : null;
    if (!d || TOKEN.indexOf("hcit_") !== 0) return;
    try {
      fetch(CRM, {
        method: "POST", keepalive: true, mode: "cors",
        headers: { "Content-Type": "application/json", "X-Intake-Token": TOKEN },
        body: JSON.stringify(d)
      }).catch(function () {});
    } catch (err) {}
    if (window.gtag) window.gtag("event", "generate_lead", { form_name: form.getAttribute("name") });
  }, true);

  if (/^G-[A-Z0-9]{4,}$/.test(HB_GA_ID)) {
    var g = document.createElement("script");
    g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + HB_GA_ID;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", HB_GA_ID);
  }
})();
