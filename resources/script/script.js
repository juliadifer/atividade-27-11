async function loadData() {
    const RESPONSE = await fetch (`https://api.tvmaze.com/shows`);
    return await RESPONSE.json();
}
let dados = await loadData()
console.log(dados)

let body = document.querySelector("body")



dados.forEach(serie => {
    body.innerHTML += 
    `
    <div class="outraCaixinha">
    <h1>${serie.name} </h1>
    <h2>${serie.type} </h2>
    <h2>${serie.genres} </h2>
    <h2>${serie.status} </h2>
    <h2>${serie.rating.average} </h2>
    <img src="${serie.image.medium}">
    <p>${serie.summary} </p>
    </div>

    `
});