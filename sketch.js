// Pega aquí la URL de tu modelo subido a Teachable Machine (debe terminar en /)
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/TU_ID_AQUI/';

let classifier;
let video;
let flippedVideo;
let label = "Cargando modelo...";
let confidence = 0;

function preload() {
  // coloca el código de precarga aquí
  classifier = ml5.imageClassifier(imageModelURL + 'model.json');
}

function setup() {
  // coloca el código de configuración aquí
  createCanvas(640, 520); // crea un lienzo (canvas) de 640x520 píxeles

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();

  classifyVideo();
}

function draw() {
  // coloca el código de dibujo aquí
  background(27);

  // Dibuja el video en modo espejo
  flippedVideo = ml5.flipImage(video);
  image(flippedVideo, 0, 0);
  flippedVideo.remove();

  // Muestra la etiqueta detectada y el porcentaje de confianza
  fill(255);
  textSize(20);
  textAlign(CENTER, CENTER);
  let porcentaje = (confidence * 100).toFixed(1);
  text(`${label} (${porcentaje}%)`, width / 2, height - 20);
}

// Función para clasificar fotograma por fotograma
function classifyVideo() {
  flippedVideo = ml5.flipImage(video);
  classifier.classify(flippedVideo, gotResult);
  flippedVideo.remove();
}

// Callback que recibe los resultados del modelo
function gotResult(error, results) {
  if (error) {
    console.error(error);
    return;
  }

  label = results[0].label;
  confidence = results[0].confidence;

  classifyVideo();
}

/*
function windowResized() {
  // Actualiza el tamaño del lienzo (canvas) cuando 
  // la ventana cambia de tamaño
  // útil cuando canvas usa windowWidth y windowHeight
  resizeCanvas(windowWidth, windowHeight);
}
*/