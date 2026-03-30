import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {

    axios.get('https://localhost:7261/api/MenuItems')
      .then(response => {
        setMenuItems(response.data);
      })
      .catch(error => {
        console.error("Veri çekilirken hata oluştu:", error);
      });
  }, []);

  return (
    <div className="App">

      <header className="header">
        <h1>🍴 Le Chef Restoran</h1>
        <p>En taze malzemelerle hazırlanan imza lezzetler</p>
      </header>

      <main className="menu-container">
        {menuItems.length > 0 ? (
          menuItems.map((item) => (
            <div key={item.id} className="menu-card">
              <img src={`/${item.imageUrl}`} alt={item.name} className="food-img" />
              <div className="card-info">
                <h3>{item.name}</h3>
                <p className="description">{item.description}</p>
                <div className="card-footer">
                  <span className="price">{item.price} TL</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="loading">Menü yükleniyor veya henüz yemek eklenmemiş...</p>
        )}
      </main>
    </div>
  );
}

export default App;