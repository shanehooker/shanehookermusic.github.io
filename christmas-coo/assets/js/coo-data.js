"use strict";

(function () {
  const idPattern = /^[A-Z0-9-]{3,12}$/;
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  const validStatuses = new Set(["roaming the pasture", "no longer grazing"]);
  const script = document.querySelector("script[src$=\"coo-data.js\"]");
  const metadataUrl = script && script.dataset.metadataUrl ? script.dataset.metadataUrl : "data/coos.json";
  window.COO_DATA_ERROR_MESSAGE = window.location.protocol === "file:"
    ? "Coo data needs an HTTP preview server. Run `python -m http.server 8000` from the repository root, then open http://127.0.0.1:8000/christmas-coo/."
    : "Coo data is temporarily unavailable. Check that the metadata file is reachable and try again.";

  const isNonNegativeInteger = (value) => Number.isInteger(value) && value >= 0;

  const validateMetadata = (payload) => {
    if (!payload || payload.schemaVersion !== 1 || !Array.isArray(payload.coos)) {
      throw new Error("Coo metadata has an unsupported format.");
    }

    const seenIds = new Set();
    payload.coos.forEach(function (coo) {
      if (!coo || typeof coo !== "object" || !idPattern.test(coo.id) || seenIds.has(coo.id)) {
        throw new Error("Coo metadata contains an invalid or duplicate ID.");
      }
      if (!coo.name || !coo.description || !coo.image || !coo.imageSmall || !validStatuses.has(coo.status)) {
        throw new Error("Coo metadata is missing a required display field.");
      }
      if (!datePattern.test(coo.releaseDate) || (coo.deactivationDate !== null && !datePattern.test(coo.deactivationDate))) {
        throw new Error("Coo metadata contains an invalid lifecycle date.");
      }
      if (!isNonNegativeInteger(coo.originalGiftCents) || !coo.releaseCity) {
        throw new Error("Coo metadata contains an invalid gift or release value.");
      }
      seenIds.add(coo.id);
    });

    return payload.coos;
  };

  const buildDemoState = (metadata) => {
    const records = metadata.map(function (cooMetadata) {
      const dynamic = window.COO_DYNAMIC[cooMetadata.id];
      if (!dynamic) throw new Error("Coo metadata has no dynamic demo record for " + cooMetadata.id + ".");
      return Object.freeze(Object.assign({}, cooMetadata, dynamic, {
        createdDate: cooMetadata.releaseDate,
        originalCents: cooMetadata.originalGiftCents,
        journey: dynamic.journey.slice()
      }));
    });

    const allEvents = records.reduce((events, coo) => events.concat(coo.journey), []);
    const sum = (property) => records.reduce((total, coo) => total + coo[property], 0);
    const uniqueCount = (property) => new Set(allEvents.map((event) => event[property])).size;
    const stats = Object.freeze({
      created: records.length,
      circulation: records.filter((coo) => coo.status === "roaming the pasture").length,
      confirmedFundingCents: sum("originalCents"),
      redeemedCents: sum("redeemedCents"),
      donatedCents: sum("donatedCents"),
      remainingCents: sum("availableCents"),
      visits: allEvents.filter((event) => event.eventType === "Visit").length,
      towns: uniqueCount("city"),
      states: uniqueCount("state"),
      farthest: "Providence, RI"
    });

    const state = Object.freeze({
      cows: records,
      getCoo: function (id) {
        return records.find(function (coo) {
          return coo.id === id;
        });
      },
      stats
    });
    window.COO_DEMO = state;
    return state;
  };

  window.COO_DATA_READY = fetch(metadataUrl, { cache: "no-cache" })
    .then(function (response) {
      if (!response.ok) throw new Error("Unable to load coo metadata.");
      return response.json();
    })
    .then(function (payload) {
      return buildDemoState(validateMetadata(payload));
    });
}());
