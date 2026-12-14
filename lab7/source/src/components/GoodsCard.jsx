const priceFormat = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export default function GoodsCard({ name, price, photo }) {
  return (
    <article className="goods-card">
      <img className="goods-photo" src={photo} alt={name} loading="lazy" />
      <div className="goods-info">
        <h3>{name}</h3>
        <p className="goods-price">{priceFormat.format(price)} <span>/ кг</span></p>
      </div>
    </article>
  );
}
