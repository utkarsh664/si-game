let gameSeq=[];
let userSeq=[];
let btns=["red", "green","purple","blue"];
let started=false;
let level=0;
let highestsc=0;
let h3=document.querySelector("h3");
document.addEventListener("keypress",function(){
if(started==false){
started=true;
levelup()
}
});
function btnflash(btn){
btn.classList.add("flash");
setTimeout(function(){
btn.classList.remove("flash");
},500);
}
function userflash(btn){
btn.classList.add("userflash");
setTimeout(function(){
btn.classList.remove("userflash");
},50);
}
let levelup=function(){
userSeq=[];
level++;
h3.innerText=`Level ${level}`;
let randbtns=btns[Math.floor(Math.random()*4)];
gameSeq.push(randbtns);
let randcolor=document.querySelector(`.${randbtns}`);
btnflash(randcolor);
}
function checkans(idx){
if(gameSeq[idx]==userSeq[idx]){
if(gameSeq.length==userSeq.length){
setTimeout(levelup(),100);
}
}
else{
if(level>highestsc){
highestsc=level;
}
h3.innerHTML=`OOPS! Game Over Your score was <b>${level} </b> and highest score was<b> ${highestsc} </b><br>press any key to start`
started=false;
gameSeq=[];
userSeq=[];
level=0;
}
}
function btnpress(){
let btn =this;
userflash(btn);
let userColor=btn.getAttribute("id");
userSeq.push(userColor);
checkans(userSeq.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
btn.addEventListener("click",btnpress);
}