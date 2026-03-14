const container = document.getElementById("container")
async function datafetching() {
    container.innerHTML = '';
    for (let i = 0; i < 9; i++) {
        try {
            const res = await fetch('https://randomuser.me/api/');
            const data = await res.json();
            const { picture } = data.results[0];
            const img = document.createElement("img");
            img.setAttribute("src", picture.medium)
            container.appendChild(img)
        } catch (error) {
            console.log(error);
            console.log('fail');
            
        }
    }
}

datafetching()

const switchBtn = document.getElementById("switch");
switchBtn.addEventListener("click", datafetching)