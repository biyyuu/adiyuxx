function on() {
  var menunBar = document.getElementById('menuBar');

  var overlay = document.getElementById('overlay');

  menunBar.classList.toggle('menuBarStyle');
  overlay.classList.toggle('overlayStyle');
}

const input = document.getElementById('searchInput');
const clearBtn = document.getElementById('clearBtn');

input.addEventListener('input', function () {
  if (input.value.length > 0) {
    clearBtn.style.display = 'block';
  } else {
    clearBtn.style.display = 'none';
  }
});

clearBtn.addEventListener('click', function () {
  input.value = '';
  clearBtn.style.display = 'none';
  input.focus();
});

input.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    const query = input.value.trim();
    if (query) {
      // Contoh: arahkan ke pencarian Google dengan query tersebut
      const searchUrl =
        'https://www.google.com/search?q=' + encodeURIComponent(query);
      window.open(searchUrl, '_blank');
    }
  }
});
