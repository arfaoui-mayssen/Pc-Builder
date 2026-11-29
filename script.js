let buttons = document.querySelectorAll(".add");
let chosen = document.getElementById("chosen");
let chosenct = document.getElementById("chosenct");

let selected = JSON.parse(localStorage.getItem("selected")) || [];


function showBuild() {
    if (chosen) {
        chosen.innerHTML = "";
        selected.forEach(function(item) {
            let li = document.createElement("li");
            li.textContent = item;
            chosen.appendChild(li);
        });
    }
    if (chosenct) {
        chosenct.textContent = selected.length + " selected";
    }
    let list = document.getElementById("list");
    let total = document.getElementById("total");

    if (list) {
        list.innerHTML = "";

        if (selected.length === 0) {
            list.innerHTML = "<li>No components selected yet.</li>";
        }

        selected.forEach(function(item) {
            let li = document.createElement("li");
            li.textContent = item;
            list.appendChild(li);
        });
    }
    if (total) {
        total.textContent = selected.length + " components selected";
    }
}

buttons.forEach(function(button) {
    let name = button.parentElement.querySelector("h3").textContent;
    if (selected.indexOf(name) !== -1) {
        button.textContent = "REMOVE FROM BUILD -";
        button.classList.add("selected");
    }
});

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let name = button.parentElement.querySelector("h3").textContent;
        let place = selected.indexOf(name);
        if (place === -1) {
            selected.push(name);
            button.textContent = "REMOVE FROM BUILD -";
            button.classList.add("selected");
        } else {
            selected.splice(place, 1);
            button.textContent = "ADD TO BUILD +";
            button.classList.remove("selected");
        }
        localStorage.setItem("selected", JSON.stringify(selected));
        showBuild();
    });
});

showBuild();

let search = document.getElementById("search");
let filters = document.querySelectorAll(".filter");
let products = document.querySelectorAll(".item");
let count = document.getElementById("count");
let empty = document.getElementById("empty");
let currentFilter = "all";

function showProducts() {
    let value = "";
    let visible = 0;
    if (search) {
        value = search.value.toLowerCase();
    }
    products.forEach(function(product) {
        let text = product.textContent.toLowerCase();
        let matchText = text.includes(value);
        let matchFilter = currentFilter === "all" || product.classList.contains(currentFilter);
        if (matchText && matchFilter) {
            product.style.display = "";
            visible = visible + 1;
        } else {
            product.style.display = "none";
        }
    });
    if (count) {
        count.textContent = visible + " products available";
    }
    if (empty) {
        if (visible === 0) {
            empty.style.display = "block";
        } else {
            empty.style.display = "none";
        }
    }
}
if (search) {
    search.addEventListener("input", showProducts);
}
filters.forEach(function(button) {
    button.addEventListener("click", function() {
        filters.forEach(function(item) {
            item.classList.remove("active");
        });
        button.classList.add("active");
        currentFilter = button.id;
        showProducts();
    });
});

let clear = document.getElementById("clear");
if (clear) {
    clear.addEventListener("click", function() {
        selected = [];
        localStorage.setItem("selected", JSON.stringify(selected));
        showBuild();
    });
}
if (products.length > 0) {
    showProducts();
}
