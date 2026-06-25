// Typing effect for title
    (function(){
      const text = '留白處.';
      const out = document.getElementById('typed');
      let i = 0;
      function step(){
        if(i <= text.length){
          out.textContent = text.slice(0,i);
          i++;
          setTimeout(step, 160 + Math.random()*90);
        }
      }
      // start after small delay
      setTimeout(step, 500);
    })();

    // Image hover to show overlay with 5s auto-hide
    (function(){
      const items = document.querySelectorAll('.item');
      let hideTimeout;
      items.forEach(item => {
        item.addEventListener('mouseenter', ()=>{
          clearTimeout(hideTimeout);
          item.classList.add('active');
          // Auto hide after 5s
          hideTimeout = setTimeout(()=>{
            item.classList.remove('active');
          }, 5000);
        });
        item.addEventListener('mouseleave', ()=>{
          clearTimeout(hideTimeout);
          item.classList.remove('active');
        });
      });
    })();

    // Postbox interaction
    (function(){
      const btn = document.getElementById('sendBtn');
      const input = document.getElementById('postInput');
      const hint = document.getElementById('postHint');
      btn.addEventListener('click', ()=>{
        input.value='';
        hint.style.opacity=0;
        // fade in
        setTimeout(()=>{hint.style.opacity=1},60);
        // optionally hide after a while
        setTimeout(()=>{hint.style.opacity=0},6000);
      });
    })();