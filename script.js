const audio = document.getElementById("audio");
const lyricsContainer = document.getElementById("lyrics");

let lyrics = [];
let lyricElements = [];

// Load LRC File
fetch("song.lrc")
    .then(response => response.text())
    .then(text => {

        const lines = text.split("\n");

        lines.forEach(line => {

            const match = line.match(/\[(\d+):(\d+\.\d+)\](.*)/);

            if (match) {

                const minutes = parseInt(match[1]);
                const seconds = parseFloat(match[2]);

                lyrics.push({
                    time: minutes * 60 + seconds,
                    text: match[3].trim()
                });

            }

        });

        displayLyrics();

    })
    .catch(err => {
        lyricsContainer.innerHTML = "<p>Unable to load lyrics.</p>";
        console.error(err);
    });

// Display Lyrics
function displayLyrics() {

    lyricsContainer.innerHTML = "";

    lyrics.forEach(item => {

        const p = document.createElement("p");
        p.textContent = item.text;

        lyricsContainer.appendChild(p);

    });

    lyricElements = lyricsContainer.querySelectorAll("p");

}

// Sync Lyrics
audio.addEventListener("timeupdate", () => {

    const currentTime = audio.currentTime;

    for (let i = 0; i < lyrics.length; i++) {

        if (
            currentTime >= lyrics[i].time &&
            (i === lyrics.length - 1 || currentTime < lyrics[i + 1].time)
        ) {

            lyricElements.forEach(line => {
                line.classList.remove("active");
                line.classList.remove("passed");
            });

            for (let j = 0; j < i; j++) {
                lyricElements[j].classList.add("passed");
            }

            lyricElements[i].classList.add("active");

            lyricElements[i].scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            break;
        }

    }

});

// Reset Lyrics
audio.addEventListener("ended", () => {

    lyricElements.forEach(line => {
        line.classList.remove("active");
        line.classList.remove("passed");
    });

    lyricsContainer.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// Seek Support
audio.addEventListener("seeked", () => {

    const currentTime = audio.currentTime;

    lyricElements.forEach(line => {
        line.classList.remove("active");
        line.classList.remove("passed");
    });

    for (let i = 0; i < lyrics.length; i++) {

        if (
            currentTime >= lyrics[i].time &&
            (i === lyrics.length - 1 || currentTime < lyrics[i + 1].time)
        ) {

            for (let j = 0; j < i; j++) {
                lyricElements[j].classList.add("passed");
            }

            lyricElements[i].classList.add("active");

            lyricElements[i].scrollIntoView({
                behavior: "instant",
                block: "center"
            });

            break;
        }

    }

});