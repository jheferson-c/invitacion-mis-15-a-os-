// PERSONALIZA este bloque: fecha con zona horaria, canciones y texto para la celebración.
// Ejemplo de fecha: 2027-06-12T19:00:00-04:00 (ajusta el desfase UTC a tu ciudad).
const eventDate = '2027-06-12T19:00:00-04:00';

// Agrega MP3 locales a assets/audio/ y añade más objetos para activar anterior/siguiente.
const tracks = [
  { title: 'Un sueño por cumplir', artist: 'Mi canción especial · Artista', src: './assets/audio/cancion.mp3' },
];

const audio = document.querySelector('[data-audio]');
const playButton = document.querySelector('[data-play]');
const playIcon = playButton?.querySelector('span');
const playerStatus = document.querySelector('[data-player-status]');
const trackTitle = document.querySelector('[data-track-title]');
const trackArtist = document.querySelector('[data-track-artist]');
const progressBar = document.querySelector('[data-progress]');
let trackIndex = 0;
let audioReady = false;

function showTrack(index) {
  const track = tracks[index];
  if (!track || !audio) return;
  audio.pause();
  audio.src = track.src;
  audio.load();
  audioReady = false;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  playIcon.textContent = '▶';
  playButton.setAttribute('aria-label', 'Reproducir canción');
  progressBar.style.inlineSize = '0%';
  playerStatus.textContent = 'Agrega tu MP3 en assets/audio/ para escucharla aquí.';
}

audio?.addEventListener('canplay', () => {
  audioReady = true;
  playerStatus.textContent = 'Canción lista para acompañar este momento.';
});

audio?.addEventListener('error', () => {
  audioReady = false;
  playIcon.textContent = '▶';
  playButton.setAttribute('aria-label', 'Reproducir canción');
  playerStatus.textContent = 'Aún no hay audio. Agrega tu MP3 a assets/audio/cancion.mp3.';
});

audio?.addEventListener('play', () => {
  playIcon.textContent = 'Ⅱ';
  playButton.setAttribute('aria-label', 'Pausar canción');
  playerStatus.textContent = 'Reproduciendo ahora';
});

audio?.addEventListener('pause', () => {
  playIcon.textContent = '▶';
  playButton.setAttribute('aria-label', 'Reproducir canción');
  if (audioReady) playerStatus.textContent = 'Canción en pausa';
});

audio?.addEventListener('timeupdate', () => {
  const percent = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  progressBar.style.inlineSize = `${percent}%`;
});

audio?.addEventListener('ended', () => {
  if (tracks.length > 1) {
    trackIndex = (trackIndex + 1) % tracks.length;
    showTrack(trackIndex);
    audio.play().catch(() => {});
  } else {
    progressBar.style.inlineSize = '0%';
  }
});

playButton?.addEventListener('click', async () => {
  if (!audioReady) {
    playerStatus.textContent = 'Agrega tu MP3 a assets/audio/cancion.mp3 para reproducir la canción.';
    return;
  }
  if (audio.paused) {
    try {
      await audio.play();
    } catch {
      playerStatus.textContent = 'No se pudo iniciar el audio. Toca reproducir para intentarlo otra vez.';
    }
  } else {
    audio.pause();
  }
});

document.querySelector('[data-favorite]')?.addEventListener('click', (event) => {
  const button = event.currentTarget;
  const isFavorite = button.getAttribute('aria-pressed') === 'true';
  button.setAttribute('aria-pressed', String(!isFavorite));
  button.setAttribute('aria-label', isFavorite ? 'Marcar canción como favorita' : 'Quitar canción de favoritas');
  button.querySelector('span').textContent = isFavorite ? '♡' : '♥';
});

function changeTrack(direction) {
  if (tracks.length < 2) {
    if (audioReady) audio.currentTime = 0;
    playerStatus.textContent = tracks.length < 2
      ? 'Añade otra canción al arreglo tracks de script.js para cambiar de pista.'
      : playerStatus.textContent;
    return;
  }
  const shouldResume = audioReady && !audio.paused;
  trackIndex = (trackIndex + direction + tracks.length) % tracks.length;
  showTrack(trackIndex);
  if (shouldResume) {
    audio.addEventListener('canplay', () => audio.play().catch(() => {}), { once: true });
  }
}

document.querySelector('[data-previous]')?.addEventListener('click', () => changeTrack(-1));
document.querySelector('[data-next]')?.addEventListener('click', () => changeTrack(1));
showTrack(trackIndex);

// Actualiza el contador cada segundo. El formato ISO de eventDate debe incluir zona horaria.
const countdownTargets = {
  days: document.querySelector('[data-days]'),
  hours: document.querySelector('[data-hours]'),
  minutes: document.querySelector('[data-minutes]'),
  seconds: document.querySelector('[data-seconds]'),
};
const countdownMessage = document.querySelector('[data-countdown-message]');
const parsedEventDate = new Date(eventDate);

function updateCountdown() {
  if (Number.isNaN(parsedEventDate.getTime())) {
    countdownMessage.textContent = 'Revisa el formato de la fecha del evento en script.js.';
    return;
  }

  const remaining = parsedEventDate.getTime() - Date.now();
  if (remaining <= 0) {
    countdownTargets.days.textContent = '000';
    countdownTargets.hours.textContent = '00';
    countdownTargets.minutes.textContent = '00';
    countdownTargets.seconds.textContent = '00';
    countdownMessage.textContent = '¡Llegó el gran día! Gracias por celebrar conmigo.';
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  countdownTargets.days.textContent = String(Math.floor(totalSeconds / 86400)).padStart(3, '0');
  countdownTargets.hours.textContent = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0');
  countdownTargets.minutes.textContent = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  countdownTargets.seconds.textContent = String(totalSeconds % 60).padStart(2, '0');
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

// La fecha visible usa el idioma español y el huso horario definido en eventDate.
const eventDateLabel = document.querySelector('[data-event-date-label]');
const eventDateText = document.querySelector('[data-event-date-text]');
if (!Number.isNaN(parsedEventDate.getTime())) {
  const visibleDate = new Intl.DateTimeFormat('es', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${eventDate.slice(0, 10)}T12:00:00Z`));
  if (eventDateLabel) {
    eventDateLabel.textContent = new Intl.DateTimeFormat('es', {
      day: '2-digit', month: 'long', timeZone: 'UTC',
    }).format(new Date(`${eventDate.slice(0, 10)}T12:00:00Z`)).replace(' de ', ' · ').toUpperCase();
    eventDateLabel.textContent += ` · ${new Date(`${eventDate.slice(0, 10)}T12:00:00Z`).getUTCFullYear()}`;
  }
  if (eventDateText) eventDateText.textContent = visibleDate.charAt(0).toLocaleUpperCase('es') + visibleDate.slice(1);
}
