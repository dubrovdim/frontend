import Content from './components/Content.jsx';
import GoodsCard from './components/GoodsCard.jsx';
import { products } from './products.js';

export default function App() {
  return (
    <main className="layout">
      <Content />
      <section id="gallery" className="gallery" aria-labelledby="gallery-title">
        <header className="gallery-heading">
          <div>
            <p className="section-label">Галерея товарів</p>
            <h2 id="gallery-title">Фруктова крамниця</h2>
          </div>
        </header>
        <ul className="goods-grid">
          {products.map(({ id, name, price, photo }) => (
            <li key={id}>
              <GoodsCard name={name} price={price} photo={photo} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
