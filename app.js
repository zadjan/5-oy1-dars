const elContainer = document.getElementById("container");
const elCard = document.getElementById("cardTemplate");
const elSkeleton = document.getElementById("skeletonTemplate");
const elError = document.getElementById("error");

// 1. Skeleton chiqarish
let skeleton=getSkletionCount()
for (let i = 0; i < skeleton; i++) {
  elContainer.append(elSkeleton.cloneNode(true).content);
}

fetch("https://json-api.uz/api/project/fn43/cars")
  .then((res) => res.json())
  .then((res) => {
    elContainer.innerHTML = "";
    info(res.data);
  })
  .catch(() => {
    elError.classList.remove("hidden");
    setTimeout(() => {
      elContainer.innerHTML = "";
    }, 3000);
  })
  .finally(() => {
    console.log("😎");
  });

function info(card) {
  card.forEach((car) => {
    const clone = elCard.cloneNode(true).content;
    const elTitle = clone.querySelector("h2");
    const elDescription = clone.querySelector("p");
    const elCategory = clone.querySelector("mark");
    elTitle.innerText = car.name;
    elDescription.innerText = car.description;
    elCategory.innerText = car.category;
    elContainer.append(clone);
  });
}

function getSkletionCount() {
  const width = window.innerWidth;
  if (width < 640) {
    return 6;
  } else if (width < 1024) {
    return 9;
  } else {
    return 12;
  }
}