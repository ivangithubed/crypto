import { Link } from "react-router-dom";



export const CoinCards = ({ coin }) => {
  return (
    <Link to={`/coin/${coin.id}`} className="coin-card-link">
      <div className="coin-card">
        <div className="coin-header">
          <img src={coin.image} alt={coin.name} className="coin-image" />
          <div>
            <h2>{coin.name}</h2>
            <p className="symbol">{coin.symbol.toUpperCase()}</p>
          </div>
        </div>
        <p>Ціна: ${coin.current_price.toLocaleString()}</p>
        <p
          className={
            coin.price_change_percentage_24h >= 0 ? "positive" : "negative"
          }
        >
          Зміна за 24г: {coin.price_change_percentage_24h.toFixed(2)}%
        </p>
        <p>Ринкова капіталізація: ${coin.market_cap.toLocaleString()}</p>
      </div>
    </Link>
  );
};
