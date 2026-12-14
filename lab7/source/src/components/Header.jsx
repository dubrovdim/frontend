export default function Header({ name, isHighlighted, onToggle }) {
  return (
    <header className="profile-header">
      <div>
        <p className="course">Лабораторна робота №7 · ІО-41 · Варіант 10</p>
        <h1 id="student-name">
          <button className="name-button" type="button" aria-pressed={isHighlighted} onClick={onToggle}>
            {name}
          </button>
        </h1>
      </div>
      <a className="gallery-link" href="#gallery">До галереї <span aria-hidden="true">↓</span></a>
    </header>
  );
}
