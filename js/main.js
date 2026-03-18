const slider = document.getElementById('mainSlider');
const slides = document.querySelectorAll('.slide');
let currentIdx = 0;
let isMoving = false;


function goToSection(index) {
  if (index < 0 || index >= slides.length || isMoving) return;
  isMoving = true;

  // Убираем активный класс у всех и ставим спец. класс для уходящего слайда
  slides.forEach((s, i) => {
    s.classList.remove('active', 'exit-up');
    if (i < index) s.classList.add('exit-up');
  });

  // Двигаем весь контейнер
  slider.style.transform = `translateY(-${index * 100}vh)`;

  // Активируем новый слайд
  slides[index].classList.add('active');

  // Блокировка на время анимации
  setTimeout(() => {
    currentIdx = index;
    isMoving = false;
  }, 1200); // Совпадает с CSS transition
}



let rotationTimer;
let heroCube = document.getElementById('hero-cube');
let sides = heroCube.querySelectorAll('.side');
let step = 0;
let isCubeAllowedToRotate = false; // Перенесли вверх для надежности

window.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.logo-box');
  const parts = document.querySelectorAll('.logo-parti');

  if (!box || parts.length === 0) return;

  // ШАГ 1: Разбрасываем детали мгновенно
  parts.forEach((part, index) => {
    const spreadX = (Math.random() - 0.5) * window.innerWidth * 2;
    const spreadY = (Math.random() - 0.5) * window.innerHeight * 2;
    const spreadZ = (Math.random() - 0.5) * 1000;
    const randomRotate = (Math.random() - 0.5) * 720;

    part.style.transition = 'none';
    part.style.transform = `translate3d(${spreadX}px, ${spreadY}px, ${spreadZ}px) rotate(${randomRotate}deg) scale(0.2)`;
    part.style.opacity = "0";
    part.dataset.delay = (index * 0.05).toFixed(2);
  });

  // ШАГ 2: Запускаем сборку
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      parts.forEach(part => {
        part.style.transition = '';
        part.style.transitionDelay = `${part.dataset.delay}s`;
        part.style.opacity = "1";
      });
      box.classList.add('is-assembled');
    });
  });

  // ШАГ 3: Активация куба (внутри DOMContentLoaded, чтобы всё было в одном потоке)
  setTimeout(() => {
    document.body.classList.add('show-cube');

    // Разрешаем вращение и запускаем цикл
    setTimeout(() => {
      isCubeAllowedToRotate = true;
      startInfiniteLoop(); // Единственный верный запуск
      console.log("Вращение запущено после сборки");
    }, 500);

  }, 1500);
});

function startInfiniteLoop() {
  if (!isCubeAllowedToRotate) return;

  clearTimeout(rotationTimer);

  rotationTimer = setTimeout(() => {
    performRotation(); // Шаг 1

    rotationTimer = setTimeout(() => {
      performRotation(); // Шаг 2
      console.log("Замерли на ПЛОТНОМ слове");

      rotationTimer = setTimeout(() => {
        performRotation(); // Шаг 3

        rotationTimer = setTimeout(() => {
          performRotation(); // Шаг 4 (Architecture)

          rotationTimer = setTimeout(() => {
            heroCube.style.transition = 'none';
            step = 0;
            heroCube.style.transform = `rotateX(0deg)`;

            rotationTimer = setTimeout(() => {
              heroCube.style.transition = 'transform 2s cubic-bezier(0.19, 1, 0.22, 1)';
              startInfiniteLoop();
            }, 100);
          }, 5000);
        }, 1200);
      }, 1500);

    }, 1200);
  }, 3000);
}

function performRotation() {
  step++;
  heroCube.style.transform = `rotateX(${step * -90}deg)`;
  const currentIndex = step % 4;
  sides.forEach((side, index) => {
    side.classList.toggle('active-side', index === currentIndex);
  });
}

// ВНИМАНИЕ: вызов startInfiniteLoop() отсюда УДАЛЕН. 
// Он теперь вызывается только внутри логики сборки выше.

let isScrolling = false;
const viewport = document.querySelector('.cube-viewport');
// ... остальной твой код скролла ...


