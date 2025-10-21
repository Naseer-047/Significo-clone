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
homepageAnimation();
realPageAnimation();
teamAnimation();


