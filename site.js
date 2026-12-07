(function(){
var P=[["index.html","Home"],["programs.html","Programs"],["games.html","Games"],["sponsor.html","Sponsor"],["contact.html","Contact"]];
var cur=location.pathname.split("/").pop()||"index.html";
var nav=P.map(function(p){var c=p[0]==cur||(cur==""&&p[0]=="index.html")?"on":"";if(p[1]=="Sponsor")c+=" cta";return '<a class="'+c+'" href="'+p[0]+'">'+p[1]+'</a>'}).join("");
document.getElementById("hdr").innerHTML='<header><div class="wrap"><a href="index.html" aria-label="Deus Vult Sport Education home"><img src="images/logo.png" alt="Deus Vult Sport Education"></a><nav aria-label="Main">'+nav+'</nav></div></header>';
document.getElementById("ftr").innerHTML='<footer><div class="wrap"><div><p><strong style="color:#fff">Deus Vult Sport Education</strong><br>Entebbe, Uganda &middot; Deusvult@educationsport.com</p><p style="margin-top:10px"><em>&ldquo;If the Lord wills it, we will live to do this or that.&rdquo; James 4:15</em></p></div><div>'+P.map(function(p){return '<a href="'+p[0]+'">'+p[1]+'</a>'}).join("")+'<p style="margin-top:10px">&copy; 2026 Deus Vult Sport Education</p></div></div></footer>';
function esc(s){return String(s||"").replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var all=(window.GAMES||[]).slice().sort(function(a,b){return a.date<b.date?-1:1});
var today=new Date().toISOString().slice(0,10);
var up=all.filter(function(g){return g.date>=today}),past=all.filter(function(g){return g.date<today}).reverse();
function fmt(d){return new Date(d+"T12:00:00").toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}
function card(g,p){return '<div class="game'+(p?' past':'')+'"><div class="d">'+esc(fmt(g.date))+'</div><div><h3>'+esc(g.home)+' vs '+esc(g.away)+'</h3><p>'+esc(g.time)+' &middot; '+esc(g.venue)+(g.note?' &middot; '+esc(g.note):'')+'</p></div></div>'}
document.querySelectorAll("[data-games]").forEach(function(el){
var k=el.getAttribute("data-games");
if(k=="upcoming")el.innerHTML=up.length?up.map(function(g){return card(g)}).join(""):'<div class="empty">No games are scheduled right now. Check back soon, or follow us for announcements.</div>';
if(k=="past")el.innerHTML=past.length?past.map(function(g){return card(g,1)}).join(""):'<div class="empty">Past results will appear here after each game.</div>';
if(k=="next"){if(up.length)el.innerHTML='<span class="tag">Next game</span>'+card(up[0]);else el.parentNode.style.display="none"}
});
var f=document.getElementById("enq");
if(f)f.addEventListener("submit",function(e){e.preventDefault();var d=new FormData(f);var b="Name: "+d.get("n")+"\nOrganisation: "+d.get("o")+"\nPhone: "+d.get("p")+"\n\n"+d.get("m");location.href="mailto:Deusvult@educationsport.com?subject="+encodeURIComponent(d.get("t")+" - "+d.get("n"))+"&body="+encodeURIComponent(b)});
})();
