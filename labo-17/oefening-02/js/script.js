// de children van de lijst selecteren met de child-selector
const items = document.querySelectorAll("#list > li");
console.log(`De lijst heeft ${items.length} children`);

items.forEach((item, index) => {
  item.textContent = `${index + 1}. ${item.textContent}`;
});
