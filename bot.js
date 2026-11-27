// TASHA NEST - REAL BOT - WhatsApp 0793705108
// Paybill 247247 | Account 0742747476 | tashanest.co.ke
const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const PRODUCTS = [
  {name:"Nurse / Magic Single Chair", price:3900, cat:"Chairs", tag:"ONLY 3 LEFT"},
  {name:"Nuna Electric Double Deep Fryer", price:6000, cat:"Kitchen", tag:""},
  {name:"Nuna Single Deep Fryer", price:4900, cat:"Kitchen", tag:""},
  {name:"Executive Soft Chair", price:13900, cat:"Chairs", tag:""},
  {name:"Assembled Executive Office Chair", price:6000, cat:"Chairs", tag:""},
  {name:"Secretarial Mesh Office Chair with Headrest", price:7400, cat:"Chairs", tag:""},
  {name:"Executive Office Chair", price:12900, cat:"Chairs", tag:""},
  {name:"TV Stand with LED Lights", price:6200, cat:"Furniture", tag:""},
  {name:"Nesting Table", price:5800, cat:"Furniture", tag:""},
  {name:"Adjustable Shoe Rack", price:1700, cat:"Furniture", tag:""},
  {name:"6fts TV Stand", price:15500, cat:"Furniture", tag:""},
  {name:"Ramtoms Blender", price:5500, cat:"Blenders", tag:"ONLY 3 LEFT"},
  {name:"Sonar Blender 2in1", price:1999, cat:"Blenders", tag:""},
  {name:"2in1 Philips Blender", price:8000, cat:"Blenders", tag:""},
  {name:"Ramtoms 3in1 Stainless Blender", price:9800, cat:"Blenders", tag:""},
  {name:"Von 2in1 Blender 350W", price:4300, cat:"Blenders", tag:""},
  {name:"2in1 Signature Blender", price:3600, cat:"Blenders", tag:""},
  {name:"4in1 Signature Blender", price:5500, cat:"Blenders", tag:""},
  {name:"Aliyons Blender", price:2200, cat:"Blenders", tag:""},
  {name:"Cartoon Themed Kids Towel", price:450, cat:"Bedding", tag:""},
  {name:"Plain Curtains", price:2800, cat:"Curtains", tag:""},
  {name:"Fleece Blankets", price:1150, cat:"Bedding", tag:""},
  {name:"Marble Gold Curtains", price:2900, cat:"Curtains", tag:""},
  {name:"Curtain Rods", price:1250, cat:"Curtains", tag:""},
  {name:"3pcs Marble Curtains with Sheers", price:2800, cat:"Curtains", tag:""},
  {name:"Marble Curtains with Gold", price:2300, cat:"Curtains", tag:""},
  {name:"Velvet Curtains", price:2300, cat:"Curtains", tag:""},
  {name:"Soft Throw Pillows", price:300, cat:"Bedding", tag:""},
  {name:"Blackout Curtains", price:2300, cat:"Curtains", tag:""},
  {name:"Forest Curtains with Rings", price:1450, cat:"Curtains", tag:""},
  {name:"Sherpa Fleece Blankets", price:1500, cat:"Bedding", tag:""},
  {name:"Velvet Fleece Warmers", price:1400, cat:"Bedding", tag:""},
  {name:"TC Velvet Duvets", price:3900, cat:"Bedding", tag:""},
  {name:"White Binded Duvets", price:3400, cat:"Bedding", tag:""},
  {name:"Fitted Bedsheets", price:1650, cat:"Bedding", tag:""},
  {name:"Nordic Cotton Duvet Covers", price:2999, cat:"Bedding", tag:""},
  {name:"Tufted Wave Design Duvet Cover", price:3999, cat:"Bedding", tag:""},
  {name:"Single Velvet Duvet", price:2200, cat:"Bedding", tag:""},
  {name:"Cartoon Duvets", price:3400, cat:"Bedding", tag:""},
  {name:"Cotton Bedsheets", price:2500, cat:"Bedding", tag:""},
  {name:"4in1 Rubber Suitcase", price:8400, cat:"Suitcases", tag:""},
  {name:"3in1 Rubber Suitcase", price:8400, cat:"Suitcases", tag:""},
  {name:"Rubber Suitcase", price:1900, cat:"Suitcases", tag:""},
  {name:"Velvet Cases", price:499, cat:"Suitcases", tag:""},
  {name:"Semi Boho Cases", price:499, cat:"Suitcases", tag:""},
  {name:"Round Nets", price:999, cat:"Nets", tag:""},
  {name:"Canopy Nets", price:8500, cat:"Nets", tag:""},
  {name:"Two Stand Rail Nets", price:4000, cat:"Nets", tag:""},
  {name:"Gold Plate Stand", price:600, cat:"Home", tag:""},
  {name:"Heavy Duty Cup Holder", price:900, cat:"Kitchen", tag:""},
  {name:"Sonar L3C 3taps Water Dispenser", price:6600, cat:"Dispensers", tag:""},
  {name:"Nunix Table Top Dispenser", price:2800, cat:"Dispensers", tag:""},
  {name:"Aliyons 3taps Dispenser", price:7500, cat:"Dispensers", tag:""},
  {name:"GLD Dispenser Hot and Normal", price:4200, cat:"Dispensers", tag:""},
  {name:"Aliyons Dispenser", price:4000, cat:"Dispensers", tag:""},
  {name:"Vitron Dispenser", price:6900, cat:"Dispensers", tag:""},
  {name:"Jikoa Medium", price:3400, cat:"Cookers", tag:""},
  {name:"Eurochef Jikoa", price:3200, cat:"Cookers", tag:""},
  {name:"Jikoa Extra", price:4800, cat:"Cookers", tag:""},
  {name:"Eurochef Standing Cooker", price:26000, cat:"Cookers", tag:""},
  {name:"Nunix Standing Cooker", price:27500, cat:"Cookers", tag:""},
  {name:"Nunix Standing Cooker", price:23500, cat:"Cookers", tag:""},
  {name:"Ramtoms Double Door Fridge 138L", price:33000, cat:"Fridges", tag:""},
  {name:"Von Fridge Double Door 136L", price:30500, cat:"Fridges", tag:""},
  {name:"Ramtoms Dispenser", price:9000, cat:"Dispensers", tag:""},
  {name:"Ramtoms Microwave", price:10500, cat:"Appliances", tag:""},
  {name:"Ramtoms Microwave", price:9500, cat:"Appliances", tag:""},
  {name:"Ramtoms Microwave 20L RM458", price:11500, cat:"Appliances", tag:""},
  {name:"Premier 16 inch Wall Fan", price:3400, cat:"Fans", tag:""},
  {name:"Premier Ceiling Fan", price:3400, cat:"Fans", tag:""},
  {name:"Von Wall Fan", price:3400, cat:"Fans", tag:""},
  {name:"Sonar Electric Kettle", price:1999, cat:"Kitchen", tag:""},
  {name:"Von Stand Fan", price:3400, cat:"Fans", tag:""},
  {name:"Ramtoms Wall Fan", price:6999, cat:"Fans", tag:""},
  {name:"High Ball Crystal Glass", price:1050, cat:"Kitchen", tag:""},
  {name:"Redberry Water Glasses", price:799, cat:"Kitchen", tag:""},
  {name:"Dongfang Clear Long Glass", price:1050, cat:"Kitchen", tag:""},
  {name:"Deli Water Set Glass", price:1600, cat:"Kitchen", tag:""},
  {name:"IP 10pcs Stainless Sufuria", price:4400, cat:"Kitchen", tag:""},
  {name:"16pc Veggie Slicer / Dicer Chopper", price:1499, cat:"Kitchen", tag:""},
  {name:"27pcs Japanese Dinner Set", price:6200, cat:"Kitchen", tag:""},
  {name:"4PCS Happy Home Stainless Steel Hotpots", price:3500, cat:"Kitchen", tag:""},
  {name:"Set of 4 Leather Lite Hotpots", price:4200, cat:"Kitchen", tag:""},
  {name:"58pcs Dinner Set", price:5400, cat:"Kitchen", tag:""},
  {name:"9pcs Ceramic Dish Set", price:2800, cat:"Kitchen", tag:""},
  {name:"4in1 Fabric Suitcase", price:7200, cat:"Suitcases", tag:""},
  {name:"Sonar Dispenser Hot and Normal B3", price:3600, cat:"Dispensers", tag:""},
  {name:"12pcs Dinner Set", price:1500, cat:"Kitchen", tag:""},
  {name:"132pcs Red Checked Dinner Set", price:3000, cat:"Kitchen", tag:""},
];

