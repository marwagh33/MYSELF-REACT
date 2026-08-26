function Menu() {
  const drinks = [
    ["Midnight Kiss", "Gin, blackberry, lemon, vanilla", "$12"],
    ["Golden Hour", "Whiskey, honey, orange, bitters", "$14"],
    ["Noir Martini", "Vodka, coffee, chocolate, espresso", "$15"],
    ["Velvet Smoke", "Rum, pineapple, lime, cinnamon", "$13"],
    ["Black Pearl", "Tequila, passion fruit, lime", "$14"],
    ["Moonlight", "Gin, elderflower, cucumber, mint", "$12"],
  ];

  return (
    <main className="page">
      <div className="page-header">
        <p>THE NOIR COLLECTION</p>
        <h1>Our Menu</h1>
      </div>

      <section className="menu-section">
        <h2>Signature Cocktails</h2>

        <div className="menu-grid">
          {drinks.map((drink, index) => (
            <div className="menu-item" key={index}>
              <div>
                <h3>{drink[0]}</h3>
                <p>{drink[1]}</p>
              </div>

              <strong>{drink[2]}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Menu;