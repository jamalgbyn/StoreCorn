
import {saveData,getTotalPriceCart,cart} from "./data.js";
import {OnactionStatus, displayNumberOfCart} from "./ui.js";
import {htmlCart,ordersClass,elementTotal} from "./elements.js";

export function displayCart() {
  if (cart.length > 0)  {
    for (let i = 0; i < cart.length; i++)
       {
      Product(cart[i].img, cart[i].name, cart[i].details, cart[i].price, i,cart[i].id);
      elementTotal.innerHTML = `${getTotalPriceCart()}$`;
      }

  } else {
    htmlCart.innerHTML = `
      <div class="cart-empty ">
      <p>نعتذر سلتك فارغه حاليا تصفح المنتجات لتعبئتها</p>
      
      
      <div class="botton shadow-top" style="text-wrap: nowrap; display: inline;">
      <a href="products.html">تصفح المنتجات</a>
      </div>
      </div>
      `;
  }
}
export function Product(img, NameProduct, detailsProduct, productPrice, index,id) {

  //add order
  let Aorder = document.createElement("div");
  Aorder.setAttribute("class", "order")
  ordersClass.appendChild(Aorder);

  //image order
  let orderImage = document.createElement("div");
  orderImage.setAttribute("class", "order-img");
  orderImage.style.backgroundImage = img;
  Aorder.append(orderImage);
  // add details for order
  let productDetails = document.createElement("div");
  productDetails.setAttribute("class", "product-details");
  productDetails.innerHTML = `<h2>${NameProduct}</h2><p>${detailsProduct}</p>`;
  Aorder.append(productDetails);
  //add button increment and decrement
  let addProduct = document.createElement("div");
  addProduct.setAttribute("class", "add-product");
  Aorder.append(addProduct);
  
// delete order button
let deleteOrder = document.createElement("button");
deleteOrder.setAttribute("class", "delete-order");
deleteOrder.innerHTML = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="20" height="20"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
  <path d="M3 6h18"/>
  <path d="M8 6V4h8v2"/>
  <path d="M19 6l-1 14H6L5 6"/>
  <path d="M10 11v6"/>
  <path d="M14 11v6"/>
</svg>
`;
addProduct.append(deleteOrder);

deleteOrder.onclick = function () {
  RemoveOrder(id);
    OnactionStatus("تم ازاله المنتج من السلة بنجاح");
    
  };
  
  let bottomIncrementDecrement = document.createElement("button");
  bottomIncrementDecrement.setAttribute("class", "bottom-increment-decrement");
  bottomIncrementDecrement.textContent = "-";
  bottomIncrementDecrement.onclick = function () {
    incrementDecremant('-',index,CountProduct,priceProduct);
  };
  addProduct.append(bottomIncrementDecrement);
  
  let CountProduct = document.createElement("div");
  CountProduct.setAttribute("class","countOrder");
  CountProduct.textContent = `${cart[index].orderCount}`;
  addProduct.append(CountProduct);
  
  let bottomIncrementDecrement1 = document.createElement("button");
  bottomIncrementDecrement1.textContent = "+";
  bottomIncrementDecrement1.setAttribute("class", "bottom-increment-decrement");

  bottomIncrementDecrement1.onclick = function () {
 
   incrementDecremant('+',index,CountProduct,priceProduct); 

  };

  addProduct.append(bottomIncrementDecrement1);

  let priceProduct = document.createElement("div");
  priceProduct.setAttribute("class", "price-product");
  addProduct.append(priceProduct);
  priceProduct.textContent = `${cart[index].totalPrice}$`;
        displayNumberOfCart();



}



function RemoveOrder(id) {
  
  for(let index =0; index < cart.length; index++)
    {
    if(cart[index].id===id)
      {
cart.splice(index,1);
break;
}
}
displayNumberOfCart();
ordersClass.innerHTML = "";
displayCart();
saveData("cart");
}

// if count order is 0 remove if remove  is remove his price?
//if count order !==0 && count order >0 ++ordeCount or increment 
function incrementDecremant(op,i,elementCountProduct,elementPriceProduct){

 
  if(op==='+'){
   cart[i].orderCount +=1;
   cart[i].totalPrice = cart[i].orderCount * cart[i].price;
  } else if(op==='-'){
   if(cart[i].orderCount >0){
   cart[i].orderCount -=1;
       cart[i].totalPrice = cart[i].orderCount * cart[i].price;
   } else {
    RemoveOrder(cart[i].id);
    return 0;
   }
  }

elementTotal.textContent = `${getTotalPriceCart()}$`;
    
elementCountProduct.textContent = `${cart[i].orderCount}`;
      elementPriceProduct.textContent = `${cart[i].totalPrice}$`;
            displayNumberOfCart();
 saveData('cart');
  }