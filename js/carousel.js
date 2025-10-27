

//carousel

//Array storage class
let carouselArr = [];

//class Carousel
class Carousel {
  constructor(image, title, url) {
    this.image = image;
    this.title = title;
    this.url = url;
  }

  static Start(arr) {
    if (!arr || arr.length === 0) {
      throw "Method Start need a Array Variable.";
    }

    Carousel._arr = arr;
    Carousel._sequence = 0;
    Carousel._size = arr.length;
    Carousel.show(); // mostra o primeiro slide imediatamente
    Carousel._interval = setInterval(() => Carousel.Next(), 4000);
  }

  static show() {
    const atual = Carousel._arr[Carousel._sequence];
    const divCarousel = document.getElementById("carousel");
    const divTitle = document.getElementById("carousel-title");

    // Atualiza imagem e título
    divCarousel.style.backgroundImage = `url('img/${atual.image}')`;
    divCarousel.style.backgroundSize = "contain";
    divCarousel.style.backgroundRepeat = "no-repeat";
    divCarousel.style.backgroundPosition = "center";
    divTitle.innerHTML = `<a href="${atual.url}">${atual.title}</a>`;
  }

  static Next() {
    Carousel._sequence++;
    if (Carousel._sequence >= Carousel._size) Carousel._sequence = 0;
    Carousel.show();
  }

  static Prev() {
    Carousel._sequence--;
    if (Carousel._sequence < 0) Carousel._sequence = Carousel._size - 1;
    Carousel.show();
  }

  static resetTimer() {
    clearInterval(Carousel._interval);
    Carousel._interval = setInterval(() => Carousel.Next(), 4000);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const prev = document.getElementById("prev");
  const next = document.getElementById("next");

  prev.addEventListener("click", () => {
    Carousel.Prev();      // mostra imediatamente o anterior
    Carousel.resetTimer(); // reseta o tempo
  });

  next.addEventListener("click", () => {
    Carousel.Next();       // mostra imediatamente o próximo
    Carousel.resetTimer(); // reseta o tempo
  });
});

