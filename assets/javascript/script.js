//make div
//append div in orders class and set attribute class order
//make div class image into div order

// let logo = document.querySelector(".logo");
// logo.onclick = function (){
//     opTotal('=',0)
//     localStorage.setItem("total1", JSON.stringify(total));
// };

import {saveData,opTotal,cart,products} from "./data.js";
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



















//    export function OnactionStatus(text,color="hwb(110 7% 15% / 0.603)"){
//   actionStatus.classList.add("action-status");
//   main.append(actionStatus);
//   actionStatus.textContent = text;
//   actionStatus.style.backgroundColor = color;
//   actionStatus.onanimationend = function (){
//     actionStatus.classList.remove("action-status");
//     main.removeChild(actionStatus);
//   }
// }

// // logic for cart
// export function displayNumberOfCart() {
//   let orders = 0;
//   if (cart.length != 0) {
//     for (let i = 0; i < cart.length; i++) {
      
//       orders += cart[i].orderCount;
      
//     }
//   }
//   numbeRofProductElement.innerHTML = `${orders}`;
// }





// function displayCart() {
//   if (cart.length > 0)  {
//     for (let i = 0; i < cart.length; i++) {
//       Product(cart[i].img, cart[i].name, cart[i].details, cart[i].price, i);
//       elementTotal.textContent = `${total}$`;
 
//     }

//   }
//   else {
//     htmlCart.innerHTML = `
//       <div class="cart-empty ">
//       <p>نعتذر سلتك فارغه حاليا تصفح المنتجات لتعبئتها</p>
      
      
//       <div class="botton shadow-top" style="text-wrap: nowrap; display: inline;">
//       <a href="products.html">تصفح المنتجات</a>
//       </div>
//       </div>
//       `;
//   }
// }

// function Product(img, NameProduct, detailsProduct, productPrice, i) {
//   let totalPrice;
//   if (cart[i].orderCount >= 0 && productPrice >= 0) {
//     totalPrice = cart[i].orderCount * productPrice;
//   }
//   //add order
//   let Aorder = document.createElement("div");
//   Aorder.setAttribute("class", "order")
//   ordersClass.appendChild(Aorder);

//   //image order
//   let orderImage = document.createElement("div");
//   orderImage.setAttribute("class", "order-img");
//   orderImage.style.backgroundImage = img;
//   Aorder.append(orderImage);
//   // add details for order
//   let productDetails = document.createElement("div");
//   productDetails.setAttribute("class", "product-details");
//   productDetails.innerHTML = `<h2>${NameProduct}</h2><p>${detailsProduct}</p>`;
//   Aorder.append(productDetails);
//   //add button increment and decrement
//   let addProduct = document.createElement("div");
//   addProduct.setAttribute("class", "add-product");
//   Aorder.append(addProduct);
  
// // delete order button
// let deleteOrder = document.createElement("button");
// deleteOrder.setAttribute("class", "delete-order");
// deleteOrder.innerHTML = `
// <svg xmlns="http://www.w3.org/2000/svg"
//      width="20" height="20"
//      viewBox="0 0 24 24"
//      fill="none"
//      stroke="currentColor"
//      stroke-width="2"
//      stroke-linecap="round"
//      stroke-linejoin="round">
//   <path d="M3 6h18"/>
//   <path d="M8 6V4h8v2"/>
//   <path d="M19 6l-1 14H6L5 6"/>
//   <path d="M10 11v6"/>
//   <path d="M14 11v6"/>
// </svg>
// `;
// addProduct.append(deleteOrder);










// function RemoveOrder() {
//   let index4 = cart.indexOf(cart)
//   console.log(i);
//   ordersClass.removeChild(Aorder);
//   const removedOrder = cart[i];
//   for(let ii=0 ; ii<cart.length;ii++){
// console.log(ii);
// if(cart[ii].name === NameProduct ){

//   total -= removedOrder.orderCount * removedOrder.price;
//   cart.splice(ii, 1);
//   // total -= cart[i].orderCount * cart[i].price;
//   // cart.splice(i,1);
//   displayNumberOfCart();
//   localStorage.setItem("qqq", JSON.stringify(cart));
//   localStorage.setItem("total1", JSON.stringify(total));
//   ordersClass.innerHTML = "";
//   displayCart();
// }
// }


// elementTotal.textContent = `${total}$`;

// }

//   deleteOrder.onclick = function () {
//     RemoveOrder();
//     displayNumberOfCart();
    
//     if(length.cart==0){
//       displayCart();
      
//     }
//     OnactionStatus("تم ازاله المنتج من السلة بنجاح");

//   };



