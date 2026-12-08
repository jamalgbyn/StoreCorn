//make div
//append div in orders class and set attribute class order
//make div class image into div order

let logo = document.querySelector(".logo");
logo.onclick = function (){
    opTotal('=',0)
    localStorage.setItem("total1", JSON.stringify(total));
};

import {saveData,    getTotalPriceCart,cart,products} from "./data.js";
import {OnactionStatus, displayNumberOfCart} from "./ui.js";
import { displayCart} from "./cart.js";
import { displayProduct} from "./productsPage.js";
import {htmlCart,MainProducts} from "./elements.js";
// main java

    displayNumberOfCart();


if (htmlCart) {
  if(cart.length==0){
        OnactionStatus("السلة فارغه","hwb(110 7% 15% / 0.603);");
 
        
     
        
      }
      displayCart();

  }
 
if (MainProducts) {
  displayProduct();
}

















 