function listByCat(cat){ return PRODUCTS.filter(p=>p.cat===cat).map(p=>`• ${p.name} - *KSh ${p.price.toLocaleString()}* ${p.tag?'🔥 '+p.tag:''}`).join('\n'); }
function searchProduct(q){ q=q.toLowerCase(); return PRODUCTS.filter(p=> p.name.toLowerCase().includes(q) || q.split(' ').some(w=>w.length>2 && p.name.toLowerCase().includes(w)) ); }
function payMessage(){ return `💰 *PAYMENT - Tasha Nest*\n\n✅ *M-PESA PAYBILL*\nPaybill: *247247*\nAccount: *0742747476*\n\n*HOW TO PAY:*\n1. M-Pesa > Lipa na M-Pesa > Paybill\n2. Paybill: *247247*\n3. Account: *0742747476*\n4. Amount: (we will confirm)\n5. Send M-Pesa code here ✅\n\nThen we confirm + deliver 🚚\n\nWhatsApp: 0793705108 / 0742747476\nType *MENU*`; }

function handleMessage(text){
  let t = text.toLowerCase().trim();
  if(['hi','hello','hey','sasa','menu','1','start'].includes(t)){
    return `👋 Karibu to *Tasha Nest* ✨\n*Things for a home that feels like you.*\n🌐 tashanest.co.ke\n📱 0793705108 / 0742747476\n\nWe sell: Decor, Bedding, Kitchen, Furniture & Electric Appliances\nWe deliver countrywide across Kenya 🇰🇪\n\n*WHAT DO YOU WANT?*\nReply:\n*1* - 🪑 Chairs & Furniture\n*2* - 🥤 Blenders\n*3* - 🛏️ Bedding & Curtains\n*4* - 🍳 Cookers, Fridges & Appliances\n*5* - 💧 Water Dispensers\n*6* - 🍽️ Kitchen & Dinner Sets\n*7* - 🚚 Delivery\n*8* - 💰 Payment (Paybill 247247)\n*9* - 👩🏾 Talk to Human\n\nOr just type product name e.g. *blender*, *curtains*, *fridge*, *duvet*`;
  }
  if(t==='1') return `🪑 *CHAIRS & FURNITURE:*\n\n${listByCat('Chairs')}\n\n${listByCat('Furniture')}\n\nType product name for details. Type *MENU*`;
  if(t==='2') return `🥤 *BLENDERS:*\n\n${listByCat('Blenders')}\n\nType *MENU*`;
  if(t==='3') return `🛏️ *BEDDING & CURTAINS:*\n\n${listByCat('Bedding')}\n\n${listByCat('Curtains')}\n\nType *MENU*`;
  if(t==='4') return `🍳 *COOKERS, FRIDGES & APPLIANCES:*\n\n${listByCat('Cookers')}\n\n${listByCat('Fridges')}\n\n${listByCat('Appliances')}\n\n${listByCat('Fans')}\n\nType *MENU*`;
  if(t==='5') return `💧 *WATER DISPENSERS:*\n\n${listByCat('Dispensers')}\n\nType *MENU*`;
  if(t==='6') return `🍽️ *KITCHEN & DINNER SETS:*\n\n${listByCat('Kitchen')}\n\nType *MENU*`;
  if(t==='7') return `🚚 *DELIVERY - Tasha Nest*\n\n✅ We deliver countrywide across Kenya\n📦 Nairobi: Same-day if order before 4pm\n📦 Upcountry: 1-3 days via courier\n\nDelivery fee depends on location - send us your town/estate for exact fee.\n\nWhatsApp: 0793705108 / 0742747476\nType *MENU*`;
  if(t==='8' || t.includes('pay') || t.includes('mpesa') || t.includes('paybill') || t.includes('till')) return payMessage();
  if(t==='9') return `👩🏾 Connecting you to Tasha Nest...\nOur team will reply shortly on 0793705108 / 0742747476\n\nOr call: 0742747476\nType *MENU*`;
  if(t.startsWith('order')){
    let prod = t.replace('order','').trim();
    let found = searchProduct(prod);
    if(found.length>0){
      let p=found[0];
      return `✅ *ORDER: ${p.name}*\n💰 Price: *KSh ${p.price.toLocaleString()}*\n\n${payMessage()}\n\nPlease also send:\n1. Your Full Name\n2. Your Location / Town\n3. Quantity\n\nAfter payment, send M-Pesa code here ✅`;
    }
    return `✅ Order noted!\n\nPlease send:\n1. Product Name\n2. Your Full Name\n3. Your Location\n\n${payMessage()}`;
  }
  let found = searchProduct(t);
  if(found.length===1){
    let p=found[0];
    return `✨ *${p.name}*\n💰 Price: *KSh ${p.price.toLocaleString()}* - from tashanest.co.ke\n📂 Category: ${p.cat}\n${p.tag?'🔥 '+p.tag+'\n':''}🌐 See it: tashanest.co.ke\n\nTo order reply: *ORDER ${p.name}*\nTo pay reply: *8*\nOr type *MENU*`;
  }
  if(found.length>1){
    let list = found.slice(0,8).map(p=>`• ${p.name} - *KSh ${p.price.toLocaleString()}*`).join('\n');
    return `Found ${found.length} matching "${text}":\n\n${list}\n\nType the full name for details.\nType *MENU* for categories`;
  }
  return `Sorry, I didn't find "${text}" 😅\n\nWe have: Chairs, Blenders, Curtains, Duvets, Fridges, Cookers, Dispensers, Dinner Sets & more.\n\nType *MENU* to see all\nOr type *9* to talk to human on 0793705108`;
}

const VERIFY_TOKEN = "tasha123";
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const PHONE_ID = process.env.PHONE_ID;

app.get('/webhook', (req,res)=>{ if(req.query['hub.verify_token']===VERIFY_TOKEN) res.send(req.query['hub.challenge']); else res.sendStatus(403); });

app.post('/webhook', async (req,res)=>{
  try{
    let msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if(msg?.type==='text'){
      let reply = handleMessage(msg.text.body);
      await axios.post(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`,{ messaging_product:"whatsapp", to: msg.from, text:{body: reply} },{headers:{Authorization:`Bearer ${WHATSAPP_TOKEN}`}});
    }
  }catch(e){ console.log(e.message) }
  res.sendStatus(200);
});

app.get('/', (req,res)=>res.send('Tasha Nest Bot LIVE ✅ - '+PRODUCTS.length+' products - Paybill 247247'));
app.listen(process.env.PORT||3000, ()=>console.log('Bot running'));
