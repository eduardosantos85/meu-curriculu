document.getElementById('year').textContent = new Date().getFullYear();
  document.querySelectorAll('.stars').forEach(container => {
    const level = parseInt(container.dataset.level, 10);
    for(let i=1;i<=5;i++){
      const s = document.createElement('span');
      s.className = 'star' + (i<=level ? ' on' : '');
      container.appendChild(s);
    }
  });
  document.querySelectorAll('.copy-btn').forEach(btn=>{
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const text = btn.dataset.copy;
      navigator.clipboard.writeText(text).then(()=>{
        const original = btn.textContent;
        btn.textContent = 'copied!';
        setTimeout(()=> btn.textContent = original, 1500);
      });
    });
  });
  document.getElementById('print-btn').addEventListener('click', ()=> window.print());