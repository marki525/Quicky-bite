const jollibeeMenu=document.getElementById("jollibeeMenu")
const jollibeeListing=document.getElementById("jollibeeListing")

const macdoMenu=document.getElementById("macdoMenu")
const macdo=document.getElementById("macdo")

const mangInasalMenu=document.getElementById("mangInasalMenu")
const mangInasal=document.getElementById("mangInasal")

const kfcMenu=document.getElementById("kfcMenu")
const kfc =document.getElementById("kfc")

const kuyaJMenu=document.getElementById("kuyaJMenu")
const kuyaJ=document.getElementById("kuyaJ")

const greenWichMenu=document.getElementById("greenWichMenu")
const greenWich=document.getElementById("greenWich")

const starbucksMenu=document.getElementById("starbucksMenu")
const starbucks=document.getElementById("starbucks")

const banner=document.getElementById("banner")
const shops=document.getElementById("shops")
const header=document.getElementById("header")
const mainMenu=document.getElementById("menu1")
const homeLink=document.getElementById("homeLink")
const titleName=document.getElementById("headerTitle")

function openShopMenu(menu, shopName){
   menu.style.display="block";
   mainMenu.style.display="none";
   titleName.textContent= shopName;
   header.style.position="relative";
   homeLink.addEventListener("click", () => exitShopMenu(menu))
}

function exitShopMenu(menu){
   menu.style.display="none";
   mainMenu.style.display="block";
   titleName.textContent="Quick Bite Shop";
   header.style.position="fixed";
}

jollibeeListing.addEventListener("click", () => openShopMenu(jollibeeMenu, "Jollibee"))
macdo.addEventListener("click", () => openShopMenu(macdoMenu, "Macdonalds"))
mangInasal.addEventListener("click", () => openShopMenu(mangInasalMenu, "Mang Inasal"))
kfc.addEventListener("click", () => openShopMenu(kfcMenu, "KFC"))
kuyaJ.addEventListener("click", () => openShopMenu(kuyaJMenu, "Kuya J"))
greenWich.addEventListener("click", () => openShopMenu(greenWichMenu, "GreenWich"))
starbucks.addEventListener("click", () => openShopMenu(starbucksMenu, "StarBucks"))