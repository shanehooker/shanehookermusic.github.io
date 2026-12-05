"use strict";

(function () {
  const money = (cents) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);

  const render = (items) => {
    const list = document.getElementById("herd-list");
    const empty = document.getElementById("herd-empty");
    list.replaceChildren();
    items.forEach(function (coo) {
      const article = document.createElement("article");
      article.className = "coo-card";
      const image = document.createElement("img");
      image.src = coo.image;
      if (coo.imageSmall) {
        image.srcset = coo.imageSmall + " 480w, " + coo.image + " 800w";
        image.sizes = "(max-width: 480px) 100vw, (max-width: 800px) 50vw, 33vw";
      }
      image.loading = "lazy";
      image.decoding = "async";
      image.alt = coo.name + " physical coo photo";
      const body = document.createElement("div");
      body.className = "coo-card-body";
      const id = document.createElement("span");
      id.className = "coo-id";
      id.textContent = coo.id;
      const name = document.createElement("h2");
      name.textContent = coo.name;
      const description = document.createElement("p");
      description.textContent = coo.description;
      const footer = document.createElement("div");
      footer.className = "coo-card-footer";
      const balance = document.createElement("span");
      balance.className = "balance-pill";
      balance.textContent = money(coo.availableCents) + " available";
      const link = document.createElement("a");
      link.className = "text-link";
      link.href = "./coo.html?id=" + encodeURIComponent(coo.id);
      link.textContent = "View story \u2192";
      footer.append(balance, link);
      body.append(id, name, description, footer);
      article.append(image, body);
      list.append(article);
    });
    empty.hidden = items.length !== 0;
  };

  const initMenu = function () {
    document.querySelectorAll(".menu-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        const expanded = button.getAttribute("aria-expanded") === "true";
        button.setAttribute("aria-expanded", String(!expanded));
        document.getElementById(button.getAttribute("aria-controls")).classList.toggle("is-open", !expanded);
      });
    });
  };

  document.addEventListener("DOMContentLoaded", function () {
    const initData = function () {
      render(window.COO_DEMO.cows);
      const input = document.getElementById("herd-search");
      input.addEventListener("input", function () {
        const query = input.value.trim().toLowerCase();
        render(window.COO_DEMO.cows.filter(function (coo) {
          return coo.id.toLowerCase().includes(query) || coo.name.toLowerCase().includes(query) || coo.description.toLowerCase().includes(query);
        }));
      });
    };

    initMenu();
    const ready = window.COO_DATA_READY || Promise.resolve();
    ready.then(initData, function () {
      render([]);
      document.getElementById("herd-empty").textContent = window.COO_DATA_ERROR_MESSAGE || "Coo data is temporarily unavailable.";
    });
  });
}());
