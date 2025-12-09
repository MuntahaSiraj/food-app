const humburger = document.getElementById('humburger');
const navmenu = document.getElementById('navmenu');
const closeIcon = document.getElementById('nav-close');

closeIcon.addEventListener("click" , () => {
 navmenu.classList.add('hidden')

})

humburger.addEventListener('click',() => {
navmenu.classList.remove('hidden')
})