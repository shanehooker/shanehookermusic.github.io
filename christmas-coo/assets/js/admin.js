"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const target = document.getElementById("admin-stats");
  if (!target) return;

  const render = function () {
    const stats = window.COO_DEMO.stats;
    const money = function (cents) {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
    };
    [["Confirmed funding", money(stats.confirmedFundingCents)], ["Available balance", money(stats.remainingCents)], ["Recorded visits", String(stats.visits)], ["Active coos", String(stats.circulation)]].forEach(function (pair) {
      const card = document.createElement("div");
      card.className = "stat-card";
      const value = document.createElement("strong");
      value.className = "stat-value";
      value.textContent = pair[1];
      const label = document.createElement("span");
      label.className = "stat-label";
      label.textContent = pair[0];
      card.append(value, label);
      target.append(card);
    });
  };

  const ready = window.COO_DATA_READY || Promise.resolve();
  ready.then(render, function () {
    const message = document.createElement("p");
    message.className = "form-message error";
    message.textContent = window.COO_DATA_ERROR_MESSAGE || "Coo data is temporarily unavailable.";
    target.append(message);
  });
});
