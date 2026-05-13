const exploreBtn = document.querySelector('.explore-btn');
const exploreDropdown = document.getElementById('exploreDropdown');
const newsBtn = document.querySelectorAll('.nav-link')[0]; // News & Events
const newsDropdown = document.getElementById('newsDropdown');
const multimediaBtn = document.querySelectorAll('.nav-link')[1]; // Multimedia
const multimediaDropdown = document.getElementById('multimediaDropdown');
const navLinks = document.querySelectorAll('.nav-link');

const clearClicked = () => {
  exploreBtn.classList.remove('clicked');
  navLinks.forEach(link => link.classList.remove('clicked'));
};

const closeDropdown = () => {
  exploreDropdown.classList.remove('active');
  newsDropdown.classList.remove('active');
  multimediaDropdown.classList.remove('active');
};

exploreBtn.addEventListener('click', function(event) {
  event.stopPropagation();
  clearClicked();
  this.classList.add('clicked');
  exploreDropdown.classList.toggle('active');
  newsDropdown.classList.remove('active');
  multimediaDropdown.classList.remove('active');
});

newsBtn.addEventListener('click', function(event) {
  event.stopPropagation();
  clearClicked();
  this.classList.add('clicked');
  newsDropdown.classList.toggle('active');
  exploreDropdown.classList.remove('active');
  multimediaDropdown.classList.remove('active');
});

multimediaBtn.addEventListener('click', function(event) {
  event.stopPropagation();
  clearClicked();
  this.classList.add('clicked');
  multimediaDropdown.classList.toggle('active');
  exploreDropdown.classList.remove('active');
  newsDropdown.classList.remove('active');
});

navLinks.forEach(link => {
  link.addEventListener('click', function(event) {
    event.stopPropagation();
    clearClicked();
    this.classList.add('clicked');
  });
});

// Close dropdown when clicking on any link inside them
exploreDropdown.addEventListener('click', function(event) {
  if (event.target.tagName === 'A') {
    closeDropdown();
  }
});

newsDropdown.addEventListener('click', function(event) {
  if (event.target.tagName === 'A') {
    closeDropdown();
  }
});

multimediaDropdown.addEventListener('click', function(event) {
  if (event.target.tagName === 'A') {
    closeDropdown();
  }
});

document.addEventListener('click', function(event) {
  if (!event.target.closest('.explore-btn') && !event.target.closest('.nav-link') && !event.target.closest('#exploreDropdown') && !event.target.closest('#newsDropdown') && !event.target.closest('#multimediaDropdown')) {
    clearClicked();
    closeDropdown();
  }
});