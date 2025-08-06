import { useEffect, useState } from 'react';
import styles from './App.module.css';
import axios from 'axios';
import CryptoTable from './Components/CryptoTable';
import Header from './Components/Header';


function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCoins = async () => {
    try {
      const res = await axios.get(
        "https://api.coingecko.com/api/v3/coins/markets",
        {
          params: {
            vs_currency: "usd",
            order: "market_cap_desc",
            per_page: 50,
            page: 1,
            sparkline: false,
          },
        }
      );
      setCoins(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  };

  useEffect(() => {
    fetchCoins();
  }, []);

  return (
    <div className={styles.container}>
      <Header />
      {loading ? <p>Loading...</p> : <CryptoTable coins={coins} />}
    </div>
  );
}

export default App
