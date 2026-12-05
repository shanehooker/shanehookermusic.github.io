"use strict";

(function () {
  const journey = (eventType, eventDate, nickname, city, state, message) => ({
    eventType,
    eventDate,
    nickname,
    city,
    state,
    country: "United States",
    message,
    moderationStatus: "approved"
  });

  const dynamic = {
    COO001: {
      availableCents: 2000,
      pendingCents: 0,
      redeemedCents: 500,
      donatedCents: 0,
      journey: [
        journey("Launched", "2026-12-05", "The starter herd", "Milford", "NH", "Hamish begins his Christmas adventure with a little gift."),
        journey("Visit", "2026-12-08", "A coffee friend", "Amherst", "NH", "A cozy stop, then a pass to the next kind soul."),
        journey("Visit", "2026-12-12", "The road crew", "Nashua", "NH", "Hamish is still on the move.")
      ]
    },
    COO002: {
      availableCents: 1250,
      pendingCents: 0,
      redeemedCents: 250,
      donatedCents: 500,
      journey: [
        journey("Launched", "2026-12-05", "The starter herd", "Milford", "NH", "Angus heads out with a pocketful of cheer."),
        journey("Visit", "2026-12-09", "Merry maker", "Peterborough", "NH", "A little stayed, a little shared, and Angus kept going."),
        journey("Charity", "2026-12-11", "A generous stop", "Keene", "NH", "A demo allocation was marked for SHARE.")
      ]
    },
    COO003: {
      availableCents: 0,
      pendingCents: 0,
      redeemedCents: 1000,
      donatedCents: 500,
      journey: [
        journey("Launched", "2026-12-06", "The starter herd", "Milford", "NH", "Moo-dolph is ready for a long winter journey."),
        journey("Visit", "2026-12-13", "A kind neighbor", "Boston", "MA", "Moo-dolph crossed a state line and collected a new story."),
        journey("Visit", "2026-12-18", "Roadside poet", "Providence", "RI", "A zero-balance coo still has plenty of cheer to give.")
      ]
    },
    COO004: {
      availableCents: 3000,
      pendingCents: 0,
      redeemedCents: 0,
      donatedCents: 0,
      journey: [
        journey("Launched", "2026-12-07", "The starter herd", "Milford", "NH", "Sir Loin enters circulation with the full gift intact.")
      ]
    },
    COO005: {
      availableCents: 800,
      pendingCents: 1500,
      redeemedCents: 200,
      donatedCents: 0,
      pledgeCents: 1500,
      journey: [
        journey("Launched", "2026-12-08", "The starter herd", "Milford", "NH", "MooDonna begins with a small gift and a big personality."),
        journey("Visit", "2026-12-14", "Backstage buddy", "Manchester", "NH", "A future sponsor left a pledge; it is not counted until fulfilled.")
      ]
    },
    COO006: {
      availableCents: 1200,
      pendingCents: 0,
      redeemedCents: 0,
      donatedCents: 0,
      journey: [
        journey("Launched", "2026-12-09", "The starter herd", "Milford", "NH", "2Coo-4Skool joins the herd with a fresh little gift."),
        journey("Visit", "2026-12-10", "First class", "Nashua", "NH", "A new coo, a new story, and plenty of room to travel.")
      ]
    }
  };

  window.COO_DYNAMIC = Object.freeze(dynamic);
}());
