// import products from "./products.json"; // Доступ до данних
// import template from "./products-template.hbs"; // Доступ до шаблону

// const getList = document.querySelector('.js-list');

// getList.innerHTML = template({products});

// =================================

import auto from "./auto/auto.json";
import autotemplate from "./auto/auto-template.hbs";

const getAutoList = document.querySelector('.js-auto');
const getAutoItem = document.querySelector('.js-auto-js-auto-item');

getAutoList.innerHTML = autotemplate({auto});

getAutoItem.insertAdjacentHTML("beforeend", autoTemplate());