
// Lorsque je clique sur le bouton "réveler"
// je vais chercher mon bouton
let btn = document.getElementById("btn")
// j'ecoute le clic sur le bouton
btn.addEventListener("click", () => {
    // je genere u nbomre aleatoire
    let id = Math.floor((Math.random() * 1025) + 1)

    // j'apdelle l'api avec la bonne url

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
        .then(rep => { return rep.json() })
        .then(data => {
            console.log(data)
            affichePokemon(data)
        })
})




// role : afficher dans la petite carte les infos du pokemon
//Paramtre : pokemon, le pokemon qu'on veut afficher
//retour rien
function affichePokemon(pokemon) {
    // je vais recuperer la petite carte pour la remplir (par sa classe)
    let carte = document.querySelector(".pokemon-card")
    // je construit mon template
    let template = ` <img src="${pokemon.sprites.other.dream_world.front_default}" alt=""/>
            <h2>${pokemon.name}</h2> `
    // je l'envoie dans la carte
    carte.innerHTML = template
}