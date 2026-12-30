/* MOCKUP ONLY: color look switcher for the sponsor pages. Remove before merging. */
(function(){
var L=[["a","A: Color blocks"],["b","B: Evening river"],["c","C: Soft meadow"],["now","Current"]];
var ok=function(v){return L.some(function(l){return l[0]===v})};
var look=new URLSearchParams(location.search).get("look");
if(!ok(look))look="a";
var root=document.documentElement;
root.dataset.look=look;
root.dataset.page=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop()||"home";
var PAGES=/^\/(sponsors|donate)\//;
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll("a[href]").forEach(function(a){
    var h=a.getAttribute("href");
    if(PAGES.test(h))a.setAttribute("href",h+"?look="+look);
  });
  var n=document.createElement("nav");
  n.className="looks";n.setAttribute("aria-label","Mockup color looks");
  n.innerHTML="<b>Mockup</b>"+L.map(function(l){
    return '<a href="'+location.pathname+'?look='+l[0]+'"'+(l[0]===look?' aria-current="true"':"")+">"+l[1]+"</a>"}).join("");
  document.body.appendChild(n);
});
})();
