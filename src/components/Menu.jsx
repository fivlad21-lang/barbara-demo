const menu = [
  {
    title: 'Coffee',
    items: [
      { name: 'Espresso', price: '3.50 лв', desc: 'Single origin, bright and floral' },
      { name: 'Flat White', price: '4.80 лв', desc: 'Ristretto, velvety microfoam' },
      { name: 'Cold Brew', price: '5.50 лв', desc: '18-hour steep, served over ice' },
    ],
  },
  {
    title: 'Brunch',
    items: [
      { name: 'Eggs Benedict', price: '14.00 лв', desc: 'Hollandaise, sourdough, prosciutto' },
      { name: 'Shakshuka', price: '13.50 лв', desc: 'Spiced tomato, feta, warm pita' },
      { name: 'Avocado Toast', price: '12.50 лв', desc: 'Ricotta, heirloom tomato, chilli oil' },
    ],
  },
  {
    title: 'Cocktails',
    items: [
      { name: 'Mediterranean Spritz', price: '11.00 лв', desc: 'Prosecco, blood orange, rosemary' },
      { name: 'Barbara Negroni', price: '13.00 лв', desc: 'Aged gin, vermouth, Campari' },
      { name: 'Golden Hour', price: '11.50 лв', desc: 'Rum, turmeric, honey, ginger' },
    ],
  },
];

export function Menu() {
  return (
    <section id="menu">
      <div className="container">
        <p className="section-label fade-up">Signature Menu</p>
        <h2 className="section-title fade-up stagger-1">Seasonal favourites.</h2>
        <p className="menu-intro fade-up stagger-2">
          A curated selection from our full menu — honest plates, thoughtful drinks, nothing excessive.
        </p>

        <div className="menu-grid fade-up stagger-3">
          {menu.map((col) => (
            <div className="menu-col" key={col.title}>
              <h3 className="menu-col-title">{col.title}</h3>
              {col.items.map((item) => (
                <div className="menu-item" key={item.name}>
                  <div className="menu-item-top">
                    <span className="menu-item-name">{item.name}</span>
                    <span className="menu-item-price">{item.price}</span>
                  </div>
                  <p className="menu-item-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <p className="menu-note fade-up">Full menu available in-house. Prices in BGN.</p>
      </div>
    </section>
  );
}
