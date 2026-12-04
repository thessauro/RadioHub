const player = document.getElementById("player");

async function buscar(tag = null) {

    const pesquisa =
        tag ||
        document.getElementById("search").value ||
        "gospel";

    const pais = document.getElementById("pais")
        ? document.getElementById("pais").value
        : "Brazil";

    let url =
        "https://de1.api.radio-browser.info/json/stations/search?" +
        "hidebroken=true" +
        "&limit=50" +
        "&tag=" + encodeURIComponent(pesquisa);

    if (pais) {
        url += "&country=" + encodeURIComponent(pais);
    }

    const resposta = await fetch(url);
    const radios = await resposta.json();

    const stations = document.getElementById("stations");

    stations.innerHTML = "";

    radios.forEach(radio => {

        const card = document.createElement("div");

        card.className = "card";

        card.innerHTML = `
            <h3>${radio.name}</h3>
            <p>${radio.country || "Brasil"}</p>
            <button>Ouvir</button>
        `;

        card.querySelector("button").onclick = () => {

            player.src = radio.url_resolved;

            player.play();

            document.getElementById("playerBar").firstChild.textContent =
                radio.name + " ";
        };

        stations.appendChild(card);
    });
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js");
}

buscar("gospel");
