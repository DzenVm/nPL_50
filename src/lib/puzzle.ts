export type Direction = 0 | 1 | 2 | 3;

export type Level = {
  title: string;
  subtitle: string;
  size: number;
  path: number[];
  difficulty: string;
};

export type Tile = {
  base: Direction[];
  kind: "source" | "target" | "route" | "extra";
};

export const LEVELS: Level[] = [
  {
    title: "Pierwszy promień",
    subtitle: "Spokojny początek z kilkoma zakrętami.",
    size: 4,
    path: [0, 1, 2, 6, 10, 9, 13, 14, 15],
    difficulty: "Łatwy",
  },
  {
    title: "Wąski przesmyk",
    subtitle: "Droga zawraca tam, gdzie najmniej się spodziewasz.",
    size: 5,
    path: [0, 5, 10, 11, 6, 7, 8, 13, 18, 17, 22, 23, 24],
    difficulty: "Średni",
  },
  {
    title: "Ślad w ciemności",
    subtitle: "Nie każda widoczna odnoga prowadzi do celu.",
    size: 5,
    path: [0, 1, 6, 11, 10, 15, 16, 17, 12, 13, 14, 19, 24],
    difficulty: "Średni",
  },
  {
    title: "Długa noc",
    subtitle: "Większa plansza wymaga uważnego planowania.",
    size: 6,
    path: [0, 6, 7, 1, 2, 3, 9, 15, 14, 20, 26, 27, 21, 22, 23, 29, 35],
    difficulty: "Trudny",
  },
  {
    title: "Ostatni obrót",
    subtitle: "Finałowa trasa kryje kilka mylących przejść.",
    size: 6,
    path: [0, 1, 2, 8, 14, 13, 12, 18, 24, 25, 26, 20, 21, 22, 16, 17, 23, 29, 35],
    difficulty: "Trudny",
  },
];

function directionBetween(from: number, to: number, size: number): Direction {
  if (to === from - size) return 0;
  if (to === from + 1 && Math.floor(from / size) === Math.floor(to / size)) return 1;
  if (to === from + size) return 2;
  if (to === from - 1 && Math.floor(from / size) === Math.floor(to / size)) return 3;
  throw new Error("Nieprawidłowa ścieżka poziomu");
}

export function createTiles(level: Level): Tile[] {
  const route = new Map<number, Direction[]>();
  level.path.forEach((index, position) => {
    const directions: Direction[] = [];
    if (position > 0) directions.push(directionBetween(index, level.path[position - 1], level.size));
    if (position < level.path.length - 1) directions.push(directionBetween(index, level.path[position + 1], level.size));
    route.set(index, directions);
  });

  return Array.from({ length: level.size * level.size }, (_, index) => {
    const base = route.get(index);
    if (base) {
      return {
        base,
        kind: index === level.path[0] ? "source" : index === level.path[level.path.length - 1] ? "target" : "route",
      };
    }
    const patterns: Direction[][] = [[0, 2], [1, 3], [0, 1], [1, 2], [2, 3], [3, 0], [0, 1, 2]];
    return { base: patterns[(index * 3 + level.size) % patterns.length], kind: "extra" };
  });
}

export function initialRotations(level: Level): number[] {
  const route = new Set(level.path.slice(1, -1));
  const source = level.path[0];
  const target = level.path[level.path.length - 1];
  return Array.from({ length: level.size * level.size }, (_, index) => {
    // Endpoints cannot be rotated by the player, so keep their solved direction.
    if (index === source || index === target) return 0;
    return route.has(index) ? 1 + ((index * 7 + level.size) % 3) : (index * 5 + level.size) % 4;
  });
}

export function openDirections(tile: Tile, rotation: number): Direction[] {
  return tile.base.map((direction) => ((direction + rotation) % 4) as Direction);
}

export function poweredTiles(level: Level, tiles: Tile[], rotations: number[]): Set<number> {
  const powered = new Set<number>([level.path[0]]);
  const queue = [level.path[0]];
  const offsets = [-level.size, 1, level.size, -1];

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const direction of openDirections(tiles[current], rotations[current])) {
      const next = current + offsets[direction];
      if (next < 0 || next >= tiles.length) continue;
      if (direction === 1 && current % level.size === level.size - 1) continue;
      if (direction === 3 && current % level.size === 0) continue;
      if (powered.has(next)) continue;
      const opposite = ((direction + 2) % 4) as Direction;
      if (openDirections(tiles[next], rotations[next]).includes(opposite)) {
        powered.add(next);
        queue.push(next);
      }
    }
  }
  return powered;
}
