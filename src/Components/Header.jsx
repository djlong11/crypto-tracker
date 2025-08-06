import React from 'react';
import styles from './Header.module.css'

const Header = () => {
    return (
        <div className={styles.header}>
            <h1 className={styles.title}>Crypto Tracker</h1>
            <p>Real-time data powered by CoinGecko API</p>
        </div>
    );
};

export default Header
