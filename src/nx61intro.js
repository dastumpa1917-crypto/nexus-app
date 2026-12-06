(function(){if(typeof profileSheet!=="function")return;var orig=profileSheet;var OWNER=31,lastAt=0,busy=false;
function intro(){if(busy)return;busy=true;
var v=document.createElement("video");v.className="nx61v";v.muted=true;v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");v.preload="auto";
var ready=false,dead=false;
function fail(){if(dead)return;dead=true;busy=false;try{v.removeAttribute("src");v.load()}catch(e){}}
v.addEventListener("canplaythrough",function(){if(ready||dead)return;ready=true;show()});
v.addEventListener("error",fail);
v.src="fx/nx61_intro.mp4";try{v.load()}catch(e){}
setTimeout(function(){if(!ready)fail()},3000);
function show(){var ov=document.createElement("div");ov.className="nx61ov";
ov.innerHTML='<div class="nx61c"><i></i><i></i><i></i><i></i><i></i></div><button class="nx61skip" type="button">Skip</button>';
ov.insertBefore(v,ov.querySelector(".nx61skip"));document.body.appendChild(ov);
var done=false,last=-1,stall=0,tm;
function end(){if(done)return;done=true;clearInterval(tm);busy=false;ov.classList.add("out");setTimeout(function(){ov.remove()},500)}
ov.querySelector(".nx61skip").onclick=function(e){e.stopPropagation();end()};
setTimeout(function(){if(done)return;ov.classList.add("play");try{var p=v.play();if(p&&p.catch)p.catch(end)}catch(e){end()}},1500);
tm=setInterval(function(){if(!ov.classList.contains("play"))return;if(v.currentTime===last){if(++stall>=3)end()}else{stall=0;last=v.currentTime}},700);
v.onended=end;v.onerror=end;setTimeout(end,11000)}}
window.profileSheet=profileSheet=async function(uid){var r=await orig.apply(this,arguments);try{if(+uid===OWNER&&Date.now()-lastAt>4000){lastAt=Date.now();intro()}}catch(e){}return r};
if(typeof renderProfileTab==="function"){var op=renderProfileTab,lastP=0;renderProfileTab=function(){var r=op.apply(this,arguments);try{if(Date.now()-lastP>30000&&!document.querySelector(".nx61ov")){lastP=Date.now();intro()}}catch(e){}return r}}
})();
