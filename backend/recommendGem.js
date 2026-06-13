import gemstones from './gemstones.js';

export function recommendGemstones(userInput) {
  const { zodiacSign, personality, goal } = userInput;

  // Map and score each gemstone
  const scoredGemstones = gemstones.map(gem => {
    let score = 0;

    // Matching zodiac sign → +3 points
    if (gem.zodiacSigns && gem.zodiacSigns.includes(zodiacSign)) {
      score += 3;
    }

    // Matching personality → +2 points
    if (gem.personalityTraits && gem.personalityTraits.includes(personality)) {
      score += 2;
    }

    // Matching goal → +3 points
    if (gem.goals && gem.goals.includes(goal)) {
      score += 3;
    }

    return {
      ...gem,
      score
    };
  });

  // Sort gemstones by score descending, and take the top 3
  const sortedGemstones = scoredGemstones
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return sortedGemstones;
}
