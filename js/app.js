// ShopKart frontend logic: cart (localStorage), rendering, search, filter, sort.
const CART_KEY = "shopkart_cart_v1";
const inr = n => "₹" + n.toLocaleString("en-IN");
const getCart = () => { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e){ return []; } };
const saveCart = cart => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartCount(); };
function updateCartCount(){
  const count = getCart().reduce((s,i)=>s+i.qty,0);
  document.querySelectorAll(".cartcount").forEach(el=>el.textContent=count);
}
function toast(msg){
  let t=document.querySelector(".toast");
  if(!t){ t=document.createElement("div"); t.className="toast"; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),2600);
}
function addToCart(id){
  const cart=getCart(); const item=cart.find(i=>i.id===id);
  if(item) item.qty++; else cart.push({id:id,qty:1});
  saveCart(cart);
  const p=PRODUCTS.find(x=>x.id===id);
  toast("Added to cart: "+(p?p.name:"Product"));
}
function setQty(id,qty){
  let cart=getCart();
  if(qty<=0) cart=cart.filter(i=>i.id!==id);
  else cart.forEach(i=>{ if(i.id===id) i.qty=qty; });
  saveCart(cart); renderCart(); renderSummary();
}
function cartDetailed(){
  return getCart().map(i=>({...PRODUCTS.find(p=>p.id===i.id), qty:i.qty})).filter(x=>x.id);
}
function cartTotals(){
  const items=cartDetailed();
  const subtotal=items.reduce((s,i)=>s+i.price*i.qty,0);
  const mrpTotal=items.reduce((s,i)=>s+i.mrp*i.qty,0);
  const delivery=subtotal===0||subtotal>=999?0:79;
  return {items,subtotal,mrpTotal,savings:mrpTotal-subtotal,delivery,total:subtotal+delivery,count:items.reduce((s,i)=>s+i.qty,0)};
}
function stars(r){ const full=Math.round(r); return "★".repeat(full)+"☆".repeat(5-full); }
function productCard(p){
  const off=Math.round((1-p.price/p.mrp)*100);
  return `<article class="card">
    <div class="thumb" style="background:${p.color}">${p.badge?`<span class="badge">${p.badge}</span>`:""}<span>${p.icon}</span></div>
    <div class="card-body">
      <div class="brand">${p.brand} · ${p.category}</div>
      <h3>${p.name}</h3>
      <div class="rating">${stars(p.rating)} ${p.rating} <span>(${p.reviews.toLocaleString("en-IN")})</span></div>
      <div><span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${off}% off</span></div>
      <div class="actions"><button class="view" onclick="viewProduct(${p.id})">View</button><button class="add" onclick="addToCart(${p.id})">Add to Cart</button></div>
    </div></article>`;
}
function viewProduct(id){
  const p=PRODUCTS.find(x=>x.id===id); if(!p) return;
  const off=Math.round((1-p.price/p.mrp)*100);
  document.getElementById("modalContent").innerHTML=`
   <div class="modal-grid">
     <div class="modal-thumb" style="background:${p.color}">${p.icon}</div>
     <div>
       <div class="brand">${p.brand} · ${p.category}</div>
       <h2 style="color:var(--navy);margin:.4rem 0">${p.name}</h2>
       <div class="rating">${stars(p.rating)} ${p.rating} <span>(${p.reviews.toLocaleString("en-IN")} reviews)</span></div>
       <p style="color:var(--muted);margin:.8rem 0">${p.desc}</p>
       <div><span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${off}% off</span></div>
       <p style="margin:.7rem 0;color:var(--green);font-weight:750">In Stock · Free delivery above ₹999</p>
       <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
       <a class="btn outline" href="cart.html" style="margin-left:.5rem">Go to Cart</a>
     </div>
   </div>`;
  document.getElementById("productModal").classList.add("open");
}
function closeModal(){ document.getElementById("productModal").classList.remove("open"); }

