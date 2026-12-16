export const FIND_BASE=100;
export function scoreForStreak(streak){return FIND_BASE+streak*20}
export function wrongClickPenalty(){return {seconds:5,streak:0}}
export function pickOpenDifference(differences,found){return differences.findIndex((_,index)=>!found.includes(index))}
export function starRating({mistakes,hintsUsed,timeLeft}){if(mistakes===0&&hintsUsed===0&&timeLeft>20)return 3;if(timeLeft>0)return 2;return 1}
