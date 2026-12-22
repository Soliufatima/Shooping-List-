
// 1. SELECT HTML ELEMENTS

const shoppingForm = document.getElementById("shoppingForm");

const itemInput = document.getElementById("itemInput");

const shoppingList = document.getElementById("shoppingList");

const searchInput = document.getElementById("searchInput");

const itemCount = document.getElementById("itemCount");

const clearBtn = document.getElementById("clearBtn");


// 2. CREATE SHOPPING ARRAY

let shoppingItems = JSON.parse(
    localStorage.getItem("shoppingItems")
) || [];


// 3. DISPLAY SHOPPING ITEMS

function displayItems(items = shoppingItems) {

    shoppingList.innerHTML = "";

    items.forEach(function(item) {

        const li = document.createElement("li");

        li.dataset.id = item.id;

        if (item.completed) {
            li.classList.add("completed");
        }

        const itemName = document.createElement("span");

        itemName.textContent = item.name;

        const actions = document.createElement("div");

        actions.classList.add("item-actions");

        const completeBtn = document.createElement("button");

        completeBtn.textContent = item.completed ? "Undo" : "Done";

        completeBtn.classList.add("complete-btn");

        completeBtn.dataset.action = "complete";

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.classList.add("delete-btn");

        deleteBtn.dataset.action = "delete";

        actions.append(completeBtn, deleteBtn);

        li.append(itemName, actions);

        shoppingList.appendChild(li);

    });

    updateCount(items);

}


// 4. ADD NEW ITEM

shoppingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const itemName = itemInput.value.trim();

    if (itemName === "") {

        alert("Please enter a shopping item!");

        return;

    }

    const newItem = {
        id: Date.now(),
        name: itemName,
        completed: false
    };

    shoppingItems.push(newItem);

    saveItems();

    displayItems();

    itemInput.value = "";

    itemInput.focus();

});


// 5. DELETE AND COMPLETE ITEMS

shoppingList.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const li = button.closest("li");

    const itemId = Number(li.dataset.id);

    const action = button.dataset.action;

    if (action === "delete") {

        shoppingItems = shoppingItems.filter(function(item) {

            return item.id !== itemId;

        });

    }

    if (action === "complete") {

        shoppingItems = shoppingItems.map(function(item) {

            if (item.id === itemId) {

                return {
                    ...item,
                    completed: !item.completed
                };

            }

            return item;

        });

    }

    saveItems();

    displayItems();

});


// 6. SEARCH SHOPPING ITEMS

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredItems = shoppingItems.filter(function(item) {

        return item.name.toLowerCase().includes(searchValue);

    });

    displayItems(filteredItems);

});


// 7. UPDATE ITEM COUNT

function updateCount(items) {

    itemCount.textContent = `Total items: ${items.length}`;

}


// 8. CLEAR ALL ITEMS

clearBtn.addEventListener("click", function() {

    if (shoppingItems.length === 0) {
        return;
    }

    const confirmClear = confirm("Are you sure you want to clear your shopping list?");

    if (confirmClear) {

        shoppingItems = [];

        saveItems();

        displayItems();

    }

});


// 9. SAVE ITEMS TO LOCAL STORAGE

function saveItems() {

    localStorage.setItem(
        "shoppingItems",
        JSON.stringify(shoppingItems)
    );

}


// 10. DISPLAY ITEMS WHEN PAGE LOADS

displayItems();
