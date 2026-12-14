export default function Image({
  src, alt, visible, width, onAdd, onRemove, onIncrease, onDecrease, canIncrease, canDecrease,
}) {
  return (
    <div className="city-image">
      {visible && (
        <figure className="city-figure">
          <a href="https://budapest.hu/en" aria-label="Офіційний сайт Будапешта">
            <img id="city-image" src={src} alt={alt} width={width} />
          </a>
          <figcaption>
            Фото: <a href="https://commons.wikimedia.org/wiki/File:Danube_panorama_at_dusk_Budapest_2025.jpeg">Furkan Akkurt</a>
            {' · '}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
          </figcaption>
        </figure>
      )}

      <div className="image-toolbar" role="group" aria-label="Керування зображенням">
        <button type="button" onClick={onAdd} disabled={visible}>Додати</button>
        <button type="button" onClick={onIncrease} disabled={!visible || !canIncrease}>Збільшити</button>
        <button type="button" onClick={onDecrease} disabled={!visible || !canDecrease}>Зменшити</button>
        <button className="remove-button" type="button" onClick={onRemove} disabled={!visible}>Видалити</button>
        <p className="image-status" role="status">
          {visible ? `Ширина зображення: ${width} px` : 'Зображення видалено.'}
        </p>
      </div>
    </div>
  );
}
