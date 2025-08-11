// script.js — advanced dynamic build + interactions
const data = [
    { name:'Darjeeling', tag:'hill', price:'₹25,000', img:'https://clubmahindra.gumlet.io/blog/media/section_images/darjeeling-41668ae3184ae13.jpg?w=376&dpr=2.6',
      review:'“Tea gardens & Himalayan sunrises — magical.” — Kavita S.' },
    { name:'Varanasi', tag:'spiritual', price:'₹20,000', img:'https://s7ap1.scene7.com/is/image/incredibleindia/manikarnika-ghat-city-hero?qlt=82&ts=1727959374496',
      review:'“A soulful, life-changing pilgrimage.” — James A.' },
    { name:'Delhi', tag:'heritage', price:'₹18,000', img:'https://s7ap1.scene7.com/is/image/incredibleindia/humayuns-tomb-delhi-1-attr-hero?qlt=82&ts=1742197608302',
      review:'“History, food & energy in one city.” — Meera R.' },
    { name:'Kerala', tag:'beach', price:'₹30,000', img:'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2VyYWxhJTIwdG91cmlzbXxlbnwwfHwwfHx8MA%3D%3D',
      review:'“Backwaters, houseboats and calm — perfect.” — Michael J.' },
    { name:'Rajasthan', tag:'heritage', price:'₹35,000', img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTI0NAyP-5BklJDWskCJMFij_iIodOdHIyqhw&s',
      review:'“Royal palaces and desert nights — unforgettable.” — Anita P.' },
    { name:'Gujarat', tag:'heritage', price:'₹22,000', img:'https://s7ap1.scene7.com/is/image/incredibleindia/koteshwar-kutch-gujarat-hero-1?qlt=82&ts=1726734565143',
      review:'“Rich culture and warm people.” — Robert B.' },
    { name:'Jammu and Kashmir', tag:'hill', price:'₹40,000', img:'https://img.veenaworld.com/group-tours/india/jammu-and-kashmir/jkec/jkec-i-ftr.jpg',
      review:'“Paradise on earth — pristine.” — Sunita G.' },
    { name:'Mathura', tag:'spiritual', price:'₹15,000', img:'https://upload.wikimedia.org/wikipedia/commons/c/cc/Vishram_Ghat.jpg',
      review:'“Deeply spiritual and historic.” — Thomas M.' },
    { name:'Tamil Nadu', tag:'heritage', price:'₹28,000', img:'https://d1bv4heaa2n05k.cloudfront.net/user-images/1552557246960/shutterstock-1013396287_main_1552557260545.jpeg',
      review:'“Ancient temples and culture-rich tours.” — Meera R.' },
    { name:'Chennai', tag:'heritage', price:'₹24,000', img:'https://cdn.britannica.com/13/100813-050-708D93FE/Kapaleeswarar-temple-Hindu-Mylapore-Chennai-India-Tamil.jpg',
      review:'“Coastal city vibes and cultural depth.” — Robert L.' },
    { name:'Mumbai', tag:'heritage', price:'₹26,000', img:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/F7xZ48abwAAgNst.jpg/960px-F7xZ48abwAAgNst.jpg',
      review:'“Vibrant, cinematic — city of dreams.” — David W.' }
  ];
  
  // 10 distinct 5★ reviewer cards (we used embedded review in each place above; below we add a reviews list)
  const reviews = [
    {name:'Priya Sharma', text:'Absolutely incredible experience! Rajasthan trip was flawless.'},
    {name:'Michael Johnson', text:'Kerala backwaters tour exceeded expectations.'},
    {name:'Anita Patel', text:'Kashmir arrangements were magical.'},
    {name:'David Wilson', text:'Golden Triangle done with luxury and care.'},
    {name:'Sunita Gupta', text:'Knowledgeable guides and thoughtful itineraries.'},
    {name:'Robert Brown', text:'Curated experiences that felt personal.'},
    {name:'Kavita Singh', text:'Darjeeling sunrise was worth every rupee.'},
    {name:'James Anderson', text:'Varanasi evening a powerful spiritual memory.'},
    {name:'Meera Reddy', text:'Tamil Nadu temple tour was informative and immersive.'},
    {name:'Thomas Miller', text:'Mumbai citywalks were expertly guided.'}
  ];
  
  /* DOM elements */
  const grid = document.getElementById('grid');
  const reviewsGrid = document.getElementById('reviewsGrid');
  const searchInput = document.getElementById('search');
  const filterSelect = document.getElementById('filter');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const yearSpan = document.getElementById('year');
  yearSpan.textContent = new Date().getFullYear();
  
  /* utility: create star element with animated reveal */
  function makeStars() {
    const div = document.createElement('div');
    div.className = 'stars';
    // animate star reveal
    div.innerHTML = '<span aria-hidden="true">★★★★★</span>';
    return div;
  }
  function renderCards(list){
    grid.innerHTML = '';
    list.forEach((d, i) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.setAttribute('data-tag', d.tag);
      const hero = document.createElement('div');
      hero.className = 'card-hero';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.alt = d.name + ' image';
      img.src = d.img;
      hero.appendChild(img);
      const body = document.createElement('div');
      body.className = 'card-body';
      body.innerHTML = `
        <h3>${d.name}</h3>
        <p class="desc">${d.review}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px">
          <div class="price">${d.price}</div>
          <button class="btn-info" data-d="${d.name}">More</button>
        </div>
      `;
      body.appendChild(makeStars());
      card.appendChild(hero);
      card.appendChild(body);
      grid.appendChild(card);
      setTimeout(()=> card.classList.add('visible'), 80 * i);
      body.querySelector('.btn-info').addEventListener('click', ()=> openModal(d));
    });
  }
  function renderReviews(){
    reviewsGrid.innerHTML = '';
    reviews.forEach((r,i) => {
      const rc = document.createElement('div');
      rc.className = 'review-card';
      rc.innerHTML = `<div class="stars">★★★★★</div><p>"${r.text}"</p><div class="reviewer">- ${r.name}</div>`;
      reviewsGrid.appendChild(rc);
      setTimeout(()=> rc.classList.add('visible'), 100 * i);
    });
  }
  function openModal(destination){
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    modalBody.innerHTML = `
      <h2 id="modalTitle">${destination.name}</h2>
      <p><strong>Price:</strong> ${destination.price}</p>
      <p>${destination.review}</p>
      <div style="margin-top:10px;">
        <button id="bookNow" class="book-btn">Request Booking</button>
        <button id="closeSmall" style="margin-left:8px;">Close</button>
      </div>
    `;
    document.getElementById('bookNow').addEventListener('click', ()=> {
      modalBody.innerHTML = `<h3>Booking request sent</h3><p>Thank you — our travel specialist will contact you within 24 hours to confirm ${destination.name}.</p><button id="closeAfter">Close</button>`;
      document.getElementById('closeAfter').addEventListener('click', closeModal);
    });
    document.getElementById('closeSmall').addEventListener('click', closeModal);
  }
  function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }
  
  /* search & filter */
  function applyFilters(){
    const q = searchInput.value.trim().toLowerCase();
    const tag = filterSelect.value;
    const filtered = data.filter(d => {
      const matchesQ = d.name.toLowerCase().includes(q) || d.review.toLowerCase().includes(q);
      const matchesTag = (tag === 'all') ? true : d.tag === tag;
      return matchesQ && matchesTag;
    });
    renderCards(filtered);
  }
  
  /* intersection observer for section reveal (cards already have their own reveal) */
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  },{threshold:.12});
  
  /* init */
  document.addEventListener('DOMContentLoaded', ()=>{
    renderCards(data);
    renderReviews();
  
    // observe section containers for reveal
    document.querySelectorAll('.section').forEach(s=> io.observe(s));
  
    // search & filter listeners
    searchInput.addEventListener('input', debounce(applyFilters, 220));
    filterSelect.addEventListener('change', applyFilters);
    modalClose.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e)=> { if(e.key === 'Escape') closeModal(); });
    modal.addEventListener('click', (ev)=> { if(ev.target === modal) closeModal(); });
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', e=>{
        e.preventDefault();
        const t = document.querySelector(a.getAttribute('href'));
        if(t) t.scrollIntoView({behavior:'smooth', block:'start'});
      });
    });
  });
  function debounce(fn, ms=150){
    let t;
    return (...args)=>{
      clearTimeout(t);
      t = setTimeout(()=> fn(...args), ms);
    };
  }
