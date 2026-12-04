"use strict";

(function () {
  const money = (cents) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
  const byId = (id) => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const stat = (label, value, note) => {
    const node = el("div", "stat-card");
    node.append(el("strong", "stat-value", value), el("span", "stat-label", label), el("small", "stat-note", note));
    return node;
  };
  const card = (coo) => {
    const article = el("article", "coo-card");
    const image = document.createElement("img");
    image.src = coo.image;
    if (coo.imageSmall) {
      image.srcset = coo.imageSmall + " 480w, " + coo.image + " 800w";
      image.sizes = "(max-width: 480px) 100vw, (max-width: 800px) 50vw, 33vw";
    }
    image.loading = "lazy";
    image.decoding = "async";
    image.alt = coo.name + " physical coo photo";
    const body = el("div", "coo-card-body");
    body.append(el("span", "coo-id", coo.id), el("h3", null, coo.name), el("p", null, coo.description));
    const footer = el("div", "coo-card-footer");
    footer.append(el("span", "balance-pill", money(coo.availableCents) + " available"));
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = "./coo.html?id=" + encodeURIComponent(coo.id);
    link.textContent = "Open coo \u2192";
    footer.append(link);
    body.append(footer);
    article.append(image, body);
    return article;
  };

  const initMenu = function () {
    document.querySelectorAll(".menu-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        const nav = byId(button.getAttribute("aria-controls"));
        if (nav) nav.classList.toggle("is-open", !expanded);
      });
    });
  };

  const initData = function () {
    const stats = byId("herd-stats");
    if (stats) {
      const s = window.COO_DEMO.stats;
      stats.append(
        stat("coos created", String(s.created), "sample herd"),
        stat("gift value remaining", money(s.remainingCents), "confirmed demo balance"),
        stat("to SHARE", money(s.donatedCents), "demo completed allocations"),
        stat("recorded visits", String(s.visits), s.towns + " towns \u00b7 " + s.states + " states")
      );
    }

    const featured = byId("featured-coos");
    if (featured) window.COO_DEMO.cows.slice(0, 3).forEach(function (coo) { featured.append(card(coo)); });

    const form = byId("coo-search-form");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const input = byId("coo-id");
        const message = byId("search-message");
        const id = input.value.trim().toUpperCase();
        const coo = window.COO_DEMO.getCoo(id);
        if (!/^[A-Z0-9-]{3,12}$/.test(id) || !coo) {
          message.textContent = "We couldn't find that coo. Try COO001 through COO006.";
          message.className = "form-message error";
          return;
        }
        window.location.href = "./coo.html?id=" + encodeURIComponent(coo.id);
      });
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    initMenu();
    const ready = window.COO_DATA_READY || Promise.resolve();
    ready.then(initData, function () {
      const stats = byId("herd-stats");
      if (stats) stats.append(el("p", "form-message error", window.COO_DATA_ERROR_MESSAGE || "Coo data is temporarily unavailable."));
    });
  });
}());
