interface PopularityInput {
  friendCount: number;
  hobbyCount: number;
}

export function calculatePopularity({ friendCount, hobbyCount }: PopularityInput): number {
  return friendCount + hobbyCount * 0.5;
}
