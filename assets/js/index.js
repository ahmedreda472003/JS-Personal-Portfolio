// ^ Write your JavaScript code here

var fontAlexandria = "Alexandria, sans-serif";
var fontTajawal = "Tajawal, sans-serif";
var fontCairo = "Cairo, sans-serif";
var primaryFont = fontTajawal ;


var colors = [
  {
    primary: "#7C3AED",
    secondary: "#A78BFA",
    accent: "#EC4899",
  },
  {
    primary: "#2563EB",
    secondary: "#60A5FA",
    accent: "#06B6D4",
  },
  {
    primary: "#059669",
    secondary: "#34D399",
    accent: "#14B8A6",
  },
  {
    primary: "#EA580C",
    secondary: "#FB923C",
    accent: "#F59E0B",
  },
  {
    primary: "#E11D48",
    secondary: "#FB7185",
    accent: "#C084FC",
  },
  {
    primary: "#4F46E5",
    secondary: "#818CF8",
    accent: "#A855F7",
  },
];
var primaryColor = 5 ;


//^ carousel
var currentIndex = 0;
var visibleItems = 3;

//^         دارك مود ولايت مود
var btnDarkMode = document.getElementById("theme-toggle-button");

//^       سايد بار
var settingsToggleBtn = document.getElementById("settings-toggle");
var settingSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var resetSettings = document.getElementById("reset-settings");

//^            الخطوط
var buttonAlexandria = document.getElementById("buttonAlexandria");
var buttonTajawal = document.getElementById("buttonTajawal");
var buttonCairo = document.getElementById("buttonCairo");

//^            الالوان
var themeColors = document.getElementById("theme-colors-grid");

//^           اسكرول توب
var scrollToTop = document.getElementById("scroll-to-top")


//^       معرض المشاريع
var parentProjects = document.getElementById("portfolio-grid");
var btns = document.getElementById("portfolio-filters");

//^       (carousel)   اراء العملاء
var testimonialsCarousel = document.getElementById("testimonials-carousel");
var nextTestimonial = document.getElementById("next-testimonial");
var prevTestimonial = document.getElementById("prev-testimonial");
var carouselIndicators = document.getElementById("carousel-indicators");

//^ back font local server
if (localStorage.getItem("font")) {
  var localFont = localStorage.getItem("font");
  document.body.style.fontFamily = localFont;
  if (localFont == fontAlexandria) {
    buttonAlexandria.classList.add("active");
  } else if (localFont == fontTajawal) {
    buttonTajawal.classList.add("active");
  } else if (localFont == fontCairo) {
    buttonCairo.classList.add("active");
  }
} else {
  document.body.style.fontFamily = primaryFont;
  buttonTajawal.classList.add("active");
}

//^ back color local server
if (localStorage.getItem("color")) {
  var localColor = JSON.parse(localStorage.getItem("color"));
  document.documentElement.style.setProperty(
    "--color-primary",
    localColor.primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    localColor.secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    localColor.accent,
  );
  removeColorActive()
    themeColors.children[localStorage.getItem("colorIndex")].classList.add("border-4");
  
} else {
  document.documentElement.style.setProperty(
    "--color-primary",
    colors[primaryColor].primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors[primaryColor].secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    colors[primaryColor].accent,
  );
  removeColorActive()
  themeColors.children[primaryColor].classList.add("border-4");
}

//^ back light mode local server
if (!localStorage.getItem("darkMode")){
  document.documentElement.classList.remove("dark");
}


//^ dark & light mode
btnDarkMode.addEventListener("click", function (e) {
  e.stopPropagation();
  document.documentElement.classList.toggle("dark");
  if (document.documentElement.classList.contains("dark")){
        localStorage.setItem("darkMode" , "dark")
      }else{
    localStorage.setItem("darkMode" , "")
  }
});