// let bottomIncrementDecrement = document.createElement("button");
//   bottomIncrementDecrement.setAttribute("class", "bottom-increment-decrement");
//   bottomIncrementDecrement.textContent = "-";
//   bottomIncrementDecrement.onclick = function () {
//     if (cart[i].orderCount > 0 && productPrice >= 0) {
//       cart[i].orderCount -= 1;
//       totalPrice = cart[i].orderCount * productPrice;
//       if (total > 0) {
//         total -= productPrice;
//              localStorage.setItem("total1", JSON.stringify(total));

//       }
//       elementTotal.textContent = `${total}$`;
//       CountProduct.textContent = `${cart[i].orderCount}`;
//       priceProduct.textContent = `${totalPrice}$`;

//     } if (cart[i].orderCount <= 0) {

      
//     RemoveOrder();
    
//     }
//     localStorage.setItem("qqq", JSON.stringify(cart));  
//         displayNumberOfCart();

//   };
//   addProduct.append(bottomIncrementDecrement);

//   let CountProduct = document.createElement("div");
//   CountProduct.textContent = `${cart[i].orderCount}`;
//   addProduct.append(CountProduct);

//   let bottomIncrementDecrement1 = document.createElement("button");
//   bottomIncrementDecrement1.textContent = "+";
//   bottomIncrementDecrement1.setAttribute("class", "bottom-increment-decrement");
//   bottomIncrementDecrement1.onclick = function () {
//     cart[i].orderCount +=1;
//     totalPrice = cart[i].orderCount * productPrice;
//     total += productPrice;
//       localStorage.setItem("total1", JSON.stringify(total));

//     elementTotal.textContent = `${total}$`;
//     CountProduct.textContent = `${cart[i].orderCount}`;
//     priceProduct.textContent = `${totalPrice}$`;
//     localStorage.setItem("qqq", JSON.stringify(cart));
// displayNumberOfCart();
// elementTotal.textContent = `${total}$`;

//   };
//   addProduct.append(bottomIncrementDecrement1);

//   let priceProduct = document.createElement("div");
//   priceProduct.setAttribute("class", "price-product");
//   addProduct.append(priceProduct);
//   priceProduct.textContent = `${totalPrice}$`;
//         displayNumberOfCart();



// }







// //logic for display page products
// export function displayProduct() {
//   if (products.length != 0) {
//     for (let i = 0; i < products.length; i++) {
//       let product = document.createElement("div");
//       product.className = "product";

//       let image = document.createElement("div");
//       image.className = "image";
//       image.style.backgroundImage = products[i].imgProduct;
//       product.append(image);

//       let deitails = document.createElement("div");
//       deitails.className = "deitails";
//       let h3 = document.createElement("h3");
//       h3.innerHTML = `${products[i].NameProduct}`;
//       let p = document.createElement("p");
//       p.innerHTML = `${products[i].details}`;
//       deitails.append(h3);
//       deitails.append(p);
//       product.append(deitails);

//       let priceAndAddCart = document.createElement("div");
//       priceAndAddCart.className = "price-and-add-cart";
//       let bottom = document.createElement("button");
//       bottom.className = "botton";
//       bottom.textContent = "الاضافه الى السلة";
//       let price = document.createElement("div");
//       price.className = "price";
//       price.textContent = `$${products[i].priceProduct}`;
//       priceAndAddCart.append(bottom);
//       priceAndAddCart.append(price);
//       product.append(priceAndAddCart)
//       let toCart = {};
//       MainProducts.append(product);
    
        
//       let add=false;

//         bottom.onclick = function () { 
//           OnactionStatus("الاضافه الى السلة");
// if(cart.length>0){
// for(let j=0;j<cart.length;j++){
//   if(products[i].NameProduct==cart[j].name){
//      add = false;
//     cart[j].orderCount+=1;
//     opTotal('+',cart[j].price);     
// saveData("cart");
   

//   break;
//   } else {
//     add = true;
//   }

// }

// if(add){
//   toCart = {
//     img: products[i].imgProduct,
//     name: products[i].NameProduct,
//     details: products[i].details,
//     price: products[i].priceProduct,
//     orderCount:1,
//     id: cart.length,
    
//   }

//   opTotal('+',toCart.price);
     
//    cart.push(toCart);
//  saveData("cart");
 
//    add=false; 
// }


// }else {
//     toCart = {
//        img: products[i].imgProduct,
//        name: products[i].NameProduct,
//        details: products[i].details,
//        price: products[i].priceProduct,
//        orderCount:1,
//            id: cart.length,

//       }
//             opTotal('+',toCart.price);

     
//      cart.push(toCart);
//   saveData("cart");
  
// }



// displayNumberOfCart();
// saveData("cart");


  
//       };

//     }

//   }
// }