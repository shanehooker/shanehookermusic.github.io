"use strict";

(function () {
  const money = (cents) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
  const today = () => new Date().toISOString().slice(0, 10);
  const formatDate = (value) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(value + "T00:00:00Z"));
  const node = (tag, className, text) => { const item = document.createElement(tag); if (className) item.className = className; if (text !== undefined) item.textContent = text; return item; };
  const button = (text, className, type) => { const item = node("button", className || "button button-primary", text); item.type = type || "button"; return item; };
  const field = (labelText, id, type, attributes) => { const wrap = node("div", "field"); const label = node("label", null, labelText); label.htmlFor = id; const input = document.createElement("input"); input.id = id; input.name = id; input.type = type; Object.keys(attributes || {}).forEach(function (key) { input.setAttribute(key, attributes[key]); }); wrap.append(label, input); return { wrap: wrap, input: input }; };
  const centsFrom = (value) => { const clean = String(value).trim(); if (!/^\d{1,6}(?:\.\d{1,2})?$/.test(clean)) return NaN; return Math.round(Number(clean) * 100); };

  const journeyItem = (event) => {
    const item = node("li", "timeline-item");
    item.append(node("time", null, formatDate(event.eventDate)), node("h3", null, event.city + ", " + event.state), node("p", "timeline-meta", event.nickname + " · " + event.eventType), node("p", null, event.message));
    return item;
  };

  function addDemoJourneyEvent(timeline, event) {
    const item = journeyItem(event);
    item.classList.add("timeline-item-new");
    timeline.append(item);
    if (typeof item.scrollIntoView === "function") item.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function buildPage(sourceCoo) {
    const coo = Object.assign({}, sourceCoo, { journey: sourceCoo.journey.slice() });
    document.title = coo.name + " | The Kindness Coos";
    const page = document.getElementById("coo-page");
    page.replaceChildren();

    const crumb = node("a", "back-link", "<- Back to the herd");
    crumb.href = "./herd.html";
    page.append(crumb, node("p", "demo-banner", "Demo mode: this page simulates the experience locally. Nothing is submitted, saved, or paid."));

    const hero = node("section", "coo-hero");
    const imageWrap = node("div", "coo-hero-art");
    const image = document.createElement("img");
    image.src = coo.image;
    if (coo.imageSmall) {
      image.srcset = coo.imageSmall + " 480w, " + coo.image + " 800w";
      image.sizes = "min(90vw, 360px)";
    }
    image.decoding = "async";
    image.alt = coo.name + " physical coo photo";
    imageWrap.append(image);
    const copy = node("div", "coo-hero-copy");
    const lifecycle = "Released " + formatDate(coo.releaseDate) + " in " + coo.releaseCity + (coo.deactivationDate ? " · Deactivated " + formatDate(coo.deactivationDate) : "");
    copy.append(node("span", "eyebrow", "Public coo page · " + coo.id), node("h1", null, "You've been Coo'd!"), node("h2", "coo-name", coo.name), node("p", "hero-lede", coo.description), node("p", "coo-meta", lifecycle), node("span", "status-pill", coo.status));
    hero.append(imageWrap, copy);
    page.append(hero);

    const balancePanel = node("section", "balance-panel");
    const balanceCopy = node("div", "balance-copy");
    balanceCopy.append(node("span", "eyebrow", "The gift riding along"), node("strong", "big-balance", money(coo.availableCents)), node("span", "balance-caption", "available to allocate in this demo"));
    const balanceStats = node("div", "balance-stats");
    [["Original gift", money(coo.originalCents)], ["Already redeemed", money(coo.redeemedCents)], ["To SHARE", money(coo.donatedCents)], ["Pending", money(coo.pendingCents)]].forEach(function (item) { const stat = node("div", "mini-stat"); stat.append(node("span", null, item[0]), node("strong", null, item[1])); balanceStats.append(stat); });
    balancePanel.append(balanceCopy, balanceStats);
    page.append(balancePanel);

    const poem = node("section", "poem-card");
    poem.append(node("span", "eyebrow", "A note for you"), node("p", "poem", "Someone thought you deserved some Christmas cheer,\nAnd Highland coos are cooler than flying reindeer.\nKeep this gift or pass it through,\nThe world needs more kind souls like you.\nTake a little, give a little, send me on my way,\nAnd help this wee coo brighten someone's day."));
    page.append(poem);

    const actions = node("section", "action-section");
    const actionHeading = node("div", "section-heading");
    actionHeading.append(node("span", "eyebrow", "Choose your next kind step"), node("h2", null, "There is no wrong way to carry it forward."));
    const actionNav = node("div", "action-nav");
    [["Keep some for yourself", "#allocate"], ["Donate to SHARE", "#allocate"], ["Sponsor gift value", "#sponsor"], ["Pass the coo along", "#pass-along"], ["Record a visit", "#visit"], ["View journey", "#journey"]].forEach(function (item) { const link = node("a", "action-chip", item[0]); link.href = item[1]; actionNav.append(link); });
    actions.append(actionHeading, actionNav);
    page.append(actions);

    const journeySection = node("section", "journey-section");
    journeySection.id = "journey";
    const journeyHeading = node("div", "section-heading");
    journeyHeading.append(node("span", "eyebrow", "The trail so far"), node("h2", null, coo.name + "'s journey"));
    const timeline = node("ol", "timeline");
    coo.journey.forEach(function (event) { timeline.append(journeyItem(event)); });
    journeySection.append(journeyHeading, timeline);

    const allocate = node("section", "interaction-card");
    allocate.id = "allocate";
    allocate.append(node("span", "eyebrow", "Demo allocation"), node("h2", null, "Make a little room for every kind choice."), node("p", null, "This interactive preview calculates a split locally. It does not reserve funds, send Venmo, or contact SHARE."));
    const allocationForm = document.createElement("form");
    allocationForm.noValidate = true;
    allocationForm.className = "allocation-form";
    const allocationFields = [field("Keep for yourself", "keep-amount", "number", { min: "0", step: "0.01", inputmode: "decimal", placeholder: "0.00" }), field("Donate to SHARE", "share-amount", "number", { min: "0", step: "0.01", inputmode: "decimal", placeholder: "0.00" }), field("Leave for the next person", "leave-amount", "number", { min: "0", step: "0.01", inputmode: "decimal", placeholder: "0.00" })];
    allocationFields.forEach(function (item) { allocationForm.append(item.wrap); });
    const allocationSummary = node("div", "allocation-summary");
    const remaining = node("strong", null, money(coo.availableCents));
    allocationSummary.append(node("span", null, "Remaining after this split"), remaining);
    const allocationMessage = node("p", "form-message", "");
    allocationMessage.setAttribute("role", "status");
    const allocationBreakdown = node("div", "allocation-breakdown");
    allocationBreakdown.hidden = true;
    const allocationSubmit = button("Preview this allocation", "button button-primary", "submit");
    allocationForm.append(allocationSummary, allocationMessage, allocationBreakdown, allocationSubmit);
    allocate.append(allocationForm);
    page.append(allocate);

    const updateAllocation = function () {
      const amounts = allocationFields.map(function (item) { return centsFrom(item.input.value || "0"); });
      const invalid = amounts.some(Number.isNaN);
      const total = amounts.reduce(function (sum, value) { return sum + (Number.isNaN(value) ? 0 : value); }, 0);
      const over = invalid || total > coo.availableCents;
      remaining.textContent = money(Math.max(0, coo.availableCents - total));
      allocationSubmit.disabled = over;
      allocationMessage.textContent = invalid ? "Use numbers with up to two decimal places." : (total > coo.availableCents ? "That is more than the available demo balance." : "Looks good. You can leave any amount for the next person.");
      allocationMessage.className = "form-message" + (over ? " error" : "");
      return { amounts: amounts, over: over };
    };
    allocationFields.forEach(function (item) { item.input.addEventListener("input", updateAllocation); });
    allocationForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const result = updateAllocation();
      if (allocationSubmit.disabled) return;
      allocationBreakdown.replaceChildren();
      [["Keep for yourself", result.amounts[0]], ["Donate to SHARE", result.amounts[1]], ["Leave for the next person", result.amounts[2]]].forEach(function (item) { const row = node("div", "breakdown-row"); row.append(node("span", null, item[0]), node("strong", null, money(item[1]))); allocationBreakdown.append(row); });
      allocationBreakdown.hidden = false;
      allocationMessage.textContent = "Demo preview complete - no funds were reserved and nothing was submitted.";
      allocationMessage.className = "form-message success";
    });

    const sponsor = node("section", "split-card");
    sponsor.id = "sponsor";
    sponsor.append(node("span", "eyebrow", "Future value"), node("h2", null, "Want to add a little extra shine?"), node("p", null, "Production sponsorship will stay disabled until payment, regulatory, and fulfillment details are reviewed. Pledges never count as available funding until fulfilled."));
    const sponsorForm = document.createElement("form");
    sponsorForm.className = "compact-form";
    const sponsorField = field("Demo pledge amount", "pledge-amount", "number", { min: "0", step: "0.01", inputmode: "decimal", placeholder: "15.00" });
    const sponsorButton = button("Record a demo pledge", "button button-secondary", "submit");
    const sponsorMessage = node("p", "form-message", "");
    sponsorMessage.setAttribute("role", "status");
    sponsorForm.append(sponsorField.wrap, sponsorButton, sponsorMessage);
    sponsor.append(sponsorForm);
    page.append(sponsor);
    sponsorForm.addEventListener("submit", function (event) { event.preventDefault(); const value = centsFrom(sponsorField.input.value); const valid = !Number.isNaN(value) && value > 0; sponsorMessage.textContent = valid ? "Demo pledge recorded locally - it does not affect this coo's balance." : "Enter a positive amount to preview a pledge."; sponsorMessage.className = "form-message" + (valid ? " success" : " error"); });

    const handoff = node("section", "two-column-actions");
    const pass = node("div", "split-card");
    pass.id = "pass-along";
    pass.append(node("span", "eyebrow", "Keep it moving"), node("h2", null, "Pass the coo along."), node("p", null, "No name or account is required to hand off the physical coo. The permanent QR code can keep telling its story."));
    const passForm = document.createElement("form");
    passForm.className = "compact-form";
    const passField = field("Optional note", "pass-note", "text", { maxlength: "140", placeholder: "A little cheer for the next keeper" });
    const passButton = button("Preview handoff", "button button-secondary", "submit");
    const passMessage = node("p", "form-message", "");
    passMessage.setAttribute("role", "status");
    passForm.append(passField.wrap, passButton, passMessage);
    pass.append(passForm);
    passForm.addEventListener("submit", function (event) { event.preventDefault(); const note = passField.input.value.trim() || "Passed along with a little cheer."; addDemoJourneyEvent(timeline, { eventDate: today(), nickname: "Demo keeper", city: "Passing along", state: "Demo", eventType: "Handoff", message: note }); passMessage.textContent = "Demo handoff added to this page's timeline - a production handoff would use secure rotating authorization."; passMessage.className = "form-message success"; });

    const visit = node("div", "split-card");
    visit.id = "visit";
    visit.append(node("span", "eyebrow", "Leave a breadcrumb"), node("h2", null, "Record a visit."), node("p", null, "Use an approximate place only. Do not add precise GPS coordinates or private information."));
    const visitForm = document.createElement("form");
    visitForm.className = "compact-form";
    const city = field("City", "visit-city", "text", { maxlength: "60", placeholder: "Milford" });
    const region = field("State or region", "visit-region", "text", { maxlength: "40", placeholder: "NH" });
    const visitNote = field("Optional message", "visit-note", "text", { maxlength: "140", placeholder: "Kindness was here" });
    const visitButton = button("Preview visit", "button button-secondary", "submit");
    const visitMessage = node("p", "form-message", "");
    visitMessage.setAttribute("role", "status");
    visitForm.append(city.wrap, region.wrap, visitNote.wrap, visitButton, visitMessage);
    visit.append(visitForm);
    visitForm.addEventListener("submit", function (event) { event.preventDefault(); const cityValue = city.input.value.trim(); const regionValue = region.input.value.trim() || "Region not provided"; if (!cityValue) { visitMessage.textContent = "Add a city to preview a visit."; visitMessage.className = "form-message error"; return; } addDemoJourneyEvent(timeline, { eventDate: today(), nickname: "Demo keeper", city: cityValue, state: regionValue, eventType: "Visit", message: visitNote.input.value.trim() || "Kindness was here." }); visitMessage.textContent = "Demo visit added to this page's timeline - it is not saved."; visitMessage.className = "form-message success"; });
    handoff.append(pass, visit);
    page.append(handoff, journeySection, node("p", "page-disclaimer", "Prototype mode: all balances, transactions, and journey changes on this page are demo data. A production build must validate every financial operation on the server."));
  }

  document.addEventListener("DOMContentLoaded", function () {
    const page = document.getElementById("coo-page");
    const initMenu = function () {
      document.querySelectorAll(".menu-toggle").forEach(function (menuButton) {
        menuButton.addEventListener("click", function () {
          const expanded = menuButton.getAttribute("aria-expanded") === "true";
          menuButton.setAttribute("aria-expanded", String(!expanded));
          document.getElementById(menuButton.getAttribute("aria-controls")).classList.toggle("is-open", !expanded);
        });
      });
    };
    const initData = function () {
      const params = new URLSearchParams(window.location.search);
      const rawId = (params.get("id") || "").toUpperCase();
      if (!/^[A-Z0-9-]{3,12}$/.test(rawId)) { page.replaceChildren(node("h1", null, "That coo tag is missing its ID."), node("p", "hero-lede", "Try opening a public coo link from the herd page.")); return; }
      const coo = window.COO_DEMO.getCoo(rawId);
      if (!coo) { page.replaceChildren(node("h1", null, "We couldn't find that coo."), node("p", "hero-lede", "Check the ID on the tag and try again.")); return; }
      buildPage(coo);
    };
    const showDataError = function () {
      page.replaceChildren(node("h1", null, "Coo data is temporarily unavailable."), node("p", "hero-lede", window.COO_DATA_ERROR_MESSAGE || "Please try again shortly."));
    };

    initMenu();
    const ready = window.COO_DATA_READY || Promise.resolve();
    ready.then(initData, showDataError);
  });
}());
