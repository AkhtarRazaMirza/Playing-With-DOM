const div = document.getElementById("card")
async function datafetching() {
    div.innerHTML = '';
    try {
        const res = await fetch('https://randomuser.me/api/');
        const data = await res.json();
        console.log(data.results[0]);
        showUser(data)
    } catch (error) {
        console.log(error);
    }
}

function showUser(data) {
    const user = data.results[0]
    const {picture, name, location, dob, gender, email, phone} = user;
    div.innerHTML = `
            <img src=${picture.medium} alt="">
                <h1>${name.title} ${name.first} ${name.last}</h1>
                <p>age: ${dob.age}</p>
                <p>gender: ${gender}</p>
                <p>${location.timezone.description}</p>
                <p>email: ${email}</p>
                <p>phone: ${phone}</p>
    `

}

datafetching()

const next = document.getElementById("next");
next.addEventListener("click", datafetching)