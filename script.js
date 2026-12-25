const audio = document.getElementById("audio");

let songs = [];
let currentIndex = 0;

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");



document.getElementById("fileInput")
.addEventListener("change", function() {

    songs.forEach(song => URL.revokeObjectURL(song.url));

    songs = Array.from(this.files).map(file => ({
        name: file.name.replace(/\.[^/.]+$/, ""),
        url: URL.createObjectURL(file)
    }));

    currentIndex = 0;

    if (songs.length > 0) {
        loadSong(currentIndex);
    }
});


function loadSong(index) {

    currentIndex = index;

    audio.src = songs[index].url;
    title.textContent = songs[index].name;
    artist.textContent = "My Playlist";

    audio.play();
}


function playPause() {

    if (!audio.src) return;

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}


function nextSong() {

    if (songs.length === 0) return;

    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
}


function previousSong() {

    if (songs.length === 0) return;

    currentIndex =
        (currentIndex - 1 + songs.length) % songs.length;

    loadSong(currentIndex);
}


audio.addEventListener("play", function() {
    playBtn.textContent = "⏸";
});

audio.addEventListener("pause", function() {
    playBtn.textContent = "▶";
});


audio.addEventListener("timeupdate", function() {

    if (audio.duration) {
        progress.value =
            (audio.currentTime / audio.duration) * 100;

        document.getElementById("currentTime")
        .textContent = formatTime(audio.currentTime);
    }
});



audio.addEventListener("loadedmetadata", function() {

    document.getElementById("duration")
    .textContent = formatTime(audio.duration);

});



progress.addEventListener("input", function() {

    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});



document.getElementById("volume")
.addEventListener("input", function() {
    audio.volume = this.value;
});


audio.addEventListener("ended", nextSong);



function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");
}
