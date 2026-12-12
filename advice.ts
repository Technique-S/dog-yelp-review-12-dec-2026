// advice.ts - the single line the entry writes.
// A one-line Yelp review of living with its owner, from the dog's point of view.
// Pinned to one household: the neighbour across the hall who has never said hello.

export const LINE = "★★★★★ Excellent human. One complaint: the neighbour across the hall has never said hello in two years, and I have explained it to him a hundred times through the wall.";

export const LIMIT = 199;

export function buildLine(): string {
  return LINE;
}