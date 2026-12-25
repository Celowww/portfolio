'use strict';
try {
  if (window.top === window.self && localStorage.getItem('revaro.owner.refresh.v1')) {
    document.documentElement.classList.add('has-session');
  }
} catch {}
