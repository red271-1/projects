let allBody = document.getElementById("allBody2");
let panier = document.getElementById("panier");
let panierMenu = document.querySelector(".panierMenu");
let iconRemove = document.getElementById("iconRemove");
let scrollTop = document.getElementById("scroll-top");
let scrollTop2 = document.getElementById("scroll-top2");
let scrollTop3 = document.getElementById("scroll-top3");
let scrollTop4 = document.getElementById("scroll-top4");


panier.onclick = (e) =>{
      e.stopPropagation();
  panierMenu.classList.toggle("show");
   allBody.classList.add("blur");
  
    
  } 
   iconRemove.onclick = () =>{
    panierMenu.classList.remove("show");
     allBody.classList.remove("blur");
   
}

allBody.onclick = () =>{
  panierMenu.classList.remove("show");
  allBody.classList.remove("blur");
    
};

scrollTop.style.opacity = 0;
scrollTop.style.pointerEvents = "none";

window.addEventListener('scroll', () => {
    if (window.scrollY > 900) {
        scrollTop.style.opacity = 1;
        scrollTop.style.pointerEvents = "all";
    } else {
        scrollTop.style.opacity = 0;
        scrollTop.style.pointerEvents = "none";
    }
});

scrollTop.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

scrollTop.onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

//navbar blur
window.addEventListener('scroll', function() {
    const header = document.querySelector('.parentNavBar');
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    }else{
        header.classList.remove('scrolled');
    }
});

  const scrollIndicator = document.getElementById('scrollIndicator');

        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const documentHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const scrollPercent = (scrollTop / documentHeight) * 100;

            scrollIndicator.style.width = `${scrollPercent}%`;
        });



//partie compteur panier :
let articleCount = 0;
const panierLogo = document.getElementById("panier");
const allButtons = document.querySelectorAll('.btn-add-to-cart');
let containerPanier = document.getElementById("containerPanier");

articleCount = localStorage.getItem("count") || 0; // Hna kayjib data li kayn f sessionStorage w kay7taha f articleCount, w ila makan walu kay7taha f articleCount b 0.
containerPanier.innerHTML = localStorage.getItem("panier") || ""; // Hna kayjib data li kayn f sessionStorage w kay7taha f containerPanier, w ila makan walu kay7taha f containerPanier b string khawi "".



if (articleCount > 0) {
    let badge = document.createElement('span');
    badge.className = 'badge-count';
    badge.textContent = articleCount;
    panierLogo.appendChild(badge);
}



allButtons.forEach((button) =>{
    button.onclick = () => {
        // had function closest katgol : l JS chefti had button li tcklika 3lih jibli ri lcards li parent dyalo f HTML 
        const productCard = button.closest('.product-card');

        //  Hna bdelna "document" b "productCard" bash y-jib gha data dial les cards
        const imgSrc = productCard.querySelector('.product-img').src;
        const productName = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;

        containerPanier.innerHTML += `
            <div class ="containerJs">
              <div class="panier-item"> 
                <div class="imagepanier1">
                    <img src="${imgSrc}" class="panier-img">
                </div>
                <div class="namepanier1">
                    Nom Article : <b>${productName}</b> 
                </div>
                <div class="pricepanier1">
                    Price Article: <b>${productPrice}</b>
                </div>
                <div class="buttonPanier">
                    <button class="btnPanier1">Commander</button>
                    <button onclick="retirerDuPanier(this)" id="btnRetirer" class="btnPanier2">Retirer</button>
                </div>
                <br> </div>
            </div>    
                
               `;
        alert("Product successfully added to the cart");
       
        localStorage.setItem("panier", containerPanier.innerHTML); // Hna kay7t containerPanier.innerHTML f localStorage b key smitha "panier", w hna kay7t data li kayn f containerPanier li hiya les produits li tzedo f panier m3a kol click 3la button "Add to cart".

        articleCount++;
        localStorage.setItem("count", articleCount);

        let badge = panierLogo.querySelector('.badge-count');//programme kaychercher f lpanierLogo wach kayn chi span li smiytou badge-count (w par defauts f lwl makan walu yaeni null)
        if (badge == null) {
            badge = document.createElement('span'); //la création d'un élément <span> wnkhezznoh f variable badge
            badge.className = 'badge-count' //dak span li howa badge n3tiweh smiya dyal class smitha badge-count
            panierLogo.appendChild(badge); // كيلصقو لداخل ديريكت مع الأيقونة
        }
        // Hna kay7t articleCount f localStorage b key smitha "count", w hna kay7t data li kayn f articleCount li hiya le nombre de produits li tzedo f panier m3a kol click 3la button "Add to cart".

        // 3. كنحطو الرقم وسط الـ badge
        badge.textContent = articleCount; // bhala dkhlti ldik span li smitha badge-count w3tiha text li howa articleCount li kaytbadal m3a kol click 3la button (Add to cart)



};
});

//manich fahmhaaa !!!! khassha char7

function retirerDuPanier(button) {
    // 1. `button.closest('.panier-item')` kat-ched direct l-card l-khassa b had l-produit li tclika fih
    const itemToRemove = button.closest('.panier-item');
    itemToRemove.remove();// Hna kay7ed l-card mn panier f HTML

    // 2. Naqṣo 1 mn l-badge taba3 l-count
    if(articleCount > 0){
        articleCount--;// Hna kaynaqso 1 mn articleCount li howa le nombre de produits li kayn f panier
        localStorage.setItem("count", articleCount);// Hna kay7t articleCount f localStorage b key smitha "count", w hna kay7t data li kayn f articleCount li hiya le nombre de produits li kayn f panier m3a kol click 3la button "Retirer".


        let badge = panierLogo.querySelector('.badge-count');
        if (badge) {
            badge.textContent = articleCount;
            if (articleCount === 0) badge.remove(); // Ila rje3 0 hiyyed l-badge
        }
    }

    // 3. Update dyal localStorage b html jdid
    localStorage.setItem("panier", containerPanier.innerHTML);
}


// burger corrigé
const button1 = document.getElementById("burger-on");
const button0 = document.getElementById("burger-off");
const links = document.querySelector(".menu");

if (button1 && button0 && links) {
    button1.addEventListener("click", () => {
        links.classList.add("active");
    });

    button0.addEventListener("click", () => {
        links.classList.remove("active");
    });
}