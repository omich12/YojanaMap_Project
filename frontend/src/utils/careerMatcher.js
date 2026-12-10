/*
  Scores each career against the quiz answers using the career's own
  matchWeights (stored in the career data, later in MongoDB).
  Adding a new career never requires editing this file.

  Example: answers = { interest: 'technology', activity: 'building', ... }
  career.matchWeights.interest.technology = 3  ->  +3 points
*/
export function getCareerRecommendations(careers, answers, limit = 3) {
  const scored = careers.map((career) => {
    const weights = career.matchWeights || {}

    const matchScore = Object.entries(answers).reduce(
      (total, [questionKey, answer]) =>
        total + (weights[questionKey]?.[answer] || 0),
      0
    )

    return { ...career, matchScore }
  })

  return scored
    .filter((career) => career.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit)
}

// Highest score a career could get: used to show a match percentage.
export function getMaxScore(career) {
  return Object.values(career.matchWeights || {}).reduce(
    (total, options) => total + Math.max(0, ...Object.values(options)),
    0
  )
}
