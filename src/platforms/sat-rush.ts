import { PlatformRaw, ContractRaw } from "../types";

export const platform: PlatformRaw = {
  id: "sat-rush",
  name: "Sat Rush",
  description:
    "Sat Rush is a Bitcoin mining game on Solana. Each round, players place USDC on some of 21 blocks; the winning block is paid in Bitcoin, claimed as cbBTC, and every miner in the round earns RUSH. RUSH stakers earn cbBTC from a share of protocol fees.",
  defiLlamaId: "sat-rush",
  links: {
    website: "https://satrush.io/",
    twitter: "https://x.com/SatRush",
    telegram: "https://t.me/satrushio",
    documentation: "https://satrush.io/docs/",
  },
  platformToken: "SATqS9DYpLQsM2z51P4QCoqJRHa5wboV4qjJerJRUSH",
  tags: ["gaming", "bitcoin"],
  addedAt: 1796688000000,
};

export const contracts: ContractRaw[] = [
  { name: "Game", address: "satRushGBRY2vgapeTAkoxz26vL2cYqyPi6CnBj7Tco" },
  { name: "Staking", address: "SaTsTaKpGdTfUEPSSwyYgLKkfnZu8uL3D1DbLXshdb7" },
];
