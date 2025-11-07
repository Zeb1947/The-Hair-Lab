// Slider
const slides = document.querySelectorAll('.slide');
let current = 0;

function showSlide(i){
    slides.forEach((s,index)=>{
        s.classList.toggle('active', index===i);
    });
}

document.querySelector('.next').addEventListener('click', ()=>{
    current = (current+1) % slides.length;
    showSlide(current);
});
document.querySelector('.prev').addEventListener('click', ()=>{
    current = (current-1+slides.length)%slides.length;
    showSlide(current);
});

// Auto-slide every 6s
setInterval(()=>{
    current = (current+1) % slides.length;
    showSlide(current);
}, 6000);

// Scroll fade-in
const sections = document.querySelectorAll('.section, .hero-slider');
const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity=1;
            entry.target.style.transform='translateY(0)';
        }
    });
},{threshold:0.1});
sections.forEach(s=>{
    s.style.opacity=0;
    s.style.transform='translateY(30px)';
    observer.observe(s);
});
