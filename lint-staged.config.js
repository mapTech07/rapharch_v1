export default {
  '*.{js,jsx,ts,tsx}': [
    'biome check --files-ignore-unknown=true',
    'biome format --write',
    'biome lint --write',
  ],
  '*.{json,md}': [
    'biome check --files-ignore-unknown=true',
    'biome format --write',
  ],
};
