function p2(n) { return String(n).padStart(2, '0'); }
  const target = new Date();
  target.setHours(target.getHours() + 4);
  target.setMinutes(target.getMinutes() + 8);
  target.setSeconds(target.getSeconds() + 22);

  function tick() {
    const diff = Math.max(0, target - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-h').textContent = p2(h);
    document.getElementById('cd-m').textContent = p2(m);
    document.getElementById('cd-s').textContent = p2(s);
    document.getElementById('strip-timer').textContent = p2(h) + ' : ' + p2(m) + ' : ' + p2(s);
  }
  tick();
  setInterval(tick, 1000);
  

 function filterEvents(category, clickedBtn) {

  // Update active button style
  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.classList.remove('active');
  });
  clickedBtn.classList.add('active');

  // Show or hide cards based on category
  const cards = document.querySelectorAll('.event-cardd');
  let visibleCount = 0;

  cards.forEach(card => {
    const cardCategory = card.getAttribute('data-category');
    const shouldShow = category === 'all' || cardCategory === category;

    if (shouldShow) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Update results count if element exists
  const countEl = document.getElementById('result-count');
  if (countEl) {
    countEl.textContent = visibleCount + ' event' + (visibleCount !== 1 ? 's' : '');
  }
};


 let activeCategory = 'all';

  function setFilter(category, clickedBtn) {
    activeCategory = category;

    // Update active pill
    document.querySelectorAll('.filter-pill').forEach(btn => {
      btn.classList.remove('active');
    });
    clickedBtn.classList.add('active');

    applyFilters();
  }

  function applyFilters() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const rows = document.querySelectorAll('.event-row');
    let count = 0;

    rows.forEach(row => {
      const cat = row.getAttribute('data-category');
      const text = row.innerText.toLowerCase();
      const catMatch = activeCategory === 'all' || cat === activeCategory;
      const searchMatch = query === '' || text.includes(query);

      if (catMatch && searchMatch) {
        row.style.display = 'flex';
        count++;
      } else {
        row.style.display = 'none';
      }
    });

    document.getElementById('result-count').textContent =
      count + ' event' + (count !== 1 ? 's' : '');
  }
  