// Hero background slider (non-intrusive, preserves layout)
document.addEventListener("DOMContentLoaded", function(){
  function initHeroSlider(containerSelector, imageUrls, intervalMs){
    const container = document.querySelector(containerSelector);
    if (!container || !imageUrls || imageUrls.length === 0) return;

    // Ensure the container can host absolute slides
    const host = container;
    host.style.position = host.style.position || "absolute"; // already absolute in CSS
    host.style.overflow = host.style.overflow || "hidden";

    // Create two layers for crossfade
    const slideA = document.createElement("div");
    const slideB = document.createElement("div");

    [slideA, slideB].forEach(slide => {
      slide.style.position = "absolute";
      slide.style.top = "0";
      slide.style.left = "0";
      slide.style.right = "0";
      slide.style.bottom = "0";
      slide.style.backgroundSize = "cover";
      slide.style.backgroundPosition = "center";
      slide.style.backgroundRepeat = "no-repeat";
      slide.style.transition = "opacity 800ms ease";
      slide.style.opacity = "0";
      slide.style.zIndex = "1"; // below .hero-content (z-index:2)
    });

    host.appendChild(slideA);
    host.appendChild(slideB);

    // Indicators
    const indicators = document.createElement("div");
    indicators.className = "hero-indicators";
    const dots = imageUrls.map((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${i+1}`);
      dot.addEventListener("click", () => goTo(i));
      indicators.appendChild(dot);
      return dot;
    });
    // mount indicators as sibling to host if hero section exists, else on host
    const heroSection = host.closest('.hero');
    (heroSection || host).appendChild(indicators);

    let index = 0;
    slideA.style.backgroundImage = `url(${imageUrls[0]})`;
    slideA.style.opacity = "1";
    let showingA = true;

    function setActiveDot(){
      dots.forEach((d, i) => d.classList.toggle('active', i === index));
    }

    function swap(){
      if (showingA){
        slideB.style.backgroundImage = `url(${imageUrls[index]})`;
        // bring B in
        slideB.style.opacity = "1";
        slideA.style.opacity = "0";
      } else {
        slideA.style.backgroundImage = `url(${imageUrls[index]})`;
        // bring A in
        slideA.style.opacity = "1";
        slideB.style.opacity = "0";
      }
      showingA = !showingA;
      setActiveDot();
    }

    function next(){
      index = (index + 1) % imageUrls.length;
      swap();
    }

    function goTo(targetIndex){
      if (targetIndex === index) return;
      index = targetIndex % imageUrls.length;
      swap();
    }

    setInterval(next, intervalMs || 5000);
  }

  // Initialize sliders per page if the element exists
  // Home
  initHeroSlider(
    ".hero-image",
    [
      "https://images.pexels.com/photos/7780086/pexels-photo-7780086.jpeg",
      "https://i.pinimg.com/1200x/44/77/ce/4477ce0d71d6fc5b6c8a98df7943b3a2.jpg",
      "https://images.unsplash.com/photo-1656653121475-e33829581294?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    5000
  );

  // About
  initHeroSlider(
    ".about-image",
    [
      "https://images.unsplash.com/photo-1580086319619-3ed498161c77?auto=format&fit=crop&w=2070&q=80",
      "https://images.pexels.com/photos/7991568/pexels-photo-7991568.jpeg",
      "https://images.pexels.com/photos/4754140/pexels-photo-4754140.jpeg"
    ],
    5000
  );

  // Classes
  initHeroSlider(
    ".classes-image",
    [
      "https://images.pexels.com/photos/7988768/pexels-photo-7988768.jpeg",
      "https://images.pexels.com/photos/4754140/pexels-photo-4754140.jpeg",
      "https://images.pexels.com/photos/4761668/pexels-photo-4761668.jpeg"
    ],
    5000
  );

  // Membership
  initHeroSlider(
    ".membership-image",
    [
      "images/membershipimg2.png",
      "https://i.pinimg.com/1200x/6b/da/bf/6bdabf180179c0a30fd9d3451a20c41c.jpg",
      "https://static.vecteezy.com/system/resources/previews/058/074/193/non_2x/a-man-in-a-karate-stance-with-smoke-coming-out-of-his-hands-free-photo.jpeg"
    ],
    5000
  );

  // Instructors
  initHeroSlider(
    ".instructors-image",
    [
      "images/instructor3.png",
      "https://images.pexels.com/photos/1552106/pexels-photo-1552106.jpeg",
      "https://images.unsplash.com/photo-1723164965274-5262a095ac54?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    5000
  );

  // Facilities
  initHeroSlider(
    ".facilityy-image",
    [
      "images/facility2.jpg",
      "https://images.unsplash.com/photo-1700784795176-7ff886439d79?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg"
    ],
    5000
  );

  // Contact
  initHeroSlider(
    ".contactus-image",
    [
      "https://images.pexels.com/photos/7045573/pexels-photo-7045573.jpeg",
      "https://images.unsplash.com/photo-1688521010779-5a04998b6d1d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
    ],
    5000
  );
});

// Scroll reveal for elements marked with .reveal-on-scroll
(function(){
  function initReveal(){
    var elements = document.querySelectorAll('.reveal-on-scroll');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)){
      for (var i = 0; i < elements.length; i++){
        elements[i].classList.add('is-visible');
      }
      return;
    }

    var observer = new IntersectionObserver(function(entries, obs){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    for (var j = 0; j < elements.length; j++){
      observer.observe(elements[j]);
    }
  }

  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initReveal);
  } else {
    initReveal();
  }
})();