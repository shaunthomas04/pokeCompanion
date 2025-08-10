// Function to convert sprite data into a list format
function convertSpritesToList(sprites) {
  const spriteList = [];
  Object.entries(sprites).forEach(([category, gens]) => {
    const isShiny = category === "shiny";

    Object.entries(gens).forEach(([generation, url]) => {
      spriteList.push({
        generation,
        isShiny,
        url,
      });
    });
  });
  return spriteList;
}

export { convertSpritesToList };
