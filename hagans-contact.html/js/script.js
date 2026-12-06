// =================================================================
// MOBILE NAVIGATION HAMBURGER
// =================================================================

// what it is: an immediate function. 
// what it does: wraps the menu code so it doesn't mess with other scripts. 
// what it means: keeps the code clean and organized.
(function () {
  // what it is: variable for the menu button. 
  // what it does: finds the button in the html. 
  // what it means: tells the script which button to watch for clicks.
  var btn = document.querySelector('.menu-toggle');
  
  // what it is: variable for the nav list. 
  // what it does: finds the navigation links. 
  // what it means: tells the script which menu to show or hide.
  var nav = document.getElementById('primary-nav');
  
  // what it is: a safety check. 
  // what it does: stops the script if the button or nav is missing. 
  // what it means: prevents the website from crashing on pages without a menu.
  if (!btn || !nav) return;

  // what it is: setOpen function. 
  // what it does: adds or removes the 'menu-open' class and updates aria-expanded. 
  // what it means: actually opens or closes the menu for the user and screen readers.
  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  // what it is: click listener. 
  // what it does: runs setOpen when the hamburger is clicked. 
  // what it means: makes the button actually do something when tapped.
  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  // what it is: link listener. 
  // what it does: closes the menu when any link inside it is clicked. 
  // what it means: stops the menu from blocking the page after you navigate.
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setOpen(false); });
  });

  // what it is: keyboard listener. 
  // what it does: closes the menu when the Escape key is pressed. 
  // what it means: lets users close the menu quickly using the keyboard.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();