document.addEventListener("DOMContentLoaded", function () {
    const text = document.getElementById("text");
    const togele = document.getElementById("togele");
    
    togele.addEventListener('click', function () {
        let theme = document.body.getAttribute("data-theme");
        theme = theme === "dark" ? "light" : "dark";
        
        document.body.setAttribute("data-theme", theme);
        text.textContent = theme === "dark" ? "Light" : "Dark";
    })
})