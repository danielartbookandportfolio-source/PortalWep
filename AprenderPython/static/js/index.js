import { PANEL_DATA } from "./panelData.js";

class PanelCarousel {
    constructor(config) {
        this.data = config.data;
        this.index = 0;

        this.img = document.getElementById("PanelCurrentImage");
        this.title = document.getElementById("panelTitle");
        this.desc = document.getElementById("panelDesc");

        this.btnNext = document.querySelector(".hero-arrow.right");
        this.btnPrev = document.querySelector(".hero-arrow.left");

        this.dotsContainer = document.querySelector(".panel-dots");
        this.dots = [];

        this.timer = null;

        this.createDots();
        this.updatePanel();
        this.startTimer();
        this.bindEvents();
    }

    bindEvents() {
        this.btnNext.addEventListener("click", () => this.next());
        this.btnPrev.addEventListener("click", () => this.prev());
    }

    getCurrent() {
        return this.data[this.index];
    }

    updatePanel() {
        const item = this.getCurrent();

        this.img.src = item.image;
        this.title.textContent = item.title;
        this.desc.textContent = item.desc;

        this.updateDots();
    }

    next() {
        this.index = (this.index + 1) % this.data.length;
        this.updatePanel();
        this.resetTimer();
    }

    prev() {
        this.index = (this.index - 1 + this.data.length) % this.data.length;
        this.updatePanel();
        this.resetTimer();
    }

    goTo(i) {
        if (i < 0 || i >= this.data.length) return;
        this.index = i;
        this.updatePanel();
        this.resetTimer();
    }

    createDots() {
        this.dotsContainer.innerHTML = "";

        this.data.forEach((_, i) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");

            dot.addEventListener("click", () => this.goTo(i));

            this.dotsContainer.appendChild(dot);
        });

        this.dots = this.dotsContainer.querySelectorAll(".dot");
    }

    updateDots() {
        this.dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === this.index);
        });
    }

    startTimer() {
        this.timer = setInterval(() => this.next(), 5000);
    }

    resetTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }
}

const panel = new PanelCarousel({
    data: PANEL_DATA
});