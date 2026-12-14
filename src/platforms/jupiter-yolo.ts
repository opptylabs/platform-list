import { PlatformRaw, ContractRaw } from "../types";
import { platform as jupiterPlatform } from "./jupiter-exchange";

export const platform: PlatformRaw = {
  id: "jupiter-yolo",
  name: "Jupiter YOLO",
  description:
    "Jupiter YOLO, SOL, BTC and ETH markets with 500–1,000× leverage.",
  links: {
    website: "https://jup.ag/yolo",
    discord: "https://discord.gg/jup",
    twitter: "https://x.com/JupiterExchange",
    github: "https://github.com/jup-ag",
  },
  tags: ["perpetuals"],
  parentId: jupiterPlatform.id,
};

export const contracts: ContractRaw[] = [
  { name: "YOLO", address: "yoLovHV5eT4DNPMG2Bu1NLmq8nVygEAPrNT1Rx6vWFA" },
];