//^  sidebar
// open sidebar
settingsToggleBtn.addEventListener("click", function (e) {
  e.stopPropagation();
  settingSidebar.classList.remove("translate-x-full");
  //settingSidebar.setAttribute("aria-hidden" , "false")
  settingSidebar.classList.add("open");
  settingsToggleBtn.style.cssText = "transform: translateX(-670%)";
});

// close sidebar
closeSettings.addEventListener("click", function (e) {
  e.stopPropagation();
  settingSidebar.classList.add("translate-x-full");
  settingSidebar.classList.remove("open");
  settingsToggleBtn.style.cssText = "transform: translateX(0%)";
});


document.addEventListener("click" , function(e){
    e.stopPropagation();
    if(settingSidebar.classList.contains("open")){
        settingSidebar.classList.add("translate-x-full")
        settingSidebar.classList.remove("open")
        settingsToggleBtn.style.cssText = "transform: translateX(0%)"
    }
})

resetSettings.addEventListener("click", function () {
  removeFontActive()
  removeColorActive()
  buttonTajawal.classList.add("active");
  themeColors.children[primaryColor].classList.add("border-4");
  
  document.body.style.fontFamily = primaryFont;
  document.documentElement.style.setProperty(
    "--color-primary",
    colors[primaryColor].primary,
  );
  document.documentElement.style.setProperty(
    "--color-secondary",
    colors[primaryColor].secondary,
  );
  document.documentElement.style.setProperty(
    "--color-accent",
    colors[primaryColor].accent,
  );
  localStorage.setItem("font" , primaryFont)
  localStorage.setItem("color" , JSON.stringify(colors[primaryColor]))
  localStorage.setItem("colorIndex" , primaryColor)
});

settingSidebar.addEventListener("click" , function(e){
    e.stopPropagation()
})



//^ event font
buttonAlexandria.addEventListener("click", function () {
  document.body.style.fontFamily = fontAlexandria;
  localStorage.setItem("font", fontAlexandria);
  buttonAlexandria.classList.add("active");
  if (buttonTajawal.classList.contains("active")) {
    buttonTajawal.classList.remove("active");
  } else if (buttonCairo.classList.contains("active")) {
    buttonCairo.classList.remove("active");
  }
});

buttonTajawal.addEventListener("click", function () {
  document.body.style.fontFamily = fontTajawal;
  localStorage.setItem("font", fontTajawal);
  buttonTajawal.classList.add("active");
  if (buttonAlexandria.classList.contains("active")) {
    buttonAlexandria.classList.remove("active");
  } else if (buttonCairo.classList.contains("active")) {
    buttonCairo.classList.remove("active");
  }
});

buttonCairo.addEventListener("click", function () {
  document.body.style.fontFamily = fontCairo;
  localStorage.setItem("font", fontCairo);
  buttonCairo.classList.add("active");
  if (buttonAlexandria.classList.contains("active")) {
    buttonAlexandria.classList.remove("active");
  } else if (buttonTajawal.classList.contains("active")) {
    buttonTajawal.classList.remove("active");
  }
});

function removeFontActive(){
  buttonAlexandria.classList.remove("active");
  buttonCairo.classList.remove("active");
  buttonTajawal.classList.remove("active")
}



//^ event color theme
for (let i = 0; i < themeColors.children.length; i++) {
  themeColors.children[i].addEventListener("click", function () {
    document.documentElement.style.setProperty(
      "--color-primary",
      colors[i].primary,
    );
    document.documentElement.style.setProperty(
      "--color-secondary",
      colors[i].secondary,
    );
    document.documentElement.style.setProperty(
      "--color-accent",
      colors[i].accent,
    );
    removeColorActive()
    themeColors.children[i].classList.add("border-4");
    localStorage.setItem("color", JSON.stringify(colors[i]));
    localStorage.setItem("colorIndex", i);
  });
}

function removeColorActive(){
  for (var i = 0; i < themeColors.children.length; i++) {
        themeColors.children[i].classList.remove("border-4")
  }
}



