const jollibeeMenu=document.getElementById("jollibeeMenu")
const jollibeeListing=document.getElementById("jollibee")

const macdoMenu=document.getElementById("macdoMenu")
const macdo=document.getElementById("macdo")

const mangInasalMenu=document.getElementById("mangInasalMenu")
const mangInasal=document.getElementById("manginasal")

const kfcMenu=document.getElementById("kfcMenu")
const kfc =document.getElementById("kfc")

const kuyaJMenu=document.getElementById("kuyaJMenu")
const kuyaJ=document.getElementById("kuyaj")

const greenWichMenu=document.getElementById("greenWichMenu")
const greenWich=document.getElementById("greenwich")

const starbucksMenu=document.getElementById("starbucksMenu")
const starbucks=document.getElementById("starbucks")

const banner=document.getElementById("banner")
const shops=document.getElementById("shops")
const header=document.getElementById("header")
const mainMenu=document.getElementById("menu1")
const homeLink=document.getElementById("homeLink")
const shopLink=document.getElementById("shopLink")
const titleName=document.getElementById("headerTitle")
const searchBar=document.getElementById("searchBar")
const searchIcon=document.getElementById("searchIcon")
const searchBarContainer=document.getElementById("searchBarContainer")
const cartBtn=document.getElementById("cartBtn")
const cart=document.getElementById("cart")
const cartItems=document.getElementById("cartItems")

let shopsList = [jollibeeListing, macdo, mangInasal, kfc, kuyaJ, greenWich, starbucks]
let menuStatus="main" 

//jollibee menu

const jollyChickenjoy = document.getElementById("jollyChickenjoy")
const jollySpaghetti = document.getElementById("jollySpaghetti")
const jollyBurgerSteak = document.getElementById("jollyBurgerSteak")
const jollyBurgerSteakWithRice = document.getElementById("jollyBurgerSteakWithRice")
const jollyChickenNuggets = document.getElementById("jollyChickenNuggets")
const jollyYumburger = document.getElementById("jollyYumburger")
let jollibeeMenuItems = [
   jollyChickenjoy, jollySpaghetti, jollyBurgerSteak, jollyBurgerSteakWithRice, jollyChickenNuggets, jollyYumburger
]
let jollyItems = [
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Chicken Joy</h2><h3 class="namePriceInCart">P:98</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Spaghetti</h2><h3 class="namePriceInCart">P:72</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
  '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Burger Steak</h2><h3 class="namePriceInCart">P:70</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
  '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Burger Steak With Rice</h2><h3 class="namePriceInCart">P:90</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
  '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Chicken Nuggets</h2><h3 class="namePriceInCart">P:106</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Yumburger</h2><h3 class="namePriceInCart">P:51</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Peach Mango Pie</h2><h3 class="namePriceInCart">P:165</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Coke Float</h2><h3 class="namePriceInCart">P:80</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Sundae</h2><h3 class="namePriceInCart">P:54</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',
 '<div class="item"><div class="itemInfo"><h2 class="namePriceInCart">Jolly Palabok</h2><h3 class="namePriceInCart">P:159</h3></div><div class="count"><h2>count:</h2><h3>1</h3></div><div><button class="btnInCart">+</button><button class="btnInCart">-</button></div></div>',


];//this array is for template of product card
let addedToCart=[];

function openShopMenu(menu, shopName){
   menu.style.display="block";
   mainMenu.style.display="none";
   titleName.textContent= shopName;
   header.style.position="relative";
   menuStatus=shopName;
   
   searchBarContainer.style.display="none";
   homeLink.addEventListener("click", () => exitShopMenu(menu))
}

function exitShopMenu(menu){
   menu.style.display="none";
   mainMenu.style.display="block";
   titleName.textContent="Quick Bite Shop";
   header.style.position="fixed";
   menuStatus="main";
   cart.style.display="none";
   
}

jollibee.addEventListener("click", () => openShopMenu(jollibeeMenu, "Jollibee"))
macdo.addEventListener("click", () => openShopMenu(macdoMenu, "Macdonalds"))
manginasal.addEventListener("click", () => openShopMenu(mangInasalMenu, "Mang Inasal"))
kfc.addEventListener("click", () => openShopMenu(kfcMenu, "KFC"))
kuyaj.addEventListener("click", () => openShopMenu(kuyaJMenu, "Kuya J"))
greenwich.addEventListener("click", () => openShopMenu(greenWichMenu, "GreenWich"))
starbucks.addEventListener("click", () => openShopMenu(starbucksMenu, "StarBucks"))



cartBtn.addEventListener("click", function() {
   console.log(footer)
   cart.style.display = "flex";
   menuStatus = "cart";
   menu1.style.display = "none";
   titleName.textContent = "Cart";
   header.style.position="relative";
   homeLink.addEventListener("click", () => exitShopMenu(cart))

})


searchBar.addEventListener("input", function(){
   const lowerCaseSearch= searchBar.value.toLowerCase();
   console.log(menuStatus)
   if(menuStatus==="main"){
      if(lowerCaseSearch === "jol"){
      macdo.style.display="none";
      mangInasal.style.display="none";
      kfc.style.display="none";
      kuyaJ.style.display="none";
      greenWich.style.display="none";
      starbucks.style.display="none";
   }
   else if(lowerCaseSearch === "mac"){
      jollibeeListing.style.display="none";
      mangInasal.style.display="none";
      kfc.style.display="none";
      kuyaJ.style.display="none";
      greenWich.style.display="none";
      starbucks.style.display="none";
   }
   else if(lowerCaseSearch === "man"){
      jollibeeListing.style.display="none";
      macdo.style.display="none";
      kfc.style.display="none";
      kuyaJ.style.display="none";
      greenWich.style.display="none";
      starbucks.style.display="none";
   }

   else if(lowerCaseSearch === "kfc"){
      jollibeeListing.style.display="none";
      macdo.style.display="none";
      mangInasal.style.display="none";
      kuyaJ.style.display="none";
      greenWich.style.display="none";
      starbucks.style.display="none";
   }
   else if(lowerCaseSearch === "kuya"){
      jollibeeListing.style.display="none";
      macdo.style.display="none";
      mangInasal.style.display="none";
      kfc.style.display="none";
      greenWich.style.display="none";
      starbucks.style.display="none";
   }
   else if(lowerCaseSearch === "green"){
      jollibeeListing.style.display="none";
      macdo.style.display="none";
      mangInasal.style.display="none";
      kfc.style.display="none";
      kuyaJ.style.display="none";
      starbucks.style.display="none";
   }
   else if(lowerCaseSearch === "star"){
      jollibeeListing.style.display="none";
      macdo.style.display="none";
      mangInasal.style.display="none";
      kfc.style.display="none";
      kuyaJ.style.display="none";
      greenWich.style.display="none";
   }
   else{
      jollibeeListing.style.display="block";
      macdo.style.display="block";
      mangInasal.style.display="block";
      kfc.style.display="block";
      kuyaJ.style.display="block";
      greenWich.style.display="block";
      starbucks.style.display="block";
   }
   }
else if(menuStatus==="Jollibee"){

   }
})

function addProductFuncJolly(productId, price){
   console.log("click")
 let product=jollyItems[productId];

 cartItems.insertAdjacentHTML("beforeend", product)
}