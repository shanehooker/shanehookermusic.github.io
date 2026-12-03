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

  const cows = [
    {
      id: "COO001",
      name: "Hamish the Highlander",
      image: "assets/images/coo-wooden-barrel.png",
      imageSmall: "assets/images/coo-wooden-barrel-small.png",
      createdDate: "2026-12-05",
      status: "In circulation",
      originalCents: 2500,
      availableCents: 2000,
      pendingCents: 0,
      redeemedCents: 500,
      donatedCents: 0,
      visits: 2,
      description: "A steady, soft-hearted coo who believes every adventure starts with a warm hello.",
      journey: [
        journey("Launched", "2026-12-05", "The starter herd", "Milford", "NH", "Hamish begins his Christmas adventure with a little gift."),
        journey("Visit", "2026-12-08", "A coffee friend", "Amherst", "NH", "A cozy stop, then a pass to the next kind soul."),
        journey("Visit", "2026-12-12", "The road crew", "Nashua", "NH", "Hamish is still on the move.")
      ]
    },
    {
      id: "COO002",
      name: "Angus McJingles",
      image: "assets/images/coo-metal-tub.png",
      imageSmall: "assets/images/coo-metal-tub-small.png",
      createdDate: "2026-12-05",
      status: "In circulation",
      originalCents: 2000,
      availableCents: 1250,
      pendingCents: 0,
      redeemedCents: 250,
      donatedCents: 500,
      visits: 2,
      description: "A jingle-bell optimist with a talent for finding the sunny side of winter.",
      journey: [
        journey("Launched", "2026-12-05", "The starter herd", "Milford", "NH", "Angus heads out with a pocketful of cheer."),
        journey("Visit", "2026-12-09", "Merry maker", "Peterborough", "NH", "A little stayed, a little shared, and Angus kept going."),
        journey("Charity", "2026-12-11", "A generous stop", "Keene", "NH", "A demo allocation was marked for SHARE.")
      ]
    },
    {
      id: "COO003",
      name: "Moo-dolph",
      image: "assets/images/coo-gift-box.png",
      imageSmall: "assets/images/coo-gift-box-small.png",
      createdDate: "2026-12-06",
      status: "Resting at zero",
      originalCents: 1500,
      availableCents: 0,
      pendingCents: 0,
      redeemedCents: 1000,
      donatedCents: 500,
      visits: 2,
      description: "A red-nosed route finder proving that a coo can keep traveling after the gift is gone.",
      journey: [
        journey("Launched", "2026-12-06", "The starter herd", "Milford", "NH", "Moo-dolph is ready for a long winter journey."),
        journey("Visit", "2026-12-13", "A kind neighbor", "Boston", "MA", "Moo-dolph crossed a state line and collected a new story."),
        journey("Visit", "2026-12-18", "Roadside poet", "Providence", "RI", "A zero-balance coo still has plenty of cheer to give.")
      ]
    },
    {
      id: "COO004",
      name: "Sir Loin",
      image: "assets/images/coo-wooden-barrel.png",
      imageSmall: "assets/images/coo-wooden-barrel-small.png",
      createdDate: "2026-12-07",
      status: "In circulation",
      originalCents: 3000,
      availableCents: 3000,
      pendingCents: 0,
      redeemedCents: 0,
      donatedCents: 0,
      visits: 0,
      description: "A politely distinguished coo with excellent manners and a very shaggy fringe.",
      journey: [
        journey("Launched", "2026-12-07", "The starter herd", "Milford", "NH", "Sir Loin enters circulation with the full gift intact.")
      ]
    },
    {
      id: "COO005",
      name: "MooDonna",
      image: "assets/images/coo-metal-tub.png",
      imageSmall: "assets/images/coo-metal-tub-small.png",
      createdDate: "2026-12-08",
      status: "In circulation",
      originalCents: 1000,
      availableCents: 800,
      pendingCents: 1500,
      redeemedCents: 200,
      donatedCents: 0,
      visits: 1,
      pledgeCents: 1500,
      description: "A tiny diva with a huge heart and a future sponsorship pledge that is not yet available.",
      journey: [
        journey("Launched", "2026-12-08", "The starter herd", "Milford", "NH", "MooDonna begins with a small gift and a big personality."),
        journey("Visit", "2026-12-14", "Backstage buddy", "Manchester", "NH", "A future sponsor left a pledge; it is not counted until fulfilled.")
      ]
    },
    {
      id: "COO006",
      name: "2Coo-4Skool",
      image: "assets/images/coo-gift-box.png",
      imageSmall: "assets/images/coo-gift-box-small.png",
      createdDate: "2026-12-09",
      status: "In circulation",
      originalCents: 1200,
      availableCents: 1200,
      pendingCents: 0,
      redeemedCents: 0,
      donatedCents: 0,
      visits: 1,
      description: "A gift-box coo with a bright future and a little extra school-spirit sparkle.",
      journey: [
        journey("Launched", "2026-12-09", "The starter herd", "Milford", "NH", "2Coo-4Skool joins the herd with a fresh little gift."),
        journey("Visit", "2026-12-10", "First class", "Nashua", "NH", "A new coo, a new story, and plenty of room to travel.")
      ]
    }
  ];

  const allEvents = cows.reduce((events, coo) => events.concat(coo.journey), []);
  const sum = (property) => cows.reduce((total, coo) => total + coo[property], 0);
  const uniqueCount = (property) => new Set(allEvents.map((event) => event[property])).size;
  const stats = Object.freeze({
    created: cows.length,
    circulation: cows.length,
    confirmedFundingCents: sum("originalCents"),
    redeemedCents: sum("redeemedCents"),
    donatedCents: sum("donatedCents"),
    remainingCents: sum("availableCents"),
    visits: allEvents.filter((event) => event.eventType === "Visit").length,
    towns: uniqueCount("city"),
    states: uniqueCount("state"),
    farthest: "Providence, RI"
  });

  window.COO_DEMO = Object.freeze({
    cows,
    getCoo: function (id) {
      return cows.find(function (coo) {
        return coo.id === id;
      });
    },
    stats
  });
}());