//^       معرض المشاريع
function displayAllProjects() {
  for (var i = 0; i < parentProjects.children.length; i++) {
    parentProjects.children[i].classList.remove("hidden");
  }
}

function filterProjects(category) {
  displayAllProjects();
  removeActiveBtn();

  for (var i = 0; i < parentProjects.children.length; i++) {
    if (parentProjects.children[i].getAttribute("data-category") == category) {
      continue;
    }
    parentProjects.children[i].classList.add("hidden");
  }
}

// function removeAllProjects () {
//     for (var i = 0; i < parentProjects.children.length; i++) {
//         parentProjects.children[i].classList.add("hidden");
//     }
// }

function removeActiveBtn() {
  for (var i = 0; i < btns.children.length; i++) {
    if (btns.children[i].classList.contains("active")) {
      btns.children[i].classList.remove("active");
    }
  }
}

btns.children[0].addEventListener("click", function () {
  displayAllProjects();
  removeActiveBtn();
  btns.children[0].classList.add("active");
});

btns.children[1].addEventListener("click", function () {
  filterProjects("web");
  btns.children[1].classList.add("active");
});

btns.children[2].addEventListener("click", function () {
  filterProjects("app");
  btns.children[2].classList.add("active");
});

btns.children[3].addEventListener("click", function () {
  filterProjects("design");
  btns.children[3].classList.add("active");
});

btns.children[4].addEventListener("click", function () {
  filterProjects("ecommerce");
  btns.children[4].classList.add("active");
});

//^   (carousel) ماذا يقول العملاء
function updateCarousel(current) {
  // Update testimonials
  for (var i = 0; i < testimonialsCarousel.children.length; i++) {
    //      0 >=   1     && 0 <    ( 1       +      3 )
    if (i >= current && i < current + visibleItems) {
      testimonialsCarousel.children[i].classList.remove("hidden");
    } else {
      testimonialsCarousel.children[i].classList.add("hidden");
    }
  }
  // Update indicators
  carouselIndicatorsBtn();
}

nextTestimonial.addEventListener("click", function () {
  currentIndex++;
  //       1       +      3       >             6
  if (currentIndex + visibleItems > testimonialsCarousel.children.length) {
    currentIndex = 0;
  }
  updateCarousel(currentIndex);
});

prevTestimonial.addEventListener("click", function () {
  currentIndex--;
  if (currentIndex == -1) {
    currentIndex = testimonialsCarousel.children.length - visibleItems;
  }
  updateCarousel(currentIndex);
});

function carouselIndicatorsBtn() {
  for (var i = 0; i < carouselIndicators.children.length; i++) {
    if (i == currentIndex) {
      carouselIndicators.children[i].classList.remove("bg-slate-400");
    } else {
      carouselIndicators.children[i].classList.add("bg-slate-400");
    }
  }
}

for (let i = 0; i < carouselIndicators.children.length; i++) {
  carouselIndicators.children[i].addEventListener("click", function () {
    currentIndex = i;
    updateCarousel(currentIndex);
  });
}


//^        scroll To Top   
window.addEventListener("scroll" , function(){
  if (window.scrollY >= 500) {
      scrollToTop.classList.remove("opacity-0" ,"invisible")
  }else{
      scrollToTop.classList.add("opacity-0" , "invisible")
  }
})

scrollToTop.addEventListener("click" , function(){
  window.scrollTo(0,0);
})

//=================================================================================


var header = document.getElementById("header");
var navLinks = document.querySelectorAll(".nav-links a[href^='#']");
var sections = document.querySelectorAll("section[id]");

function updateActiveLink() {
  var currentSection = "";
  sections.forEach(function (section) {
    var sectionTop = section.getBoundingClientRect().top;

    if (sectionTop <= header.offsetHeight + 20) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("text-primary", "font-bold");
    link.classList.add("text-slate-600", "dark:text-slate-300");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("text-primary", "font-bold");
      link.classList.remove("text-slate-600", "dark:text-slate-300");
    }
  });
}
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
updateActiveLink();