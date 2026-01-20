const scenes = document.querySelectorAll('.scene');
const music = document.getElementById('music');
let index = 0;

function startExperience() {
  document.getElementById('start').style.display = 'none';
  playSong();
}

function playSong() {
  music.src = scenes[index].dataset.song;
  music.play();
}

function showScene(i) {
  scenes.forEach(s => s.classList.remove('active'));
  scenes[i].classList.add('active');
  playSong();
}

function next() {
  index = (index + 1) % scenes.length;
  showScene(index);
}

function prev() {
  index = (index - 1 + scenes.length) % scenes.length;
  showScene(index);
}