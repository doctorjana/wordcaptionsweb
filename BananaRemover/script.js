(() => {
    const slider = document.getElementById("compareSlider");
    if (!slider) return;

    let currentSplit = 50;
    let isDragging = false;

    function setSplit(percent) {
        currentSplit = Math.max(0, Math.min(100, percent));
        slider.style.setProperty("--split", `${currentSplit}%`);
        slider.setAttribute("aria-valuenow", String(Math.round(currentSplit)));
    }

    function updateFromClientX(clientX) {
        const rect = slider.getBoundingClientRect();
        if (rect.width <= 0) return;
        const pct = ((clientX - rect.left) / rect.width) * 100;
        setSplit(pct);
    }

    slider.addEventListener("pointerdown", (event) => {
        isDragging = true;
        slider.setPointerCapture(event.pointerId);
        updateFromClientX(event.clientX);
    });

    slider.addEventListener("pointermove", (event) => {
        if (!isDragging) return;
        updateFromClientX(event.clientX);
    });

    const stopDragging = () => {
        isDragging = false;
    };

    slider.addEventListener("pointerup", stopDragging);
    slider.addEventListener("pointercancel", stopDragging);

    slider.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            setSplit(currentSplit - 5);
        } else if (event.key === "ArrowRight") {
            event.preventDefault();
            setSplit(currentSplit + 5);
        }
    });
})();
