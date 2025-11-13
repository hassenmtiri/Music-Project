let slider = document.getElementById("slider")


async function fetchPeople() {
    console.log("appel de fetchPeople");
    try {
        // Perform the fetch request to get random people (you can replace with an actual rapper API)
        const response = await fetch('https://randomuser.me/api/?results=20'); // Fetch 10 people
        console.log(response);

        // Check if the response is valid
        if (!response.ok) {
            throw new Error('Erreur lors de la récupération des données : ' + response.status);
        }

        // Convert the response to JSON
        const data = await response.json();
        console.log(data)
        peoplefetching(data.results)


        // Display the people and their images
    } catch (error) {
        // Handle any errors
        console.error(error);
    }
}



fetchPeople();
function peoplefetching(data) {
    data.forEach(element => {
        let sliderson = document.createElement("div")
        slider.appendChild(sliderson)
        sliderson.className = "slide"
        sliderson.innerHTML=`
        <img class="imm" src="${element.picture.large}" alt="">
                <h1>${element.name.first}</h1>`

    });
    slider.createElement(div)




}