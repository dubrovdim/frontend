const apiUrl = 'https://randomuser.me/api/';
const loadButton = document.getElementById('load-profile');
const status = document.getElementById('status');
const result = document.getElementById('result');
const profile = document.getElementById('profile');
const picture = document.getElementById('picture');
const photoError = document.getElementById('photo-error');
const cell = document.getElementById('cell');
const city = document.getElementById('city');
const email = document.getElementById('email');
const coordinates = document.getElementById('coordinates');

function showStatus(message, state) {
  status.textContent = message;
  status.dataset.state = state;
}

function renderProfile(user) {
  const values = [
    user?.picture?.large,
    user?.cell,
    user?.location?.city,
    user?.email,
    user?.location?.coordinates?.latitude,
    user?.location?.coordinates?.longitude,
  ];
  if (values.some((value) => typeof value !== 'string' || !value.trim())) {
    throw new Error('API повернув неповний профіль.');
  }

  const [photoUrl, mobile, cityName, mail, latitude, longitude] = values;
  cell.textContent = mobile;
  city.textContent = cityName;
  email.textContent = mail;
  coordinates.textContent = `${latitude}, ${longitude}`;
  picture.hidden = false;
  photoError.hidden = true;
  picture.src = photoUrl;
  profile.hidden = false;
}

picture.addEventListener('error', () => {
  picture.hidden = true;
  photoError.hidden = false;
});

loadButton.addEventListener('click', () => {
  loadButton.disabled = true;
  result.setAttribute('aria-busy', 'true');
  showStatus('Завантаження профілю…', 'loading');

  fetch(apiUrl, { cache: 'no-store', signal: AbortSignal.timeout(12000) })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`API повернув помилку HTTP ${response.status}.`);
      }
      return response.json();
    })
    .then((data) => {
      if (data?.error || !Array.isArray(data?.results) || !data.results.length) {
        throw new Error('API не повернув профіль.');
      }
      renderProfile(data.results[0]);
      showStatus('Профіль завантажено.', 'success');
    })
    .catch((error) => {
      const reason = error.name === 'TimeoutError'
        ? 'Час очікування відповіді вичерпано.'
        : 'Не вдалося завантажити профіль.';
      showStatus(`${reason} Спробуйте ще раз.`, 'error');
      console.warn('Random User API:', error);
    })
    .finally(() => {
      loadButton.disabled = false;
      result.setAttribute('aria-busy', 'false');
    });
});
