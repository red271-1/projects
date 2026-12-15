// dom
const button1 = document.getElementById("burger-on")
const button0 = document.getElementById("burger-off")

const links = document.querySelector(".links-side")

button1.addEventListener("click", () => {
    links.classList.add("active")
})

button0.addEventListener("click", () => {
    links.classList.remove("active")
})

// ===== PANIER (cart) =====
// Meme logique que sur la page d'accueil (main1.js), pour garder le panier
// synchronise (via localStorage) sur toutes les pages : about, contact, builder.
let allBody = document.getElementById("allBody");
let panier = document.getElementById("panier");
let panierMenu = document.querySelector(".panierMenu");
let iconRemove = document.getElementById("iconRemove");
let containerPanier = document.getElementById("containerPanier");
let articleCount = localStorage.getItem("count") || 0;

if (containerPanier) {
    containerPanier.innerHTML = localStorage.getItem("panier") || "";
}

if (panier) {
    panier.onclick = (e) => {
        e.stopPropagation();
        panierMenu.classList.toggle("show");
        if (allBody) allBody.classList.add("blur");
    };
}

if (iconRemove) {
    iconRemove.onclick = () => {
        panierMenu.classList.remove("show");
        if (allBody) allBody.classList.remove("blur");
    };
}

if (allBody) {
    allBody.onclick = () => {
        panierMenu.classList.remove("show");
        allBody.classList.remove("blur");
    };
}

if (articleCount > 0 && panier) {
    let badge = document.createElement('span');
    badge.className = 'badge-count';
    badge.textContent = articleCount;
    panier.appendChild(badge);
}

function retirerDuPanier(button) {
    const itemToRemove = button.closest('.panier-item');
    itemToRemove.remove();

    if (articleCount > 0) {
        articleCount--;
        localStorage.setItem("count", articleCount);

        let badge = panier.querySelector('.badge-count');
        if (badge) {
            badge.textContent = articleCount;
            if (articleCount === 0) badge.remove();
        }
    }

    localStorage.setItem("panier", containerPanier.innerHTML);
}


// // navbar logic

// // main1
// let allBody = document.getElementById("allBody");
// let panier = document.getElementById("panier");
// let panierMenu = document.querySelector(".panierMenu");
// let iconRemove = document.getElementById("iconRemove");

// // main2
// // let allBody = document.getElementById("allBody2");

// // logic
// panier.onclick = (e) =>{
//       e.stopPropagation();
//   panierMenu.classList.toggle("show");
//    allBody.classList.add("blur");


//   } 
//    iconRemove.onclick = () =>{
//     panierMenu.classList.remove("show");
//      allBody.classList.remove("blur");

// }

// allBody.onclick = () =>{
//   panierMenu.classList.remove("show");
//   allBody.classList.remove("blur");

// };

// builder pc logic
let selectors = document.querySelectorAll(".choices")
let total_price = document.querySelector(".summary-total")
let summary_items = document.querySelectorAll(".summary-item")

function updateTotal() {
    let total = 0

    selectors.forEach(selector => {
        // type et loption selectionne  (et price et value=name) de option

        let type = selector.getAttribute("data-type")
        let selected_option = selector.options[selector.selectedIndex]
        let name = selected_option.getAttribute("value")
        let price = parseFloat(selected_option.getAttribute("data-price")) || 0
        // quantity
        let quantity = 1

        const quantity_element = selector.nextElementSibling

        if(quantity_element && quantity_element.classList.contains("quantity")){
            quantity = parseInt(quantity_element.value)
        }

        let price_quantity = price * quantity;
        total += price_quantity


        // we need to get the same datatype in the list in the summary so we can copy the value and the price to that 
        summary_items.forEach(summary_item => {
            let data_type = summary_item.getAttribute("data-type")
            let price_show = summary_item.querySelector(".content")
            let name_content = summary_item.querySelector(".name_")
            if (data_type === type) {
                if (name !== "") {
                    name_content.textContent = quantity > 1 ?`${name} (x${quantity})`: name
                    price_show.textContent = price_quantity.toFixed(2) + " MAD"
                }
                else {
                    name_content.textContent = "-"
                    price_show.textContent = "0"
                }

            }

            
        })



    });
    if (total_price) {
        total_price.textContent = total.toFixed(2)
    }

}

selectors.forEach(selector => {
    selector.addEventListener('change', updateTotal)
})
selectors.forEach(selector => {
    const next = selector.nextElementSibling;
    if (next && next.classList.contains("quantity")) {
        next.addEventListener('change', updateTotal);
    }
});
updateTotal();

// ===== Ajouter la configuration (build) choisie au panier =====
const addBuildBtn = document.getElementById("addBuildToCart");

function getBuildParts() {
    // recupere chaque composant choisi (nom + prix*quantite), en ignorant ceux non selectionnes
    let parts = [];
    let total = 0;

    selectors.forEach(selector => {
        let selected_option = selector.options[selector.selectedIndex];
        let name = selected_option.getAttribute("value");
        let price = parseFloat(selected_option.getAttribute("data-price")) || 0;

        let quantity = 1;
        const quantity_element = selector.nextElementSibling;
        if (quantity_element && quantity_element.classList.contains("quantity")) {
            quantity = parseInt(quantity_element.value);
        }

        if (name && name !== "") {
            let price_quantity = price * quantity;
            total += price_quantity;
            parts.push({
                type: selector.getAttribute("data-type"),
                name: name,
                quantity: quantity,
                price: price_quantity
            });
        }
    });

    return { parts, total };
}

if (addBuildBtn) {
    addBuildBtn.addEventListener("click", () => {
        const { parts, total } = getBuildParts();

        if (parts.length === 0) {
            alert("Veuillez selectionner au moins un composant avant d'ajouter la configuration au panier.");
            return;
        }

        // texte recapitulatif des composants choisis
        let detailsText = parts
            .map(p => p.quantity > 1 ? `${p.type}: ${p.name} (x${p.quantity})` : `${p.type}: ${p.name}`)
            .join(" | ");

        let buildItem = `
        <div class="panier-item">
            <div class="panier-img"><i class="fa-solid fa-desktop" style="font-size:2rem;color:white;"></i></div>
            <div class="namepanier1"><b>PC Sur Mesure</b><br>${detailsText}</div>
            <div class="pricepanier1"><b>Total</b><br>${total.toFixed(2)} MAD</div>
            <div class="buttonPanier">
                <button class="btnPanier2" onclick="retirerDuPanier(this)">Retirer</button>
            </div>
        </div>`;

        // on ajoute la config au contenu deja present dans le panier
        if (containerPanier) {
            containerPanier.innerHTML += buildItem;
            localStorage.setItem("panier", containerPanier.innerHTML);
        }

        // on incremente le compteur (1 build = 1 article dans le panier)
        articleCount = (parseInt(articleCount) || 0) + 1;
        localStorage.setItem("count", articleCount);

        if (panier) {
            let badge = panier.querySelector('.badge-count');
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'badge-count';
                panier.appendChild(badge);
            }
            badge.textContent = articleCount;
        }

        // on ouvre le panier pour montrer que la config a bien ete ajoutee
        if (panierMenu) {
            panierMenu.classList.add("show");
            if (allBody) allBody.classList.add("blur");
        }
    });
}