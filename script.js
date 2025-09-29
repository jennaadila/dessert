// hamburger menu
const hamburger = document.querySelector("#hamburger");
const menu = document.querySelector(".menu");

hamburger.onclick = () => {
  menu.classList.toggle('active');
}

document.addEventListener('click', function(e) {
  if ((!hamburger.contains(e.target)) && (!menu.contains(e.target))) {
    menu.classList.remove('active')
  }
})

// active section
const sections = document.querySelectorAll('section');
const menuAnchor = document.querySelectorAll('nav .menu a');

window.addEventListener('scroll', () => {
  let current = '';
  // console.log(pageYOffset)
  sections.forEach(section => {
    const sectionTop = section.offsetTop;

    if (pageYOffset > sectionTop) {
      current = section.getAttribute('id');
    }
  })
  // console.log(current);
  menuAnchor.forEach(a => {
    a.classList.remove('active');
    if (a.classList.contains(current)) {
      a.classList.add('active')
    }
  })
})

// search bar
const search = document.querySelector("#search");
const searchBar = document.querySelector(".search-bar");
const search2 = document.querySelector("#search2");
const textInput = document.querySelector(".search-input");
var inputVal;
search.addEventListener("click", () => {
  searchBar.classList.add("active");
  search.classList.add("hidden");
})
function submitX() {
  inputVal = textInput.value;
  console.log(inputVal);
  searchBar.classList.remove("active");
  search.classList.remove("hidden");
  textInput.value = "";
}
search2.addEventListener("click", submitX);
searchBar.addEventListener('keyup', (e) => {
  // console.log(e.key);
  if (e.key == 'Enter') {
    submitX()
  }
})
document.addEventListener('click', function(e) {
  if((!searchBar.contains(e.target)) && (!search.contains(e.target))) {
    searchBar.classList.remove("active");
    search.classList.remove("hidden");
  }
})