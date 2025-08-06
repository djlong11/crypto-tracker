import React from 'react';
import styles from './CryptoTable.module.css';

const CryptoTable = ({ coins }) => {
    return (
        <div>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Coin</th>
                        <th>Price</th>
                        <th>24h Change</th>
                        <th>Market Cap</th>
                    </tr>
                </thead>
                <tbody>
                    {coins.map((coin, index) => (
                        <tr key={coin.id}>
                            <td>{index + 1}</td>
                            <td className={styles.cell}>
                                <img src={coin.image} alt={coin.name} width="20" />
                                {coin.name} ({coin.symbol.toUpperCase()})
                            </td>
                            <td>${coin.current_price.toLocaleString()}</td>
                            <td style={{ color: coin.price_change_percentage_24h >= 0 ? "green" : "red" }}>
                                {coin.price_change_percentage_24h.toFixed(2)}%
                            </td>
                            <td>${coin.market_cap.toLocaleString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default CryptoTable
