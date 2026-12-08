
import {saveData,    getTotalPriceCart,cart,products} from "./data.js";

import {actionStatus,MainProducts} from "./elements.js";
import {OnactionStatus, displayNumberOfCart} from "./ui.js";


//logic for display page products
export function displayProduct() {
  if (products.length != 0) {
    for (let i = 0; i < products.length; i++) {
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
      let toCart = {};
      MainProducts.append(product);
    
        
      let add=false;

        bottom.onclick = function () { 
          OnactionStatus("الاضافه الى السلة");
if(cart.length>0){
for(let j=0;j<cart.length;j++){
  if(products[i].NameProduct==cart[j].name){
     add = false;
    cart[j].orderCount+=1;
    getTotalPriceCart();
saveData("cart");
   

  break;
  } else {
    add = true;
  }

}

if(add){
  toCart = {
    img: products[i].imgProduct,
    name: products[i].NameProduct,
    details: products[i].details,
    price: products[i].priceProduct,
            totalPrice:price,

    orderCount:1,
    id:products[i].id,
    
  }

     getTotalPriceCart();

     
   cart.push(toCart);
 saveData("cart");
 
   add=false; 
}


}else {
    toCart = {
       img: products[i].imgProduct,
       name: products[i].NameProduct,
       details: products[i].details,
       price: products[i].priceProduct,
        totalPrice:price,
       orderCount:1,
         id: products[i].id,

      }
          getTotalPriceCart();


     
     cart.push(toCart);
  saveData("cart");
  
}



displayNumberOfCart();
saveData("cart");


  
      };

    }

  }
}