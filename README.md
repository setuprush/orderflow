# Setup Rush Order Flow

See who is buying and who is selling, trade by trade. A real-time order flow
terminal for 122 coins on 11 crypto exchanges, free and open source, by
[Setup Rush](https://setuprush.com).

![BTC across all perpetual venues: footprint with session profile and VWAP, order book, book imbalance and time & sales](docs/media/terminal-1440.png)

## Run it

No account, no API key. Node.js 20 or newer.

```bash
git clone https://github.com/setuprush/orderflow.git
cd orderflow
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What you get

- **Footprint** with bid × ask, delta or volume in every candle, stacked
  imbalances, session profile, POC, value area and VWAP
- **Cumulative delta**, spot against perpetuals
- **Resting-liquidity heatmap**: where the walls sit, sampled every second
- **Liquidations**, live and as a heatmap
- **Open interest, funding and basis**
- **Absorption and icebergs**, marked on the chart
- **One order book for all venues**, book imbalance, time and sales
- **3D surfaces** of the same data
- **Alerts, recording, replay**, and export to CSV or PNG

<p>
  <img alt="The terminal on a phone" src="docs/media/terminal-390.png" width="270">
  <img alt="Choosing exchanges" src="docs/media/venue-picker.png" width="520">
</p>

**Exchanges:** Binance, Bybit, OKX, Bitget, Gate, KuCoin, Kraken, HTX,
Hyperliquid, Coinbase, Deribit. Forex works too, with a Finnhub key.

It reads public market data only. It never places trades, holds keys or
connects to an account.

**[Read the guide](docs/GUIDE.md)** for every panel, Docker, settings and
troubleshooting. Contributions are welcome.

## Credits

Built on [Order Flow Tracker](https://github.com/zadescoxp/order-flow-screener)
by [zadescoxp](https://github.com/zadescoxp) (Apache-2.0): its market adapters,
order-flow engine, charts, replay and 3D surfaces. [NOTICE](NOTICE) says what
Setup Rush changed.

Crypto market data is read through [Siebly](https://siebly.io)'s open-source
exchange SDKs ([github.com/sieblyio](https://github.com/sieblyio), MIT). Coin
and exchange logos come from web3icons (MIT). Fonts: Archivo, Big Shoulders
Display and Geist Mono (SIL OFL 1.1).

## License

[Apache License 2.0](LICENSE). See [NOTICE](NOTICE) for attribution. The
Setup Rush name and logo are trademarks of Setup Rush and are not covered by
the license.
