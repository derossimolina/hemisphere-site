(function () {
  var STORAGE_KEY = 'hemisphere_lang';
  var DEFAULT_LANG = 'pt';

  // 1. Current year in footer copyright
  var year = String(new Date().getFullYear());
  document.querySelectorAll('.js-year').forEach(function (el) {
    el.textContent = year;
  });

  // 2. Bilingual engine (PT / EN)
  function getInitialLang() {
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get('lang');
    if (urlLang === 'pt' || urlLang === 'en') {
      return urlLang;
    }
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') {
        return saved;
      }
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function applyLang(lang) {
    var safeLang = lang === 'en' ? 'en' : 'pt';
    document.documentElement.lang = safeLang === 'en' ? 'en' : 'pt-BR';

    var titleAttr = safeLang === 'en' ? 'data-title-en' : 'data-title-pt';
    var descAttr = safeLang === 'en' ? 'data-desc-en' : 'data-desc-pt';
    var pageTitle = document.body.getAttribute(titleAttr);
    var pageDesc = document.body.getAttribute(descAttr);

    if (pageTitle) {
      document.title = pageTitle;
    }
    if (pageDesc) {
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', pageDesc);
      }
    }

    document.querySelectorAll('[data-pt][data-en]').forEach(function (el) {
      var val = el.getAttribute(safeLang === 'en' ? 'data-en' : 'data-pt');
      if (val !== null) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-alt-pt][data-alt-en]').forEach(function (el) {
      var val = el.getAttribute(safeLang === 'en' ? 'data-alt-en' : 'data-alt-pt');
      if (val !== null) {
        el.setAttribute('alt', val);
      }
    });

    document.querySelectorAll('[data-placeholder-pt][data-placeholder-en]').forEach(function (el) {
      var val = el.getAttribute(safeLang === 'en' ? 'data-placeholder-en' : 'data-placeholder-pt');
      if (val !== null) {
        el.setAttribute('placeholder', val);
      }
    });

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var isCurrent = btn.getAttribute('data-lang') === safeLang;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    });

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (e) {}
  }

  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  applyLang(getInitialLang());

  // 3. Load & scroll reveal animations
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  requestAnimationFrame(function () {
    document.body.classList.add('is-loaded');
  });

  var revealEls = document.querySelectorAll('.js-reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  // 4. Hero photograph parallax (~85% of page speed)
  if (!reducedMotion) {
    var photoFrame = document.querySelector('.hero-photo-frame');
    var photoImg = document.querySelector('.hero-photo-img');
    if (photoFrame && photoImg) {
      var ticking = false;
      var updateParallax = function () {
        var rect = photoFrame.getBoundingClientRect();
        var vh = window.innerHeight || 900;
        if (rect.bottom > 0 && rect.top < vh) {
          var offset = -rect.top * 0.15;
          photoImg.style.setProperty('--parallax-y', offset.toFixed(1) + 'px');
        }
        ticking = false;
      };

      window.addEventListener('scroll', function () {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
    }
  }

  // 5. Contact form submission via FormSubmit AJAX + mailto fallback
  var form = document.getElementById('hemisphere-contact-form');
  if (form) {
    var statusEl = document.getElementById('form-status');
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
      var formData = new FormData(form);
      var name = String(formData.get('name') || '').trim();
      var email = String(formData.get('email') || '').trim();
      var organization = String(formData.get('organization') || '').trim();
      var role = String(formData.get('role') || '').trim();
      var topic = String(formData.get('topic') || '').trim();
      var message = String(formData.get('message') || '').trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = lang === 'en' ? 'Sending...' : 'Enviando...';
      }
      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      fetch(form.action, {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Request failed');
          }
          return response.json();
        })
        .then(function () {
          form.reset();
          if (statusEl) {
            statusEl.className = 'form-status form-status--success is-visible';
            statusEl.textContent = lang === 'en'
              ? 'Message sent. Hemisphere will reply within two business days via hemisphere@derossi.dev.'
              : 'Mensagem enviada. A Hemisphere responde em até dois dias úteis por hemisphere@derossi.dev.';
          }
        })
        .catch(function () {
          var subject = encodeURIComponent('[Hemisphere] ' + (topic || 'Contato') + (organization ? ' — ' + organization : ''));
          var body = encodeURIComponent(
            'Nome: ' + name + '\n' +
            'E-mail: ' + email + '\n' +
            'Empresa: ' + (organization || '-') + '\n' +
            'Cargo: ' + (role || '-') + '\n' +
            'Assunto: ' + (topic || '-') + '\n\n' +
            message
          );
          var mailtoHref = 'mailto:hemisphere@derossi.dev?cc=contato@derossi.dev&subject=' + subject + '&body=' + body;

          if (statusEl) {
            statusEl.className = 'form-status form-status--error is-visible';
            statusEl.innerHTML = lang === 'en'
              ? 'Direct delivery could not be completed right now. <a href="' + mailtoHref + '">Click here to send via your email app</a> or write to hemisphere@derossi.dev.'
              : 'Não foi possível concluir o envio direto agora. <a href="' + mailtoHref + '">Clique aqui para abrir no seu cliente de e-mail</a> ou escreva para hemisphere@derossi.dev.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = lang === 'en' ? 'Send message' : 'Enviar mensagem';
          }
        });
    });
  }
  // 5. Segment accordion: one segment open at a time (fallback where <details name> is unsupported)
  var segItems = document.querySelectorAll('.seg-item');
  segItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) { return; }
      segItems.forEach(function (other) {
        if (other !== item && other.open) { other.open = false; }
      });
    });
  });

})();
