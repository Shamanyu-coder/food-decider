import { RESTAURANTS } from '../data/restaurants';

export function getRecommendation(mood, historyIds = []) {
  // Filter out recently eaten places to avoid repetition
  let available = RESTAURANTS.filter(r => !historyIds.includes(r.id));
  
  // If we've eaten everywhere, reset history filter
  if (available.length === 0) {
    available = RESTAURANTS;
  }

  // Filter by mood if provided
  let moodMatch = available;
  if (mood && mood !== 'any') {
    moodMatch = available.filter(r => r.moods.includes(mood));
    // Fallback if no exact mood match
    if (moodMatch.length === 0) moodMatch = available;
  }
  
  // Weight by rating
  const totalWeight = moodMatch.reduce((sum, r) => sum + r.rating, 0);
  let randomVal = Math.random() * totalWeight;
  
  for (const restaurant of moodMatch) {
    randomVal -= restaurant.rating;
    if (randomVal <= 0) {
      return restaurant;
    }
  }
  
  return moodMatch[Math.floor(Math.random() * moodMatch.length)];
}
