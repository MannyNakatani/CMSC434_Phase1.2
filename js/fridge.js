const fridgeCount = document.getElementById("fridge-count");
const fridgeList = document.getElementById("fridge-list");
const fridgeQuery = document.getElementById("fridge-query");
const fridgeForm = document.getElementById("fridge-form");
const fridgeName = document.getElementById("fridge-name");
const fridgeQty = document.getElementById("fridge-qty");
const fridgeUnit = document.getElementById("fridge-unit");
const fridgeError = document.getElementById("fridge-error");
const fridgeLocation = document.getElementById("fridge-location");
const locationButtons = document.querySelectorAll("#fridge-location-switch button");
let activeFridgeLocation = "fridge";

const fridgeItems = [
    { name: "Eggs", qty: 1, unit: "dozen", owner: "Dad's", expires: "2026-12-12" },
    { name: "Ham", qty: 1, unit: "item(s)", owner: "Shared", expires: "2026-12-15" }
];


const pantryItems = [
    { name: "Bread", qty: 1, unit: "item(s)", owner: "Shared", expires: "2026-12-15" },
    { name: "Croissants", qty: 3, unit: "item(s)", owner: "Mom's", expires: "2026-12-15" },
    { name: "Bananas", qty: 3, unit: "item(s)", owner: "Mom's", expires: "2026-12-15" }


];

function getStorageItems() {
    return activeFridgeLocation === "pantry" ? pantryItems : fridgeItems;
}

function showFridgeLocation(location) {
    activeFridgeLocation = location;
    fridgeLocation.value = location;

    locationButtons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.location === location));
    });

    refreshFridge();
}

locationButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        showFridgeLocation(button.dataset.location);
    });
});

function renderFridge() {
    const storedItems = getStorageItems();
    const searchText = fridgeQuery.value.trim().toLowerCase();
    const visibleItems = storedItems.filter(function (item) {
        return item.name.toLowerCase().includes(searchText);
    });

    fridgeList.innerHTML = "";
    visibleItems.forEach(function (item) {
        const li = document.createElement("li");

        const itemInfo = document.createElement("div");
        itemInfo.className = "name";

        const name = document.createElement("span");
        name.textContent = item.name;

        let expiration = "No expiration date";
        if (item.expires) {
            const date = new Date(item.expires + "T00:00:00");
            expiration = "Expires " + date.toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric"
            });
        }

        const details = document.createElement("div");
        details.className = "item-details";
        details.textContent = (item.owner) + " · " + expiration;

        itemInfo.append(name, details);

        const qty = document.createElement("span");
        qty.className = "qty";
        qty.textContent = item.qty + " " + item.unit; 

        const minusBtn = document.createElement("button");
        minusBtn.className = "minus-btn";
        minusBtn.textContent = "-";
        minusBtn.type = "button";

        const plusBtn = document.createElement("button");
        plusBtn.className = "plus-btn";
        plusBtn.textContent = "+";
        plusBtn.type = "button";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "x";
        deleteBtn.type = "button";

        minusBtn.addEventListener("click", function() {
            if (item.qty > 1) {
                item.qty--;
                renderFridge(fridgeItems.filter(function(i) {
                    return i.name.toLowerCase().includes(
                        fridgeQuery.value.trim().toLowerCase()
                    );
                }));
            }
        });

        plusBtn.addEventListener("click", function() {
            item.qty++;
            renderFridge(fridgeItems.filter(function(i) {
                return i.name.toLowerCase().includes(
                    fridgeQuery.value.trim().toLowerCase()
                );
            }));
        });

        deleteBtn.addEventListener("click", function() {
            const index = fridgeItems.indexOf(item);

            if (index !== -1) {
                fridgeItems.splice(index, 1);
            }

            fridgeQuery.dispatchEvent(new Event("input"));
        });

        li.appendChild(itemInfo);        
        li.appendChild(qty);
        li.appendChild(minusBtn);
        li.appendChild(plusBtn);
        li.appendChild(deleteBtn);
        fridgeList.appendChild(li);
    });

    fridgeCount.textContent = fridgeItems.length + " items in fridge";
}

fridgeQuery.addEventListener("input", function() {
    const searchText = fridgeQuery.value.trim().toLowerCase();

    const filteredItems = fridgeItems.filter(function(item) {
        return item.name.toLowerCase().includes(searchText);
    });

    renderFridge(filteredItems);
});

renderFridge();