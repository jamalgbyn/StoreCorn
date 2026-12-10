//fix that when you finish , the first product render two times
import {saveData,getTotalPriceCart,cart,products} from "./data.js";

import {actionStatus,MainProducts} from "./elements.js";
import {OnactionStatus, displayNumberOfCart} from "./ui.js";


// get i from out renderProducts and for out render products when for get i 
function renderProducts(i){
 
  
let product = document.createElement("div");
      product.className = "product";

      let image = document.createElement("div");
      image.className = "image";
      image.style.backgroundImage = products[i].imgProduct;
      product.append(image);

      let deitails = document.createElement("div");
      deitails.className = "deitails";
      let h3 = document.createElement("h3");
      h3.innerHTML = `${products[i].NameProduct}`;
      let p = document.createElement("p");
      p.innerHTML = `${products[i].details}`;
      deitails.append(h3);
      deitails.append(p);
      product.append(deitails);

      let priceAndAddCart = document.createElement("div");
      priceAndAddCart.className = "price-and-add-cart";
      let bottom = document.createElement("button");
      bottom.className = "botton";
      bottom.textContent = "الاضافه الى السلة";
      let price = document.createElement("div");
      price.className = "price";
      price.textContent = `$${products[i].priceProduct}`;
      priceAndAddCart.append(bottom);
      priceAndAddCart.append(price);
      product.append(priceAndAddCart)
      MainProducts.append(product);

    return bottom;

  }



export function displayProduct(){
  for(let index =0; index < products.length; index++){
    let tempCart = {};

  if(products.length>0){
renderProducts(index).onclick = function () {

  console.log(cart);
console.table(cart);
  tempCart = {
     id:products[index].id,
    img: products[index].imgProduct,
    name: products[index].NameProduct,
    details: products[index].details,
    price: products[index].priceProduct,
    orderCount: 1,
 totalPrice:products[index].priceProduct,

}
if(cart.length===0){
  cart.push(tempCart);
} else {
let run = false;
  for (let i = 0; i < cart.length; i++) {
    if(cart[i].id===products[index].id){
      run = true;
    cart[i].orderCount +=1;
    cart[i].totalPrice =  cart[i].orderCount * cart[i].price;

    break;
  }
  

  
}if(!run){

    cart.push(tempCart);
   }}
  // if not in cart push
  
//if cart lenght || product id !== id cart  push else ++ 

displayNumberOfCart();
OnactionStatus("الاضافه الى السلة");
getTotalPriceCart();
saveData("cart")
}
} else {
    console.log("Sorry. there is no any product available");
 
  }
}
}


// ======logic==========

//  if no product avlaible print in page not avlable any products is OK

//  if productt available render() product using for loop check products lenght

//  if enter add product in cart on click event run function  addToCart()
 
 
//  --------logic_for_addToCart-----------
//  check if there is any product in cart
//  if found
//  if not found
