let menu=document.querySelector('.menu');
let nav=document.querySelector('nav');

menu.addEventListener('mouseenter',()=>{
    nav.classList.add('open');

})
menu.addEventListener('click',()=>{
    nav.classList.remove('open');
})
