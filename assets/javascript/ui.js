
import { actionStatus,main,numbeRofProductElement } from "./elements.js";
import {saveData,getTotalPriceCart,cart,products} from "./data.js";


   export function OnactionStatus(text="test actionStatus",color="hwb(110 7% 15% / 0.603)"){
  actionStatus.classList.add("action-status");
  main.append(actionStatus);
  actionStatus.textContent = text;
  actionStatus.style.backgroundColor = color;
  actionStatus.onanimationend = function (){
    actionStatus.classList.remove("action-status");
    main.removeChild(actionStatus);
  }
}

export function displayNumberOfCart() {
  let orders = 0;
  if (cart.length != 0) {
    for (let i = 0; i < cart.length; i++) {
      
      orders += cart[i].orderCount;
      
    }
  }
  numbeRofProductElement.innerHTML = `${orders}`;
}

