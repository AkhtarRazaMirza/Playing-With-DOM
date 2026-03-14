document.addEventListener("DOMContentLoaded", function () {

    const valueType = document.getElementById("value")
    const theme = document.getElementById("theme");
    const btn = document.getElementById("Genrate");
    const container = document.getElementById("container");

    function randomrgb() {

        let min;
        let max;

        if (theme.value === "dark") {
            min = 0;
            max = 155;
        } 
        else if (theme.value === "light") {
            min = 170;
            max = 255;
        } 
        else {
            min = 0;
            max = 255;
        }

        const r = Math.round(Math.random() * (max - min) + min);
        const g = Math.round(Math.random() * (max - min) + min);
        const b = Math.round(Math.random() * (max - min) + min);

        return [ r, g, b ];
    }

    function rgbToHex (r, g, b) {
        return "#" + [r, g, b].map((x) => x.toString(16).padStart(2, "0")).join('')
    }

    function generatePalette() {
        container.innerHTML = ''
        for (let i = 0; i < 3; i++) {
            const [r, g, b] = randomrgb(theme.value)
            let bg
            if (valueType.value === "hex") {
                bg = rgbToHex(r, g, b)
            } else {
                bg = `rgb(${r}, ${g}, ${b})`
            }
            const div = document.createElement("div");
            div.style.background = bg
            div.textContent = bg
            container.appendChild(div)
        }

    }

    btn.addEventListener("click", generatePalette);

});