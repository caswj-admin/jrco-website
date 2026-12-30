/* Design switcher for the Sponsors page, used while the design is being chosen. Remove before opening the page to the public. */
(function(){
var L=[["tops","1: Color tops"],["rows","2: Rows"],["tiles","3: Big tiles"],["live","Live now"]];
var ways=new URLSearchParams(location.search).get("ways");
if(!L.some(function(l){return l[0]===ways}))ways="tops";
var root=document.documentElement;
root.dataset.look="a";
root.dataset.ways=ways;
root.dataset.page=location.pathname.replace(/index\.html$/,"").split("/").filter(Boolean).pop();
document.addEventListener("DOMContentLoaded",function(){
  document.querySelectorAll('a[href^="/sponsors/"]').forEach(function(a){a.setAttribute("href",a.getAttribute("href")+"?ways="+ways)});
  if(root.dataset.page!=="sponsors")return;
  var n=document.createElement("nav");
  n.className="looks";n.setAttribute("aria-label","Ways to sponsor designs");
  n.innerHTML=L.map(function(l){
    return '<a href="?ways='+l[0]+'#opportunities"'+(l[0]===ways?' aria-current="true"':"")+">"+l[1]+"</a>"}).join("");
  document.body.appendChild(n);
});
})();
