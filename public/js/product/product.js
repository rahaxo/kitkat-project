let Products = async () => {
  console.log("products");

  let products = "";
  let data = await fetch('http://localhost:3002/product');
  let res = await data.json();
  res=res.slice(0,20)

  products = res.map(elem => {
    return `
      <div class="product">
        <img src="${elem.image}" alt="${elem.alt}">
        <div class="overlay">${elem.desc}</div>
      </div>`
    ;
  });

  document
    .querySelector(".bodyofproducts")
    .insertAdjacentHTML("afterbegin", products.join(""));
};

export default Products;