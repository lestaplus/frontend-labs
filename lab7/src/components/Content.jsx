import { Component } from 'react';
import pragueImage from '../assets/prague.jpg';
import Image from './Image';

class Content extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isTitleColorChanged: false,
      isItemColorChanged: false,
      containsImage: false,
      imageWidth: 0,
    };
  }

  changeTitleColor = () => {
    this.setState((prev) => ({
      isTitleColorChanged: !prev.isTitleColorChanged,
    }));
  };

  changeItemColor = () => {
    this.setState((prev) => ({ isItemColorChanged: !prev.isItemColorChanged }));
  };

  addImage = () => {
    if (this.state.containsImage) return;

    this.setState({ containsImage: true, imageWidth: 800 });
  };

  removeImage = () => {
    this.setState({ containsImage: false, imageWidth: 0 });
  };

  increaseImage = () => {
    if (!this.state.containsImage || this.state.imageWidth >= 1500) return;

    this.setState((prev) => ({ imageWidth: prev.imageWidth + 100 }));
  };

  decreaseImage = () => {
    if (!this.state.containsImage || this.state.imageWidth <= 100) return;

    this.setState((prev) => ({ imageWidth: prev.imageWidth - 100 }));
  };

  render() {
    return (
      <div>
        <p className="birthday">
          Дата та місце народження: 19 січня 2007 року, смт. Клавдієво-Тарасове
        </p>
        <p className="education">
          Освіта:
          <br />
          Коцюбинський ліцей №1, смт. Коцюбинське;
          <br />
          Політехнічний ліцей НТУУ "КПІ", м. Київ;
          <br />
          НТУУ "КПІ", м. Київ
        </p>

        <p className="hobby-title">Хобі:</p>
        <ul className="hobby-list">
          <li>Спорт</li>
          <li>Гра на гітарі</li>
          <li>Комп'ютерні ігри</li>
        </ul>

        <p
          className={
            this.state.isTitleColorChanged
              ? 'movies-title dark-green-background white-text-color'
              : 'movies-title'
          }
          onClick={this.changeTitleColor}
        >
          Улюблені фільми:
        </p>
        <ol className="movies-list">
          <li
            className={
              this.state.isItemColorChanged
                ? 'movies-list-item dark-purple-background white-text-color'
                : 'movies-list-item'
            }
            onClick={this.changeItemColor}
          >
            "Втеча з Шоушенка", 1994
          </li>
          <li>"Інтерстеллар", 2014</li>
          <li>"Дюна", 2021</li>
        </ol>

        <div className="favorite-city-container">
          <p className="favorite-city-content">
            Пра́га (чеськ. Praha, нім. Prag, лат. Praga) - столиця та найбільше
            місто Чехії, адміністративний центр Середньочеського краю та Праги
            як окремого регіону, а також двох районів Середньочеського краю
            Прага-Захід та Прага-Схід. Прага розташована в західній частині
            Чехії, в історичній області Богемія.
          </p>
          <Image
            className="favorite-city-img"
            src={pragueImage}
            href="https://praha.eu/"
            alt="столиця Чехії, м. Прага"
            width="800"
          />
        </div>

        <div className="new-image">
          {this.state.containsImage && (
            <Image
              className="favorite-city-img"
              src={pragueImage}
              href="https://praha.eu/"
              alt="столиця Чехії, м. Прага"
              width={this.state.imageWidth}
            />
          )}
        </div>
        <div className="image-buttons">
          <button className="image-btn" onClick={this.addImage}>
            Додати
          </button>
          <button className="image-btn" onClick={this.increaseImage}>
            Збільшити
          </button>
          <button className="image-btn" onClick={this.decreaseImage}>
            Зменшити
          </button>
          <button className="image-btn" onClick={this.removeImage}>
            Видалити
          </button>
        </div>
      </div>
    );
  }
}

export default Content;
