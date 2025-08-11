'use strict'
function criarImagem(Imagem) {
    const galeria = document.getElementById('galeria')
    const container = document.createElement('div')
    const img = document.createElement('img')
    const nome = document.createElement('nome')

    img.src = Imagem.url
    img.alt = Imagem.nome
    nome.textContent = Imagem.nome
    nome.classList.add('nome')

    galeria.appendChild(img)
    galeria.appendChild(nome)
    galeria.appendChild(container)
}

function carregarImagens (){
    const imagens = [
        {
            nome: 'Griffith',
            url: './img/griffith.webp'
        },
        {
            nome: 'Guts',
            url: './img/guts.jpg'
        },
        {
            nome: 'Kokushibo',
            url: './img/kokushibo.jpg'
        },
        {
            nome: 'Nezuko',
            url: './img/nezuko.jpg'
        },
        {
            nome: 'Puff',
            url: './img/puff.avif'
       },
       {
            nome: 'Rayquaza',
            url: './img/rayquaza.jpeg'
        },
        {
            nome: 'Rengoku',
            url: './img/rengoku.webp'
       },
       {
            nome: 'Sanemi',
            url: './img/sanemi.avif'
        },
        {
            nome: 'Tanjiro',
            url: './img/tanjiro.jpg'
       },
       {
            nome: 'Zenitsu',
            url: './img/zenitsu.png'
        }
    ]
    imagens.forEach(criarImagem)
}

carregarImagens() 