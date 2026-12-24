// Builds the recipe tabs. To add a recipe, only recipes.html needs to change.
const NEW_COUNT = 3;

const tabs = document.getElementById("recipe-tabs");
const recipes = [...document.querySelectorAll(".recipe")];
const categories = [...new Set(recipes.map((recipe) => recipe.dataset.category))].sort();

function isInTab(recipe, index, name) {
    if (name === "New") return index < NEW_COUNT;
    if (name === "All") return true;
    return recipe.dataset.category === name;
}

function showTab(name) {
    recipes.forEach((recipe, index) => {
        recipe.hidden = !isInTab(recipe, index, name);
    });
    for (const button of tabs.children) {
        button.setAttribute("aria-pressed", button.textContent === name);
    }
}

for (const name of ["New", ...categories, "All"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.addEventListener("click", () => showTab(name));
    tabs.append(button);
}

showTab("New");