// --- 1. ПЕРЕМЕННЫЕ ДЛЯ ПЛАВНОСТИ ---
let currentScroll = window.scrollY;
let targetScroll = window.scrollY;
const ease = 0.08;
let isHeroActive = true;



function updateLogoAnimation() {
  // Плавное доплывание значения
  currentScroll += (targetScroll - currentScroll) * ease;
  const vh = window.innerHeight;
  const progressBar = document.getElementById('progressBar');
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const totalProgress = currentScroll / totalHeight;

  if (progressBar) {
    progressBar.style.transform = `scaleX(${totalProgress})`;
  }

  const texts = document.querySelectorAll('#slide-2 .reveal-text');

  if (texts.length >= 3) {
    // Настраиваем отрезки скролла для каждого текста
    // Текст 1: активен от 1.0vh до 2.0vh
    // Текст 2: активен от 2.0vh до 3.0vh
    // Текст 3: активен от 3.0vh до 4.0vh

    texts.forEach((text, index) => {
      const start = vh * (1 + index); // Начало (1vh, 2vh, 3vh)
      const end = vh * (2 + index);   // Конец (2vh, 3vh, 4vh)
      const center = (start + end) / 2; // Точка идеального центра
      let scale = 0.7;      // Стартовый масштаб (чуть меньше)
      /*  const dots = document.querySelectorAll('.dot-fill');
       let dotScale = 0; */

      let opacity = 0;
      let translateY = 200; // Начинает снизу

      if (currentScroll > start && currentScroll < end) {
        // Рассчитываем прогресс внутри этого отрезка (от -1 до 1)
        // -1: внизу, 0: в центре, 1: улетел вверх
        let progress = (currentScroll - center) / (vh / 2);


        /*   // Математика наполнения: 1 в центре, 0 по краям
          dotScale = 1 - Math.abs(progress); */

        // Opacity: 0 в начале/конце, 1 в центре
        opacity = 1 - Math.abs(progress);

        // Позиция: от 100px (снизу) до -100px (вверху)
        translateY = progress * -350;

        // 3. ЗУМ: 1.2 в центре, 0.8 по краям
        // Формула: Базовый 1.2 минус разница, умноженная на отклонение
        scale = 1.15 - Math.abs(progress) * 0.4;
      }

     
     

      // Применяем стили мгновенно
      text.style.opacity = Math.max(0, opacity);
      text.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
    });
  }

  // УХОД СЛАЙДА (теперь после 4.5vh, так как мы удлинили путь для текстов)
  const s2 = document.getElementById('slide-2');
  if (currentScroll > vh * 4.5) {
    let s2Offset = currentScroll - vh * 4.5;
    s2.style.transform = `translate3d(0, ${-s2Offset}px, 0)`;
  } else {
    if (s2) s2.style.transform = `translate3d(0, 0, 0)`;
  }




  const viewport = document.querySelector('.cube-viewport');
  if (!viewport) return; // Защита от ошибки, если вьюпорт не найден

  const firstSlideHeight = window.innerHeight;
  const finishDistance = firstSlideHeight - 100;

  let progress = currentScroll / finishDistance;
  if (progress > 1) progress = 1;
  if (progress < 0) progress = 0;



  // Настройки по умолчанию (Десктоп)
  let targetX = 80;
  let targetY = 80;

  // АДАПТИВ: Если ширина экрана меньше 768px (Мобилки)
  if (window.innerWidth <= 768) {
    // Вариант А: Проценты (например, 10% от ширины и 5% от высоты)
    /*  targetX = window.innerWidth * 0.1; 
     targetY = window.innerHeight * 0.05;
  */
    // Вариант Б: Просто другие фиксированные числа для телефона
    targetX = 40;
    targetY = 40;
  }

  // Итоговый расчет смещения от центра экрана
  const moveX = (targetX - window.innerWidth / 2) * progress;
  const moveY = (targetY - window.innerHeight / 2) * progress;
  const currentScale = 1 + (0.3 - 1) * progress;

  // ПРИМЕНЯЕМ ТРАНСФОРМАЦИЮ
  viewport.style.transform = `translate3d(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px), 0) scale(${currentScale})`;

  // Переменная-флаг (проверь, чтобы она была объявлена вверху скрипта)
  let isHeroActive = true;


  // 1. ЛОГИКА ОСТАНОВКИ (когда улетаем в угол)
  if (progress > 0.05 && isHeroActive) {
    isHeroActive = false; // "Закрываем замок"
    clearTimeout(rotationTimer); // Останавливаем вращение

    // Докручиваем до плотной грани, если нужно
    if (step % 2 !== 0) {
      performRotation();
    }
    console.log("Улетели: Вращение остановлено");
  }

  // 2. ЛОГИКА ЗАПУСКА (когда вернулись в самый верх)
  else if (progress <= 0.05 && !isHeroActive) {
    isHeroActive = true; // "Открываем замок"

    // ОЧЕНЬ ВАЖНО: сначала очищаем все старые таймеры, чтобы не было накладок
    clearTimeout(rotationTimer);

    // Запускаем цикл заново только ОДИН раз
    startInfiniteLoop();
    console.log("Вернулись: Вращение запущено");
  }

  // --- Внутри функции updateLogoAnimation ---

  // --- Внутри функции updateLogoAnimation ---

  const allSides = viewport.querySelectorAll('.side');

  // 1. Уходим в угол (Скрываем лишнее)
  if (progress > 0.05) { // Начинаем чуть раньше, чтобы скрыть "полоски"
    allSides.forEach((side) => {
      if (!side.classList.contains('active-side')) {
        side.style.display = "none";
        side.style.opacity = "0";
      }
    });
  }

  // 2. Возвращаемся в центр (Проявляем грани)
  else if (progress <= 0.05) {
    allSides.forEach((side) => {
      // Возвращаем физическое присутствие граней
      side.style.display = "flex";

      // Но прозрачность оставляем только той, что была активна
      // Остальные проявятся сами, когда запустится startInfiniteLoop()
      if (side.classList.contains('active-side')) {
        side.style.opacity = "1";
      } else {
        side.style.opacity = "0"; // Или 0.05 для легкого объема
      }
    });
  }

  // ПОДМЕНА НА ЛОГОТИП В КОНЦЕ
  const cubeInside = viewport.querySelector('.cube');
  if (progress > 0.9) {
    document.body.classList.add('is-logo-active');
    if (cubeInside) cubeInside.style.opacity = '1';
  } else {
    document.body.classList.remove('is-logo-active');
    if (cubeInside) cubeInside.style.opacity = '1';
  }


  // Ссылка на общую "коробку" всего контента после слайдов
  const content = document.getElementById('content-wrapper');

  // Точка, где заканчиваются шторки (например, 400vh)
  const startPoint = vh * 4;

  if (content) {
    // Двигаем ВЕСЬ контент одной командой.
    // Math.max(0, ...) не дает контенту улететь "ниже" старта.
    let y = Math.max(0, startPoint - currentScroll);

    // Применяем трансформацию ко ВСЕМУ блоку разом
    content.style.transform = `translate3d(0, ${y}px, 0)`;
  }

  requestAnimationFrame(updateLogoAnimation);
}

