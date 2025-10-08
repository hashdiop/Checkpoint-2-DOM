let body = document.querySelector('body');
let bouton = document.querySelector('button');
let hexa = 'ABCDEF0123456789'
function getNewColor(){
    let color = '#'
    for (let i = 0; i<6 ; i++){
        // EGnerer un indice de chaine 
        let element = Math.floor(Math.random()*hexa.length)
        // saisir l'oindice et aller chercher sa valeur dans la chaine
        color+=hexa[element]
    }
    return color;
}
bouton.addEventListener('click',()=>{
    body.style.backgroundColor= getNewColor();
})