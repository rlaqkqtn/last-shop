// One rating point represents 20 percentage points. Round away floating point drift.
export const dealerRating = (rating, quantity) =>
  Math.max(0, Number((rating - quantity / 10).toFixed(10)))