// Home: featured products
function renderFeatured(){
  const el=document.getElementById("featuredGrid"); if(!el) return;
  el.innerHTML=[...PRODUCTS].sort((a,b)=>b.rating-a.rating).slice(0,8).map(productCard).join("");
}
// Shop page: search + category + sort
let shopState={category:"All",query:"",sort:"featured"};
function renderShop(){
  const el=document.getElementById("shopGrid"); if(!el) return;
  let list=PRODUCTS.filter(p=>
    (shopState.category==="All"||p.category===shopState.category) &&
    (p.name+" "+p.brand+" "+p.category).toLowerCase().includes(shopState.query.toLowerCase()));
  if(shopState.sort==="price-low") list.sort((a,b)=>a.price-b.price);
  if(shopState.sort==="price-high") list.sort((a,b)=>b.price-a.price);
  if(shopState.sort==="rating") list.sort((a,b)=>b.rating-a.rating);
  if(shopState.sort==="discount") list.sort((a,b)=>(1-b.price/b.mrp)-(1-a.price/a.mrp));
  el.innerHTML=list.length?list.map(productCard).join(""):`<div class="empty" style="grid-column:1/-1"><div class="icon">🔍</div><h3>No products found</h3><p>Try a different search or category.</p></div>`;
  const c=document.getElementById("resultCount"); if(c) c.textContent=list.length+" products found";
}
function initShop(){
  const chips=document.getElementById("categoryChips"); if(!chips) return;
  const params=new URLSearchParams(location.search);
  shopState.category=params.get("category")||"All";
  shopState.query=params.get("q")||"";
  const q=document.getElementById("shopSearch"); if(q) q.value=shopState.query;
  chips.innerHTML=CATEGORIES.map(c=>`<button class="chip ${c===shopState.category?'active':''}" data-cat="${c}">${c}</button>`).join("");
  chips.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{
    shopState.category=b.dataset.cat;
    chips.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));
    renderShop();
  });
  if(q) q.addEventListener("input",()=>{shopState.query=q.value;renderShop();});
  const s=document.getElementById("sortSelect");
  if(s) s.addEventListener("change",()=>{shopState.sort=s.value;renderShop();});
  renderShop();
}
// Cart page
function renderCart(){
  const el=document.getElementById("cartItems"); if(!el) return;
  const {items}=cartTotals();
  if(!items.length){
    el.innerHTML=`<div class="empty"><div class="icon">🛒</div><h3>Your cart is empty</h3><p>Add some products from the shop.</p><br><a class="btn" href="shop.html">Continue Shopping</a></div>`;
    return;
  }
  el.innerHTML=items.map(i=>`
   <div class="cart-row">
     <div class="cart-thumb" style="background:${i.color}">${i.icon}</div>
     <div><div class="brand">${i.brand}</div><b>${i.name}</b>
       <div>${inr(i.price)} <span class="mrp">${inr(i.mrp)}</span></div>
       <div class="qty"><button onclick="setQty(${i.id},${i.qty-1})">−</button><b>${i.qty}</b><button onclick="setQty(${i.id},${i.qty+1})">+</button>
       <button class="remove" onclick="setQty(${i.id},0)">Remove</button></div>
     </div>
     <b>${inr(i.price*i.qty)}</b>
   </div>`).join("");
}
function renderSummary(){
  const el=document.getElementById("orderSummary"); if(!el) return;
  const t=cartTotals();
  el.innerHTML=`
    <div class="summary-row"><span>Items (${t.count})</span><span>${inr(t.subtotal)}</span></div>
    <div class="summary-row"><span>MRP Total</span><span>${inr(t.mrpTotal)}</span></div>
    <div class="summary-row"><span>You Save</span><span class="free">− ${inr(t.savings)}</span></div>
    <div class="summary-row"><span>Delivery</span><span>${t.delivery===0?'<span class="free">FREE</span>':inr(t.delivery)}</span></div>
    <div class="summary-row total"><span>Total Payable</span><span>${inr(t.total)}</span></div>
    <p style="color:var(--muted);font-size:.9rem;margin-top:.6rem">Free delivery on orders above ₹999. Demo checkout — no real payment is taken.</p>`;
}
// Header search (all pages): go to shop with query
function initHeaderSearch(){
  document.querySelectorAll(".searchbox").forEach(f=>{
    f.addEventListener("submit",e=>{
      e.preventDefault();
      const q=f.querySelector("input").value.trim();
      location.href="shop.html"+(q?("?q="+encodeURIComponent(q)):"");
    });
  });
}
document.addEventListener("DOMContentLoaded",()=>{
  updateCartCount(); renderFeatured(); initShop(); renderCart(); renderSummary(); initHeaderSearch();
  const modal=document.getElementById("productModal");
  if(modal) modal.addEventListener("click",e=>{ if(e.target===modal) closeModal(); });
});
