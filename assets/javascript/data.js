export let  products =[
  {
    imgProduct: "url('https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800')",
    NameProduct: "ماوس لاسلكي",
    details: "ماوس لاسلكي مريح للاستخدام اليومي مع تصميم بسيط ودقيق.",
    priceProduct: 25,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800')",
    NameProduct: "كيبورد ميكانيكي",
    details: "كيبورد ميكانيكي بإضاءة خلفية وتصميم مناسب للألعاب والبرمجة.",
    priceProduct: 55,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800')",
    NameProduct: "سماعة رأس",
    details: "سماعة رأس مريحة بصوت واضح وميكروفون مدمج.",
    priceProduct: 45,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800')",
    NameProduct: "كاميرا ويب",
    details: "كاميرا ويب بدقة عالية مناسبة للمكالمات والاجتماعات.",
    priceProduct: 38,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800')",
    NameProduct: "سبيكر بلوتوث",
    details: "سبيكر بلوتوث صغير بصوت قوي وتصميم عصري.",
    priceProduct: 30,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800')",
    NameProduct: "سماعات لاسلكية",
    details: "سماعات لاسلكية صغيرة مع علبة شحن وعمر بطارية جيد.",
    priceProduct: 42,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=800')",
    NameProduct: "شاشة كمبيوتر",
    details: "شاشة كمبيوتر بإطار نحيف وألوان واضحة للاستخدام اليومي.",
    priceProduct: 145,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1615663245857-acd977736e7e?w=800')",
    NameProduct: "ماوس ألعاب",
    details: "ماوس ألعاب سريع مع أزرار إضافية وإضاءة RGB.",
    priceProduct: 35,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800')",
    NameProduct: "كيبورد لاسلكي",
    details: "كيبورد لاسلكي نحيف وهادئ مناسب للمكتب والعمل.",
    priceProduct: 48,
    orderCount: 0
  },
  {
    imgProduct: "url('https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800')",
    NameProduct: "هارد SSD خارجي",
    details: "قرص SSD خارجي سريع لنقل الملفات وحفظ البيانات.",
    priceProduct: 75,
    orderCount: 0
  }
];

export let total = JSON.parse(localStorage.getItem("total1"));
export let cart = JSON.parse(localStorage.getItem("qqq"));
export function opTotal(opration,number=0){
  switch(opration){
    case '=':total = number; localStorage.setItem("total1", JSON.stringify(total));break;
    case '+':total += number; localStorage.setItem("total1", JSON.stringify(total));break;
    case '-':total -= number; localStorage.setItem("total1", JSON.stringify(total));break;
    case '*':total *= number;localStorage.setItem("total1", JSON.stringify(total)); break;
    case '/':total /= number; localStorage.setItem("total1", JSON.stringify(total));break;
    case 'g': return total; break;
  default:
    console.log("erorr set oprtion in setTotal");
  }                   

}
export function saveData(opration){
  if(opration === "cart"){
  localStorage.setItem("qqq", JSON.stringify(cart));
  }
  else if(opration === "total"){
    localStorage.setItem("total1", JSON.stringify(total));
  } else {
        console.log("erorr set oprtion in setTotal");

  }
}

