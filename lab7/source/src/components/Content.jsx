import { Component } from 'react';
import Header from './Header.jsx';
import Image from './Image.jsx';
import cityPhoto from '../assets/budapest.jpg';

const initialWidth = 720;
const minWidth = 160;
const maxWidth = 1440;
const step = 80;

export default class Content extends Component {
  state = {
    nameHighlighted: false,
    birthHighlighted: false,
    imageVisible: true,
    imageWidth: initialWidth,
  };

  toggleName = () => {
    this.setState(({ nameHighlighted }) => ({ nameHighlighted: !nameHighlighted }));
  };

  toggleBirth = () => {
    this.setState(({ birthHighlighted }) => ({ birthHighlighted: !birthHighlighted }));
  };

  addImage = () => {
    this.setState({ imageVisible: true, imageWidth: initialWidth });
  };

  removeImage = () => {
    this.setState({ imageVisible: false });
  };

  resizeImage = (delta) => {
    this.setState(({ imageWidth }) => ({
      imageWidth: Math.max(minWidth, Math.min(maxWidth, imageWidth + delta)),
    }));
  };

  render() {
    const { nameHighlighted, birthHighlighted, imageVisible, imageWidth } = this.state;

    return (
      <>
        <Header name="Дубров Дмитро Олександрович" isHighlighted={nameHighlighted} onToggle={this.toggleName} />

        <section className="panel profile" aria-labelledby="profile-title">
          <h2 id="profile-title">Про мене</h2>
          <button className="birth-button birth-info" type="button" aria-pressed={birthHighlighted} onClick={this.toggleBirth}>
            Дата й місце народження: <time dateTime="2007-09-28">28.09.2007</time>, м. Кривий Ріг.
          </button>
          <p className="education">Освіта: КГ №104, КПІ.</p>
          <div className="interests">
            <section>
              <h3>Хобі</h3>
              <ul>
                <li>Катання на ковзанах</li>
                <li>Комп’ютерні ігри</li>
                <li>Програмування</li>
              </ul>
            </section>
            <section>
              <h3>Улюблені фільми</h3>
              <ol>
                <li>Острів проклятих</li>
                <li>Джанго вільний</li>
                <li>Соціальна мережа</li>
              </ol>
            </section>
          </div>
        </section>

        <section id="city" className="panel city" aria-labelledby="city-title">
          <h2 id="city-title">Будапешт</h2>
          <p className="city-description">З міст, у яких я бував, мені найбільше сподобався Будапешт. Історичні будівлі вздовж Дунаю створюють особливу атмосферу, а ввечері підсвічений парламент добре видно з протилежного берега.</p>
          <Image
            src={cityPhoto}
            alt="Підсвічений парламент Будапешта на березі Дунаю"
            visible={imageVisible}
            width={imageWidth}
            onAdd={this.addImage}
            onRemove={this.removeImage}
            onIncrease={() => this.resizeImage(step)}
            onDecrease={() => this.resizeImage(-step)}
            canIncrease={imageWidth < maxWidth}
            canDecrease={imageWidth > minWidth}
          />
        </section>
      </>
    );
  }
}
