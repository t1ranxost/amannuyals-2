(function() {
  'use strict';

  const menuToggle = document.getElementById('menuToggle');
  const sideMenu = document.getElementById('sideMenu');
  const searchInput = document.getElementById('searchInput');
  const writeBtn = document.getElementById('writeBtn');
  const modalOverlay = document.getElementById('eventModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  // ===== ДАННЫЕ ДЛЯ МЕРОПРИЯТИЙ С ВАШИМИ ФОТОГРАФИЯМИ =====
  const eventData = {
    missions: {
      title: 'Миссионерские поездки',
      subtitle: '2024-2025 годы',
      description: 'Наша церковь активно занимается миссионерской деятельностью, посещая различные города и страны. Мы проповедуем Евангелие, поддерживаем местные общины и делимся Божьей любовью. В 2024-2025 годах миссионерские команды посетили Белоруссию, Курск, Самару, Владикавказ, Кузбасс и Ростов-на-Дону. Каждая поездка была наполнена духовными встречами, концертами и помощью нуждающимся.',
      photos: [
        'https://i.ibb.co/yB55tdMD/i.webp',
        'https://i.ibb.co/YBfbRM16/i-1.webp',
        'https://i.ibb.co/7NvGxh5x/i-3.webp'
      ]
    },
    maripol: {
      title: 'Помощь в Мариуполе',
      subtitle: 'Гуманитарная миссия',
      description: 'В рамках гуманитарной миссии наша церковь оказывала помощь пострадавшим детям и семьям в Мариуполе. Мы привозили продукты, одежду, медикаменты и проводили духовные беседы. Особое внимание уделялось детям, которые пережили тяжелые события. Мы организовали детские лагеря, психологическую поддержку и реабилитационные программы.',
      photos: [
        'https://i.ibb.co/8Lk2K7BM/i-2.webp'
      ]
    },
    music: {
      title: 'Концерты духовной музыки',
      subtitle: 'Культурное служение',
      description: 'Ежегодно наша церковь проводит концерты духовной музыки с участием хора и музыкальных групп. Это событие объединяет людей, помогает почувствовать красоту христианской музыки и углубиться в молитву. Концерты проходят в разных городах и собирают сотни зрителей. В репертуаре — классические гимны, современные песни прославления и инструментальные композиции.',
      photos: [
        'https://i.ibb.co/PzsNPNcM/i-4.webp'
      ]
    }
  };

  // ===== ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ ДЛЯ ЗАПОЛНЕНИЯ СЕТКИ =====
  function renderPhotos(photos) {
    // Дополняем массив до 4 элементов декоративными блоками, если фото меньше 4
    const totalSlots = 4;
    const filledPhotos = [...photos];
    const decorEmojis = ['✝️', '🙏', '🕊️', '📖'];
    
    while (filledPhotos.length < totalSlots) {
      const emoji = decorEmojis[filledPhotos.length % decorEmojis.length];
      filledPhotos.push(`decor:${emoji}`);
    }

    return filledPhotos.map(item => {
      if (item.startsWith('decor:')) {
        const emoji = item.split(':')[1];
        return `
          <div class="modal-photo" style="background: linear-gradient(135deg, #8a9a8a, #6a7a6a); display: flex; align-items: center; justify-content: center; min-height: 200px; border-radius: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.08);">
            <span style="font-size: 3rem; opacity: 0.6;">${emoji}</span>
          </div>
        `;
      }
      return `
        <div class="modal-photo" style="background-image: url('${item}'); background-size: cover; background-position: center; min-height: 200px; border-radius: 16px; box-shadow: 0 2px 12px rgba(0,0,0,0.08); transition: transform 0.3s ease;">
          <span class="modal-photo-label" style="background: rgba(0,0,0,0.5); padding: 6px 16px; border-radius: 30px; font-size: 0.85rem; font-weight: 500; color: #fff; display: inline-block; margin-top: 10px;">📸</span>
        </div>
      `;
    }).join('');
  }

  // ===== ОТКРЫТИЕ МОДАЛЬНОГО ОКНА =====
  function openEventModal(eventKey) {
    const data = eventData[eventKey];
    if (!data) return;

    modalBody.innerHTML = `
      <h2 class="modal-event-title">${data.title}</h2>
      <p class="modal-event-subtitle">${data.subtitle}</p>
      <p class="modal-event-description">${data.description}</p>
      <div class="modal-photos">
        ${renderPhotos(data.photos)}
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // ===== ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА =====
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ===== ОБРАБОТЧИКИ ДЛЯ МЕРОПРИЯТИЙ =====
  document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', function() {
      const eventKey = this.getAttribute('data-event');
      if (eventKey) openEventModal(eventKey);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', function(e) {
    if (e.target === this) closeModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // ===== МЕНЮ =====
  menuToggle.addEventListener('click', function(e) {
    e.stopPropagation();
    sideMenu.classList.toggle('open');
  });

  document.addEventListener('click', function(e) {
    if (sideMenu.classList.contains('open')) {
      const target = e.target;
      if (!sideMenu.contains(target) && target !== menuToggle) {
        sideMenu.classList.remove('open');
      }
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && sideMenu.classList.contains('open')) {
      sideMenu.classList.remove('open');
    }
  });

  // ===== ПЕРЕКЛЮЧЕНИЕ ВКЛАДОК =====
  const menuLinks = sideMenu.querySelectorAll('a[data-tab]');
  const sections = document.querySelectorAll('.tab-section');

  function switchTab(tabId) {
    const currentActive = document.querySelector('.tab-section.active');
    if (currentActive) {
      currentActive.style.animation = 'none';
      currentActive.offsetHeight;
      currentActive.style.animation = 'fadeSlideOut 0.3s ease forwards';
    }

    setTimeout(() => {
      sections.forEach(sec => sec.classList.remove('active'));
      const target = document.getElementById('tab-' + tabId);
      if (target) {
        target.classList.add('active');
        target.style.animation = 'none';
        target.offsetHeight;
        target.style.animation = 'fadeSlideIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards';
      }
      sideMenu.classList.remove('open');
      searchInput.value = '';
      clearHighlight();
    }, 300);
  }

  menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      switchTab(this.getAttribute('data-tab'));
    });
  });

  // ===== ПОИСК =====
  function clearHighlight() {
    const highlighted = document.querySelectorAll('.highlight-search');
    highlighted.forEach(el => {
      const parent = el.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(el.textContent), el);
        parent.normalize();
      }
    });
  }

  function searchInActiveTab(query) {
    clearHighlight();
    if (!query.trim()) return;

    const activeSection = document.querySelector('.tab-section.active');
    if (!activeSection) return;

    const walker = document.createTreeWalker(
      activeSection,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function(node) {
          if (node.parentElement && 
              (node.parentElement.tagName === 'SCRIPT' || 
               node.parentElement.tagName === 'STYLE' ||
               node.parentElement.classList.contains('highlight-search'))) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const textNodes = [];
    let currentNode;
    while (currentNode = walker.nextNode()) {
      textNodes.push(currentNode);
    }

    const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    let found = false;

    textNodes.forEach(node => {
      const text = node.textContent;
      if (regex.test(text)) {
        found = true;
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        let match;
        regex.lastIndex = 0;
        while ((match = regex.exec(text)) !== null) {
          if (match.index > lastIndex) {
            fragment.appendChild(document.createTextNode(text.substring(lastIndex, match.index)));
          }
          const span = document.createElement('span');
          span.className = 'highlight-search';
          span.style.backgroundColor = '#ffda7a';
          span.style.borderRadius = '4px';
          span.style.padding = '0 2px';
          span.textContent = match[0];
          fragment.appendChild(span);
          lastIndex = match.index + match[0].length;
        }
        if (lastIndex < text.length) {
          fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
        }
        node.parentNode.replaceChild(fragment, node);
      }
    });

    if (!found) {
      searchInput.style.border = '2px solid #d97a6b';
      setTimeout(() => searchInput.style.border = '', 800);
    } else {
      searchInput.style.border = '2px solid #8bb87a';
      setTimeout(() => searchInput.style.border = '', 600);
    }
  }

  let searchTimeout;
  searchInput.addEventListener('input', function() {
    clearTimeout(searchTimeout);
    const query = this.value.trim();
    searchTimeout = setTimeout(() => {
      searchInActiveTab(query);
    }, 250);
  });

  // ===== КНОПКА "НАПИСАТЬ" =====
  if (writeBtn) {
    writeBtn.addEventListener('click', function() {
      switchTab('feedback');
      setTimeout(() => {
        const feedbackSection = document.getElementById('tab-feedback');
        if (feedbackSection) {
          feedbackSection.style.transition = 'background 0.5s ease';
          feedbackSection.style.background = '#f0ece6';
          setTimeout(() => {
            feedbackSection.style.background = '';
          }, 600);
        }
      }, 350);
    });
  }

})();