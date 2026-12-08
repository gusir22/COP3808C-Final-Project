const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.navlink');

function setMenuState(isOpen) {
    navbar.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
}

// open/close when clicking hamburger button
menuToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.contains('is-open');
    setMenuState(!isOpen);  // set menustate to opposite state
});

// close when clicking away from dropdown
document.addEventListener('click', (event) => {
    const isOpen = navbar.classList.contains('is-open');
    const clickedInsideNavbar = navbar.contains(event.target);
    const clickedMenuToggle = menuToggle.contains(event.target);

    if (
        isOpen &&
        !clickedInsideNavbar &&
        !clickedMenuToggle
    ) {
        setMenuState(false);
    }
})

// close when clicking a navlink
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        setMenuState(false);
    });
});