// --- 3. ОБРАБОТЧИК СКРОЛЛА (только фиксирует цель) ---
window.addEventListener('scroll', () => {
  targetScroll = window.scrollY;
}, { passive: true });

// --- 4. ЗАПУСК ВСЕГО ПРОЦЕССА ---
requestAnimationFrame(updateLogoAnimation);

window.addEventListener('DOMContentLoaded', () => {
  const box = document.querySelector('.logo-box');
  const scrollPos = window.scrollY;

  // ЕСЛИ МЫ ВВЕРХУ (скролл меньше 100px) — запускаем сборку
  if (scrollPos < 100) {
      // ... твой весь код сборки logo-parti (разброс и setTimeout) ...
      // (вставь сюда тот блок, что у тебя уже есть)
  } 
  // ЕСЛИ МЫ УЖЕ ПРОСКРОЛЛИЛИ — просто показываем брусок в углу
  else {
      if (box) box.style.display = 'none'; // Скрываем детали сразу
      document.body.classList.add('show-cube'); // Проявляем брусок
      isCubeAllowedToRotate = true; 
      startInfiniteLoop(); // Запускаем вращение
  }
});


let isLogoMode = false; // Флаг состояния

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const viewport = document.querySelector('.cube-viewport');

  // Уходим вниз (в режим логотипа)
  if (scrollY > 50 && !isLogoMode) {
    isLogoMode = true; // Блокируем повторные вызовы

    stopRotation(); // Твоя функция clearTimeout

    // Докручиваем только ОДИН раз, если замерли на контурном слове
    if (step % 2 !== 0) {
      console.log("Разовая докрутка до плотного слова");
      performRotation();
    }

    viewport.classList.add('as-logo');
  }

  // Возвращаемся наверх
  else if (scrollY <= 50 && isLogoMode) {
    isLogoMode = false;
    viewport.classList.remove('as-logo');

    // Запускаем цикл вращения снова через паузу
    setTimeout(() => {
      if (!isLogoMode) startInfiniteLoop();
    }, 1500);
  }
});

