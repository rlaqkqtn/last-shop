import map from '../handoff/WORLD_MAP.json' with { type: 'json' }

export const {width, height, objects} = map
const tiles = Array(width * height).fill(map.default_terrain)
for (const [y, left, right, terrain] of map.terrain_runs) {
  tiles.fill(terrain, y * width + left, y * width + right + 1)
}

export function terrainAt(x, y) {
  if (!Number.isInteger(x) || !Number.isInteger(y) ||
      x < 0 || x >= width || y < 0 || y >= height) return null
  return tiles[y * width + x]
}
