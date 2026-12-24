# TapeXNOME

TapeXNOME is a nine-grid card-battle project for the TapeOut community on X Layer. This public repository contains an independently written, dependency-free rules example, not the live game client, smart contracts, APIs, assets, or production implementation.

## TapeOut ecosystem

The project explores verifiable game logic in the TapeOut ecosystem. BEM and TapeOut circuit-related integrations are ecosystem context, not features implemented by this offline example. The code here deliberately performs no transactions, connects no wallet and promises no rewards.

- Game website: https://xnome.xyz/
- TapeOut: https://tapeout.net/
- Project introduction: https://medium.com/@xnomecards/tapexnome-built-for-the-tapeout-community-35676fe17cc9
- TapeDOG community site: https://tapedog.xyz/

## Nine-grid example

Two players alternate placing cards on a 3×3 board. Each card has four numeric edge values (north, east, south, west). When the newly placed card's value facing an adjacent opposing card is strictly greater than the opposing facing value, the opposing card changes ownership. Equal values do not flip, diagonal cells are ignored, and this simple example does not cascade. When the board fills, the side owning more cells wins.

Run the standalone fixture tests with Node.js:

```sh
node --test rules.test.mjs
```

This repository is a public illustrative example, not a contract or claim of official endorsement. No real funds or player accounts are used.

## 繁體中文

TapeXNOME 是面向 TapeOut 社群的九宮格卡牌對戰項目。本倉庫僅提供重新撰寫、可離線執行的基本規則示例及測試，不包含正式遊戲源碼、商業素材、合約或內部資料。TapeOut 和 BEM 的實際整合狀態以正式公告與可驗證部署為準。
