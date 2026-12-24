const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const pipBtn = document.getElementById('pipBtn');
const audioToggle = document.getElementById('audioToggle');
const screenVideo = document.getElementById('screenVideo');
const standbyScreen = document.getElementById('standbyScreen');
const liveBadge = document.getElementById('liveBadge');
const statusText = document.getElementById('statusText');

let mediaStream = null;

async function startScreenshare() {
  try {
    mediaStream = await navigator.mediaDevices.getDisplayMedia({
      video: { cursor: 'always' },
      audio: audioToggle.checked
    });

    screenVideo.srcObject = mediaStream;
    screenVideo.classList.add('active');
    standbyScreen.style.display = 'none';
    startBtn.style.display = 'none';
    stopBtn.style.display = 'inline-block';
    liveBadge.classList.add('active');
    statusText.textContent = 'Sharing screen (local preview)';

    // Detect when user clicks the browser's built-in "Stop sharing" bar
    const videoTrack = mediaStream.getVideoTracks()[0];
    videoTrack.addEventListener('ended', stopScreenshare);
  } catch (err) {
    statusText.textContent = 'Screenshare cancelled or blocked';
  }
}

function stopScreenshare() {
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }
  screenVideo.srcObject = null;
  screenVideo.classList.remove('active');
  standbyScreen.style.display = 'block';
  startBtn.style.display = 'inline-block';
  stopBtn.style.display = 'none';
  liveBadge.classList.remove('active');
  statusText.textContent = 'Stream ended';
}

async function togglePiP() {
  try {
    if (document.pictureInPictureElement) {
      await document.exitPictureInPicture();
    } else if (screenVideo.srcObject) {
      await screenVideo.requestPictureInPicture();
    }
  } catch (err) {
    console.error('PiP failed:', err);
  }
}

startBtn.addEventListener('click', startScreenshare);
stopBtn.addEventListener('click', stopScreenshare);
pipBtn.addEventListener('click', togglePiP);
