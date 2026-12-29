// Food photographs from Wikimedia Commons. See food-credits.html.
(() => {
  const names = ["chicken-rice", "pilau", "chapati", "chips", "burger", "tea", "juice", "water"];
  window.foodPicture = index => {
    const name = names[index];
    return name ? `<img class="food-art" src="food-${name}.jpg" alt="" loading="lazy" decoding="async">` : "";
  };
})();