// Вспомогательная функция для переключения классов текста
function toggleText(el, isActive, isExit) {
  if (!el) return;
  if (isActive && !isExit) {
    el.classList.add('active');
    el.classList.remove('exit-up');
  } else if (isExit) {
    el.classList.remove('active');
    el.classList.add('exit-up');
  } else {
    el.classList.remove('active', 'exit-up');
  }
}

// Функция принудительной остановки
function stopRotation() {
  // Очищаем основной таймер
  clearTimeout(rotationTimer);

  // ХИТРОСТЬ: Очищаем вообще все таймеры в браузере, 
  // чтобы "забытые" вложенные setTimeout не выстрелили позже
  let id = window.setTimeout(function () { }, 0);
  while (id--) {
    window.clearTimeout(id);
  }

  console.log("Полная очистка таймеров выполнена");
}

// Ждем загрузки документа, чтобы найти все точки
/* window.addEventListener('DOMContentLoaded', () => {
  const dotWrappers = document.querySelectorAll('.dot-wrapper');
  const vh = window.innerHeight;

  dotWrappers.forEach((wrapper, index) => {
      // Делаем область клика чуть больше самого кружочка для удобства
      wrapper.style.cursor = 'pointer';
      wrapper.style.padding = '5px'; 
      wrapper.style.margin = '0px';

      wrapper.addEventListener('click', () => {
          // Рассчитываем целевую точку скролла (center) для этого индекса
          // Формула та же, что в нашем цикле: start = vh * (1 + index), end = vh * (2 + index)
          const start = vh * (1 + index);
          const end = vh * (2 + index);
          const targetCenter = (start + end) / 2;

          // Плавно перемещаем скролл
          window.scrollTo({
              top: targetCenter,
              behavior: 'smooth' // Это даст нативный плавный доезд
          });
          
          console.log(`Переход к тексту №${index + 1}`);
      });
  });
}); */

document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  burger.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');

    // Чтобы при открытом меню нельзя было скроллить основной сайт
    if (document.body.classList.contains('menu-open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  });

  // Закрываем меню при клике на любую ссылку
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    });
  });
});

const buttons = document.querySelectorAll('.filter-btn');
const items = document.querySelectorAll('.project-item');

// Храним активные фильтры
let activeFilters = {
  segment: 'all',
  object: 'all',
  direction: 'all'
};

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.getAttribute('data-group');
    const filter = btn.getAttribute('data-filter');

    // Переключаем активную кнопку в группе
    document.querySelectorAll(`.filter-btn[data-group="${group}"]`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Обновляем состояние фильтров
    activeFilters[group] = filter;

    filterProjects();
  });
});

function filterProjects() {
  items.forEach(item => {
    const matchSegment = activeFilters.segment === 'all' || item.getAttribute('data-segment') === activeFilters.segment;
    const matchObject = activeFilters.object === 'all' || item.getAttribute('data-object') === activeFilters.object;
    const matchDirection = activeFilters.direction === 'all' || item.getAttribute('data-direction') === activeFilters.direction;

    if (matchSegment && matchObject && matchDirection) {
      item.classList.remove('hide');
      item.style.position = 'relative';
      item.style.visibility = 'visible';
    } else {
      item.classList.add('hide');
      // Маленькая задержка, чтобы доиграла анимация opacity
      setTimeout(() => {
        if (item.classList.contains('hide')) {
          item.style.position = 'absolute';
        }
      }, 400);
    }
  });
}


