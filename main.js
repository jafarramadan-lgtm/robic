 let bas=document.querySelector('.basic');
 let i1=document.querySelector(".i1");
  let i2=document.querySelector(".i2");

 
let a=false;
 bas.addEventListener("click",function(){
   if(!a){
      i1.style.color="black"
        i2.style.color="white"
i2.style.transform="rotateX(-180deg)"
   i1.style.transform="rotateX(180deg)"


   bas.style.transform= `rotateX(180deg) rotateY(360deg)   `
   a=true;   
}
else{
      i1.style.color="white"
    i2.style.color="black"
 i2.style.transform="rotateX(-360deg)"
    i1.style.transform="rotateX(360deg)"


      bas.style.transform=`rotateX(20deg) rotateY(30deg) rotateZ(10deg) `
       a=false;

}
 })
 
 