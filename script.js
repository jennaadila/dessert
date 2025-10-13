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

document.addEventListener("DOMContentLoaded", () => {
  const menuStorageKey = "menuData";
  let menuList = loadMenuFromLocal();
  function loadMenuFromLocal() {
    const storedMenu = localStorage.getItem(menuStorageKey);
    return [
      {
        id: 1, 
        name: "Cupcake", 
        image: "image/cupcake.png", 
        desc: "Lorem ipsum dolor sit amet",
        price: 25000,
        quantity: 0
      },
      {
        id: 2, 
        name: "Chocolate Cupcake", 
        image: "image/choco-cupcake.png", 
        desc: "Lorem ipsum dolor sit amet",
        price: 25000,
        quantity: 0
      },
      {
        id: 3, 
        name: "Pudding", 
        image: "image/pudding.webp", 
        desc: "Lorem ipsum dolor sit amet",
        price: 25000,
        quantity: 0
      },
      {
        id: 4, 
        name: "Macaron", 
        image: "image/macaron.png", 
        desc: "Lorem ipsum dolor sit amet",
        price: 25000,
        quantity: 0
      },
    ]
  }
  function saveMenutoLocalStorage() {
    localStorage.setItem(menuStorageKey, JSON.stringify(menuList));
  }
  const menuBox = document.getElementById("menu-box");
  function renderMenu(itemsToRender = menuList) {
    menuBox.innerHTML="";
    itemsToRender.forEach((item) => {
      const menuCard = document.createElement("div");
      menuCard.classList.add("menu-card");
      menuCard.innerHTML = `
      <img src=${item.image} />
      <h2>${item.name}</h2>
      <p>${item.desc}</p>
      <p class="price-display">IDR ${item.price}</p>
      <button class="button add-cart-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}">Add to Cart</button>
      `;
      menuBox.appendChild(menuCard);
    })
  }
  function addToCart(item) {
    // let cart = JSON.parse(localStorage.getItem(menuStorageKey));
    let cart = loadMenuFromLocal();
    const existing = cart.find(i => id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(item);
    }
    localStorage.setItem(menuStorageKey, JSON.stringify(cart));
    console.log(cart);
  }
  renderMenu();
  document.querySelectorAll(".add-cart-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = {
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        quantity: 1
      };
      addToCart(item);
    })
  });
  
})
