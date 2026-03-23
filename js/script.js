import { filmesImportados } from "./filmes.js";


let filmes = JSON.parse(localStorage.getItem("filmes")) || filmesImportados;

const favFil = JSON.parse(localStorage.getItem("favoritos")) || []



const ulFilmes = document.getElementById("ul-filmes");



function renderizarLista(){
    ulFilmes.innerHTML = ""
    filmes.forEach((filme) => {
        const li = document.createElement("li");
        li.classList.add("li-filme");
        li.dataset.index = filme.id;
        li.innerHTML = `
            ${filme.titulo} 
            <button class="btnFav">⭐</button>
        `;
    
    
        ulFilmes.appendChild(li);
    })
}
renderizarLista();




ulFilmes.addEventListener("click", (event)=>{
    const btnFav = event.target.closest(".btnFav");
    if(!btnFav)return;

    const liFilme = event.target.closest(".li-filme")
    
    const index = Number(liFilme.dataset.index)
    

    console.log(index);

    if(favFil.some((filme) => filme.id === index)){
        alert("Filme já adicionado aos favoritos")
        return;
    }
    favFil.push(filmes[index])

    localStorage.setItem("favoritos", JSON.stringify(favFil));

    console.log(favFil);

    renderizarFav();
    


    
    

})


const ulFavoritos = document.getElementById("ul-favoritos");


function renderizarFav(){
    ulFavoritos.innerHTML = ""
    favFil.forEach((filme, index) => {
        const li = document.createElement("li");
        li.classList.add("li-fav");
        li.dataset.index = index;
        li.innerHTML = `
            ${filme.titulo} 
            <button class="btnRemover">remover</button>
        `;
    
    
        ulFavoritos.appendChild(li);
    }
);}
renderizarFav();



ulFavoritos.addEventListener("click", (event)=>{
    const btnRemover = event.target.closest(".btnRemover");
    if(!btnRemover)return;

    const liFav = event.target.closest(".li-fav")
    
    const index = Number(liFav.dataset.index)
    

    console.log(index);

    favFil.splice(index, 1)

    localStorage.setItem("favoritos", JSON.stringify(favFil));

    renderizarFav();
    
})


const inputTitulo = document.getElementById("inputTitulo");


const btnAdc = document.getElementById("btnAdc");


btnAdc.addEventListener("click", ()=>{
    filmes.push({
        titulo: inputTitulo.value,
        id: filmes.length
    })

    

    renderizarLista();
    localStorage.setItem("filmes", JSON.stringify(filmes));
    console.log(filmes);
    
    

})