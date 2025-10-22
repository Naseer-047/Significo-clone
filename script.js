function homepageAnimation(){
    gsap.set(".slidesm",{scale:5})
 
var tl= gsap.timeline( {
    scrollTrigger:{
        trigger:".home",
        start:"top top",
        end:"bottom bottom",
        scrub:.5,
    }
} )

tl.to(".vdodiv",{
    '--clip':"0%",
    ease: Power2,
    duration: 2
},'a' )

.to(".slidesm",{
    scale:1,
    ease: Power2,
    duration:2,
},'a')

tl.to(".lft",{
    xPercent:-10,
    stagger:.03,
    ease: Power4,
    duration:2,
},'b')
tl.to(".rgt",{
    xPercent:10,
    stagger:.03,
    ease: Power4,
    duration:2,
},'b')
}
function realPageAnimation(){
gsap.to(".slide",{
    scrollTrigger:{
        trigger:".real",
        start:"top top",
        end:"bottom bottom",
        scrub:3,
    },
    xPercent:-200,
    ease:Power4,
    duration:2,
});
}
function teamAnimation(){
    document.querySelectorAll(".listelem")
.forEach(function(el){
    el.addEventListener("mousemove",function(dets){
      console.log();
     
        
        gsap.to(this.querySelector(".picture"),{opacity:1,Power4,x: gsap.utils.mapRange(0,window.innerWidth,-200,+200,dets.clientX) , duratio:.5 })
    })
    el.addEventListener("mouseleave",function(dets){
         gsap.to(this.querySelector(".picture"),{opacity:0,Power4,duratio:.5 })
    })
})
}
function paraAnimation(){
    var clutter="";
document.querySelector('.textpara')
.textContent.split("")
.forEach(function(e){
    if(e===" ") clutter+=`<span>&nbsp;</span>`
    clutter+=`<span>${e}</span>`
})
document.querySelector('.textpara').innerHTML=clutter;

gsap.set(".textpara span",{opacity:.1})
gsap.to(".textpara span",{
    scrollTrigger:{
        trigger:'.para',
        
        start:"top 40%",
        end:"bottem 90%",
        scrub:0.2,
    },
    opacity:1,
    stagger:.03,
    
    duration:10
})
}
 function loco(){
    (function () {
        const locomotiveScroll = new LocomotiveScroll();
    })();
}
function capsulesAnimation(){
    gsap.to(".capsule:nth-child(2)", 
        {
            scrollTrigger:{
                trigger:".capsules",
                start:"top 70%",
                end:"bottom bottom",
               
                scrub:1
            },
            y:0,
            ease: Power4
        }
    )
}
// After gsap and ScrollTrigger are loaded and registered
document.querySelectorAll(".section").forEach((section) => {
  ScrollTrigger.create({
    trigger: section,            // fix: was "teigger"
    start: "top 50%",
    end: "bottom 50%",
    // markers: true,            // debug if needed
    onEnter() {
      const theme = section.dataset.color; // e.g., "black" | "white" | "salmon" | "cyan"
      if (theme) document.body.setAttribute("theme", theme);
    },
    onEnterBack() {
      const theme = section.dataset.color;
      if (theme) document.body.setAttribute("theme", theme);
    }
  });
});

capsulesAnimation();
loco();
homepageAnimation();
realPageAnimation();
teamAnimation();
paraAnimation();
