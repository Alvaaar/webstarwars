// sable.js

// buscamos los elementos del DOM
const sable = document.getElementById('sable');
const btnLuz = document.getElementById('ladoLuz');
const btnOscuro = document.getElementById('ladoOscuro');

// URLs de audio online
const sonidoEncender = "https://actions.google.com/sounds/v1/foley/light_saber_turn_on.ogg";
const sonidoApagar = "https://actions.google.com/sounds/v1/foley/light_saber_turn_off.ogg";
const sonidoSwing  = "https://actions.google.com/sounds/v1/foley/light_saber_swing.ogg";

function reproducir(url) {
    const audio = new Audio(url);
    audio.play();
}

function encenderSable(color) {
    sable.style.height = '200px';
    sable.style.background = color;
    sable.style.boxShadow = `0 0 30px ${color}, 0 0 60px ${color}, 0 0 90px ${color}`;

    reproducir(sonidoEncender);
}

function apagarSable() {
    sable.style.height = '0px';
    sable.style.background = "transparent";
    sable.style.boxShadow = "none";
    reproducir(sonidoApagar);
}

// cuando se pulsa lado luminoso...
btnLuz.addEventListener('click', () => {
    encenderSable("blue");
});

// cuando se pulsa lado oscuro...
btnOscuro.addEventListener('click', () => {
    encenderSable("red");
});

// efecto extra: clic en el sable para sonido de swing
sable.addEventListener('click', () => {
    reproducir(sonidoSwing);
});
