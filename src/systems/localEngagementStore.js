const STORAGE_KEY = "wjd-gallery-engagement-v206";

export function loadEngagements() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (error) {
    console.warn("loadEngagements error", error);
    return {};
  }
}

export function saveEngagements(engagements) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(engagements));
  } catch (error) {
    console.warn("saveEngagements error", error);
  }
}

export function createEmptyEngagement() {
  return {
    stars: 0,
    votes: 0,
    gifts: 0,
    points: 0,
  };
}

export function applyEngagement(current, artworkId, type) {
  const next = {
    ...current,
    [artworkId]: {
      ...createEmptyEngagement(),
      ...(current[artworkId] ?? {}),
    },
  };

  if (type === "star") {
    next[artworkId].stars += 1;
    next[artworkId].points += 2;
  }

  if (type === "vote") {
    next[artworkId].votes += 1;
    next[artworkId].points += 1;
  }

  if (type === "gift") {
    next[artworkId].gifts += 1;
    next[artworkId].points += 5;
  }

  return next;
}

export function getArtworkEngagement(engagements, artworkId) {
  return {
    ...createEmptyEngagement(),
    ...(engagements?.[artworkId] ?? {}),
  };
}

export function getArtworkTotals(artwork, engagements) {
  const item = getArtworkEngagement(engagements, artwork.id);
  return {
    stars: `${artwork.stars}${item.stars ? ` +${item.stars}` : ""}`,
    votes: (artwork.votes ?? 0) + item.votes,
    gifts: (artwork.gifts ?? 0) + item.gifts,
    bonusPoints: item.points,
  };
}
