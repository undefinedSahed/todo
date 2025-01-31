let nameField = document.getElementById("name")
let categoryField = document.getElementById("category")
let priceField = document.getElementById("price")
let submitBtn = document.getElementById("submit")
let listBookName = document.getElementById("list-bookname")
let listBookCategory = document.getElementById("list-bookcategory")
let listBookPrice = document.getElementById("list-bookprice")


submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let catValue = categoryField.value;
    let priceValue = priceField.value;
    let nameValue = nameField.value;
    
    let listData = document.querySelector(".list-data");

    let newRow = document.createElement("div");
    let listName = document.createElement("h3");
    let listCategory = document.createElement("h3");
    let listPrice = document.createElement("h3");

    // newRow.style.display = "flex"
    // newRow.style.justifyContent = "space-between"

    newRow.classList.add("list-book-data");

    listName.innerText = nameValue;
    listCategory.innerText = catValue;
    listPrice.innerText = priceValue;

    newRow.appendChild(listName);
    newRow.appendChild(listCategory);
    newRow.appendChild(listPrice);
    listData.appendChild(newRow);
})

// https://github.com/sirsahed