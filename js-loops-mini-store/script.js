// An array stores all stores products in one variable
const inventory = ["Milk", "Bread", "Eggs", "Rice", "Apples"];
// const inventory = ["Milk", "Bread"];

console.log("Store Inventory:");

// Loop starts at zero because arrays begin at index zero.
// inventory.length allows the loop to adjust tonumber of products.
for (let i = 0; i < inventory.length; i++) {
    // display the current product before moving to the next one
    console.log(inventory[i]);
}