const PRODUCTS=[
{id:1,photo:"paracetamol",name:"Paracetamol 500 mg",cat:"Pain & fever",price:30,rx:false,img:"tablets",note:"Strip of 15 tablets"},
{id:2,photo:"cough-syrup",name:"Cough Syrup (dry cough)",cat:"Cold & cough",price:95,rx:false,img:"syrup",note:"100 ml bottle"},
{id:3,photo:"antiseptic-cream",name:"Antiseptic Cream",cat:"Skin care",price:55,rx:false,img:"cream",note:"20 g tube"},
{id:4,photo:"thermometer",name:"Digital Thermometer",cat:"Devices",price:150,rx:false,img:"device",note:"Fast 10-second reading"},
{id:5,photo:"amoxicillin",name:"Amoxicillin 500 mg",cat:"Antibiotics",price:120,rx:true,img:"tablets",note:"Strip of 10 capsules"},
{id:6,photo:"ors",name:"Oral Rehydration Salts",cat:"Digestive",price:22,rx:false,img:"cream",note:"Pack of 5 sachets"},
{id:7,photo:"metformin",name:"Metformin 500 mg",cat:"Diabetes",price:48,rx:true,img:"tablets",note:"Strip of 20 tablets"},
{id:8,photo:"bp-monitor",name:"Blood Pressure Monitor",cat:"Devices",price:1450,rx:false,img:"device",note:"Upper-arm, automatic"},
{id:9,photo:"antacid",name:"Antacid Liquid",cat:"Digestive",price:85,rx:false,img:"syrup",note:"170 ml bottle"}];
const $=s=>document.querySelector(s);
let cart={},cat="All",q="";
try{cart=JSON.parse(localStorage.getItem("cart"))||{}}catch(e){}
const inr=n=>"₹"+n.toLocaleString("en-IN");
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
function renderChips(){const cats=["All",...new Set(PRODUCTS.map(p=>p.cat))];
$("#chips").innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join("");
document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.c;renderChips();renderProducts()})}
function renderProducts(){
const list=PRODUCTS.filter(p=>(cat==="All"||p.cat===cat)&&p.name.toLowerCase().includes(q));
$("#products").innerHTML=list.length?list.map(p=>`<article class="card"><img src="images/products/${p.photo}.jpg" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='images/${p.img}.svg'"><div>
${p.rx?'<span class="rx">Prescription needed</span>':""}<h3>${p.name}</h3><small>${p.note}</small>
<span class="price">${inr(p.price)}</span><button class="btn" data-id="${p.id}">Add to cart</button></div></article>`).join(""):"<p>No medicines match your search. Try a different name or category.</p>";
document.querySelectorAll("#products .btn").forEach(b=>b.onclick=()=>add(+b.dataset.id))}
function save(){try{localStorage.setItem("cart",JSON.stringify(cart))}catch(e){}renderCart()}
function add(id){cart[id]=(cart[id]||0)+1;save();toast("Added to cart")}
function change(id,d){cart[id]+=d;if(cart[id]<=0)delete cart[id];save()}
function renderCart(){const items=Object.entries(cart).map(([id,n])=>({p:PRODUCTS.find(x=>x.id==id),n})).filter(i=>i.p);
$("#count").textContent=items.reduce((a,i)=>a+i.n,0);
$("#items").innerHTML=items.length?items.map(({p,n})=>`<li><span>${p.name}<br><small>${inr(p.price)}${p.rx?" · needs prescription":""}</small></span>
<span class="qty"><button aria-label="Remove one ${p.name}" onclick="change(${p.id},-1)">−</button> ${n} <button aria-label="Add one ${p.name}" onclick="change(${p.id},1)">+</button></span></li>`).join(""):"<li>Your cart is empty. Add a medicine to get started.</li>";
$("#total").textContent=inr(items.reduce((a,i)=>a+i.p.price*i.n,0));
$("#rxnote").hidden=!items.some(i=>i.p.rx)}
$("#search").oninput=e=>{q=e.target.value.trim().toLowerCase();renderProducts()};
$("#openCart").onclick=()=>$("#drawer").classList.add("open");
$("#closeCart").onclick=()=>$("#drawer").classList.remove("open");
$("#checkout").onclick=()=>{if(!Object.keys(cart).length)return toast("Your cart is empty");
const rx=Object.keys(cart).some(id=>PRODUCTS.find(p=>p.id==id).rx);
toast(rx?"Upload your prescription to continue":"Demo only: checkout is not connected")};
renderChips();renderProducts();renderCart();
