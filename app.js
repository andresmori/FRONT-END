const titulo_musica = document.querySelector('.reproductormusica h1');
const artista = document.querySelector('.reproductormusica p');
const cancion = document.getElementById('cancion');
const botoniniciopausa = document.querySelector('.controles button.reproducirepausar');

const iconoCcontrol = document.getElementById('icono-control');
const progresoo = document.getElementById('progreso');

const atras = document.querySelector('.controles button.atras ');
const adelante = document.querySelector('.controles button.proximo ');
const canciones = [
    {
        titulo: 'Life suck (Trampa remix)',
        nombre: 'MUST DIE!',
        fuente: 'music/LIFES SUCK(TRAMPA REMIX).mp3'
    },
    {
        titulo: 'WHEREVER U GO',
        nombre: 'MUST DIE!, IMANU',
        fuente: 'music/WHEREVER U GO.mp3'
    }
];

let indiceCancionactual = 0;

function actualizarInfomusica() {
    titulo_musica.textContent = canciones[indiceCancionactual].titulo;
    artista.textContent = canciones[indiceCancionactual].nombre;
    cancion.src = canciones[indiceCancionactual].fuente;
    cancion.load();
}

cancion.addEventListener('loademetadata ' , function(){

    progresoo.max = cancion.duration;
    progresoo.value = cancion.currentTime;
    

});
function reproducirepausa() {
    if (cancion.paused){
        reproducircancion();
        
    } else {
        pausarcancion();
        
    }
}

function reproducircancion(){
    cancion.play ( );
    iconoCcontrol.classList.remove('bi-play-fill');
    iconoCcontrol.classList.add('bi-pause-fill');

}function pausarcancion(){
    cancion.pause();
    iconoCcontrol.classList.remove('bi-pause-fill');
    iconoCcontrol.classList.add('bi-play-fill');
}

cancion.addEventListener('timeupdate', function() {
    if (!cancion.paused) {
        progresoo.value = cancion.currentTime;
    }
});

progresoo.addEventListener('input', function(){

    cancion.currentTime = progresoo.value;
});

progresoo.addEventListener('change',function(){

    reproducircancion ();
});

adelante.addEventListener('click', function(){

indiceCancionactual = (indiceCancionactual + 1) %canciones.length;
actualizarInfomusica();
reproducircancion();

});

atras.addEventListener('click', function(){

indiceCancionactual = (indiceCancionactual - 1) %canciones.length;
actualizarInfomusica();
reproducircancion();

});
botoniniciopausa.addEventListener('click', reproducirepausa);


actualizarInfomusica();
