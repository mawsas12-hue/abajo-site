// استيراد GSAP وإضافة ScrollTrigger (الإضافة التي تربط الحركة بالتمرير)
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const curtain = document.querySelector('#curtain');
const sunset  = document.querySelector('#sunset');
const night   = document.querySelector('#night');

// الليل مخفي في البداية حتى لا يظهر من بين أوراق الستارة
gsap.set(night, { autoAlpha: 0 });

// خط زمني واحد من 0 إلى 1، وكل ما بداخله يتبع موضع التمرير
const tl = gsap.timeline({
  defaults: { ease: 'none' },     // حركة خطية لتتبع الإصبع بدقة
  scrollTrigger: {
    trigger: '.story',            // الحاوية الطويلة (400vh)
    start: 'top top',             // البداية: أعلى الحاوية عند أعلى الشاشة
    end: 'bottom bottom',         // النهاية: أسفلها عند أسفل الشاشة
    scrub: 1,                     // تنعيم ثانية واحدة بين الإصبع والحركة
  },
});

// 1) الستارة تصعد من أسفل الشاشة (45.45% من طولها) إلى خارج أعلاها (-100%)
tl.fromTo(curtain, { yPercent: 45.45 }, { yPercent: -100, duration: 1 }, 0);

// 2) الغروب يرتفع قليلاً أثناء صعود الستارة، ثم يختفي وهو مغطى بالكامل
tl.to(sunset, { yPercent: -18, duration: 0.55 }, 0);
tl.set(sunset, { autoAlpha: 0 }, 0.58);

// 3) الليل يظهر وهو مغطى، ثم يستقر في مكانه مع خروج الستارة
tl.set(night, { autoAlpha: 1 }, 0.45);
tl.fromTo(night, { yPercent: 8 }, { yPercent: 0, duration: 0.5 }, 0.5);

// ---------- حركة النصوص ----------
const dayCopy = document.querySelector('.copy--day');
const nightCopy = document.querySelector('.copy--night');

// نص الغروب يخفت ويرتفع مع بداية صعود الستارة
tl.to(dayCopy, { autoAlpha: 0, y: -70, duration: 0.3 }, 0.05);
// نص الليل مخفي أولاً، ثم يظهر من الأسفل بعد أن تعبر الستارة
tl.fromTo(nightCopy, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.2 }, 0.8);

// ---------- الأزرار ----------
// Explore ينزل إلى مشهد الليل، وReturn يعود إلى الأعلى
document.querySelectorAll('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const max = document.querySelector('.story').offsetHeight - innerHeight;
    window.scrollTo({ top: btn.dataset.go === 'down' ? max : 0, behavior: 'smooth' });
  });
});
