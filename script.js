// Toggle sertifikat Cisco
function toggleCiscoCert() {
  var img = document.getElementById('ciscoCertImg');
  if (img.style.display === 'none' || img.style.display === '') {
    img.style.display = 'block';
  } else {
    img.style.display = 'none';
  }
}
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-links a');

function showPage(name) {
  pages.forEach((page) => page.classList.remove('active'));

  const targetPage = document.getElementById(`page-${name}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  navLinks.forEach((link) => link.classList.remove('active'));

  const activeLink = document.getElementById(`nav-${name}`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  closeMobile();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openMobile() {
  document.getElementById('mobileMenu').classList.add('open');
}

function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('open');
}

function downloadCv() {
  const url = 'cv.png';
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.blob();
    })
    .then((blob) => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'Alif_Suma_Mahendra_CV.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(link.href);
    })
    .catch(() => {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = url;
      fallbackLink.download = 'Alif_Suma_Mahendra_CV.png';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    });
}

function filterProjects(tag, button) {
  document.querySelectorAll('.filter-tab').forEach((tab) => tab.classList.remove('active'));
  button.classList.add('active');

  document.querySelectorAll('#projectsGrid .project-card[data-tag]').forEach((card) => {
    if (tag === 'all' || card.dataset.tag === tag) {
      card.style.display = '';
      card.style.animation = 'fadeIn 0.3s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

document.addEventListener('click', (event) => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) {
    showPage(pageButton.dataset.page);
  }

  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) {
    return;
  }

  const action = actionButton.dataset.action;

  if (action === 'open-mobile') {
    openMobile();
  }

  if (action === 'close-mobile') {
    closeMobile();
  }
});

document.addEventListener('click', (event) => {
  const filterButton = event.target.closest('.filter-tab');
  if (filterButton) {
    filterProjects(filterButton.dataset.tag, filterButton);
  }
});

window.addEventListener('scroll', () => {
  const progressBar = document.getElementById('progress');
  const nav = document.getElementById('mainNav');
  const total = document.body.scrollHeight - window.innerHeight;

  progressBar.style.width = (total > 0 ? window.scrollY / total * 100 : 0) + '%';
  nav.classList.toggle('scrolled', window.scrollY > 10);
});
