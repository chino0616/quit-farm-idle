# 離職去種田

離職之後去種田的放置遊戲。台灣當季蔬菜，立體六角農場，半年開一次播種會議。加入產銷班以後，可以租農會的加工室，把菜做成加工品，接農會的訂單。打開網頁就能玩。

https://chino0616.github.io/quit-farm-idle/

| 檔案 | 內容 |
|---|---|
| `js/core.js` | 規則和數值，要調平衡改這裡 |
| `js/art.js` | 分頁裡作物、設備、店、動物的圖示，用程式畫（SVG） |
| `js/world.js` | 立體六角農場，全部用程式畫 |
| `js/music.js` | 音樂和環境音，即時合成 |
| `js/ui.js` | 畫面和操作 |
| `js/three.js` | [three.js](https://threejs.org) 0.170，MIT 授權 |

改版時，`core.js` 的 `VER`、`index.html` 裡的 `?v=` 和 `sw.js` 的版號要一起換，玩家才拿得到新版。
