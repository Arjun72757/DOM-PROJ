
var counter=document.querySelector(".counter h1")
var inc=document.querySelector(".inc")
var desc=document.querySelector(".desc")
var reset=document.querySelector(".reset")
var a=0
inc.addEventListener("click",function(){
    a++
    counter.innerHTML=a
})
desc.addEventListener("click",function(){
    a--
    counter.innerHTML=a
})
reset.addEventListener("click",function(){
    a=0
    counter.innerHTML=a
})

