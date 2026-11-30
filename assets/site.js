(function(){
var mb=document.querySelector('.menubtn'),nav=document.getElementById('mainnav');
if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'Close':'Menu';});}
document.querySelectorAll('.dropbtn').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.hasdrop.open').forEach(function(l){l.classList.remove('open');});if(nav&&nav.classList.contains('open')){nav.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='Menu';}}});
})();
