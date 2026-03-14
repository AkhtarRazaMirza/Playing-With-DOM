document.addEventListener("DOMContentLoaded", function () {
    const input = document.getElementById("input");
    const addBtn = document.getElementById("add");
    const listContainer = document.getElementById("list-container")

    let lists = []

    addBtn.addEventListener("click", renderList);

    function renderList() {
        let inputText = input.value.trim();
        if (!inputText) return;
        const list = {
            inputText,
            id: Date.now()
        }
        lists.push(list)
        input.value = ""

        const li = document.createElement("li")
        li.setAttribute("id", list.id)
        li.innerHTML = `
                <span>${list.inputText}</span>
                <div>
                    <button>Edit</button>
                    <button>Delete</button>
                </div>
        `
        listContainer.appendChild(li);

        li.addEventListener("click", function (e) {
            if (e.target.tagName === "BUTTON") {
                if (e.target.textContent === "Delete") {
                    lists = lists.filter((l) => l.id !== list.id)
                    li.remove()
                } else {
                    const updatedText = prompt("lets update ...")
                    if (updatedText) {
                        list.inputText = updatedText
                        li.querySelector("span").textContent = updatedText
                    }
                }
            }
        });
    }
})