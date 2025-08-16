document.addEventListener("DOMContentLoaded", () => {
    const songs = document.querySelectorAll(".song-card");

    songs.forEach(song => {
        song.addEventListener("mouseover", () => {
            song.style.transform = "scale(1.05)";
        });

        song.addEventListener("mouseout", () => {
            song.style.transform = "scale(1)";
        });

        song.addEventListener("click", () => {
            alert(`🎶 Playing: ${song.textContent}`);
        });
    });

    // Animate header
    const header = document.querySelector(".header-title");
    if (header) {
        header.innerHTML = header.textContent
            .split("")
            .map((letter, i) => `<span style="animation-delay:${i * 0.05}s">${letter}</span>`)
            .join("");
    }
});
