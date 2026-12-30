/* Modellauswahl für die Wartungsanleitungen. Merkt sich die Wahl im Browser (localStorage, kein Cookie). */
(function(){
  var K="os-modell", v="";
  try{v=localStorage.getItem(K)||"";}catch(e){}
  var sels=document.querySelectorAll("select.mwahl");
  function apply(x){
    document.documentElement.setAttribute("data-modell",x);
    document.querySelectorAll("[data-m]").forEach(function(el){
      el.hidden=!!x&&(" "+el.getAttribute("data-m")+" ").indexOf(" "+x+" ")<0;
    });
    var name="";
    sels.forEach(function(s){s.value=x;if(s.selectedIndex>=0&&x)name=s.options[s.selectedIndex].text;});
    document.querySelectorAll(".mnow").forEach(function(n){n.textContent=x?"Gezeigt für: "+name:"Gezeigt: alle Modelle";});
  }
  sels.forEach(function(s){s.addEventListener("change",function(){v=s.value;try{v?localStorage.setItem(K,v):localStorage.removeItem(K);}catch(e){}apply(v);});});
  apply(v);
})();
