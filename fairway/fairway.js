document.addEventListener("DOMContentLoaded", ()=>{

const Menu= document.getElementById("menu")
const dropDown= document.getElementById("MenuDropdown")
const BigMenu =document.getElementById("LgScreen")

let isClickSetup = false;
let isHoverSetup = false;

function sm(){
    if (!isClickSetup){
        isClickSetup= true;
            Menu.addEventListener("click", ()=>{
    const mobile= window.innerWidth < 1024;

    if (mobile){
        dropDown.classList.toggle("hidden")
        BigMenu.classList.add("hidden")
    }
 });
    }

}


 function lg (){
     if(window.innerWidth >= 1024 && !isHoverSetup){
        isHoverSetup = true;

    Menu.addEventListener("mouseenter", ()=>{
        if(window.innerWidth >= 1024){
        BigMenu.classList.remove("hidden")
        dropDown.classList.add("hidden")   
        }
        
    })

    Menu.addEventListener("mouseleave", ()=>{
        setTimeout(() =>{
            if(!BigMenu.matches(":hover")&& !Menu.matches(":hover")){
                BigMenu.classList.add("hidden")
            }
        },200)
    })
    BigMenu.addEventListener("mouseenter", () => {
        if (window.innerWidth >=1024){
      BigMenu.classList.remove("hidden");
        }
    });  
    }

    BigMenu.addEventListener("mouseleave", () => {
      BigMenu.classList.add("hidden");
    });

    
 }
 sm();
lg();

window.addEventListener("resize", () => {
    dropDown.classList.add("hidden");
    BigMenu.classList.add("hidden");


   const isNowLarge = window.innerWidth >= 1024;
        if (isNowLarge && !isHoverSetup) {
            setupLargeScreen();
        } else if (!isNowLarge) {
            isHoverSetup = false;
        }
});
})


