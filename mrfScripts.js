const list = document.querySelector("ul")
const buttonShowAll = document.querySelector(".show-all")
const buttonMapAll = document.querySelector(".map-discount")
const buttonSumAll = document.querySelector(".sum-all")
const buttonFiltAll = document.querySelector(".filter-all")
let myLi = ""


function showAll(productsArray) {
    myLi = ''

    productsArray.forEach(product => {
        myLi +=
            `   
        <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p class="item-price">R$ ${product.price} </p>
        </li>
        `
    })

    list.innerHTML = myLi

}

function MapAllItems() {
    const discount = menuOptions.map(product => ({
        ...product,
        price: product.price * 0.9,

    }));
    showAll(discount)
}


function sumAllItems() {
    const totalValue = menuOptions.reduce((acc, curr) => acc + curr.price, 0)

    list.innerHTML = `   
        <li>
                <p>O valor total dos itens é R$ ${totalValue}</p>
        </li>
        `
}

function veganFilter() {
    const JustVegan = menuOptions.filter(product => product.vegan)

    showAll(JustVegan)

}


buttonShowAll.addEventListener("click", () => showAll(menuOptions))
buttonMapAll.addEventListener("click", MapAllItems)
buttonSumAll.addEventListener("click", sumAllItems)
buttonFiltAll.addEventListener("click", veganFilter)