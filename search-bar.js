// search bar logic 
const input = document.getElementById('searchInput');
const dropdown = document.getElementById('dropdownLinks');
const links = dropdown.getElementsByTagName('a');

input.addEventListener('focus', () => {
    dropdown.style.display = 'block';
});

input.addEventListener('input', () => {
    const value = input.value.toLowerCase();
    for (let i = 0; i < links.length; i++) {
        const text = links[i].textContent.toLowerCase();
        links[i].classList.toggle('hide', !text.includes(value));
    }
});

document.addEventListener('click', function (event) {
    const isClickInside = input.contains(event.target) || dropdown.contains(event.target);
    if (!isClickInside) {
        dropdown.style.display = 'none';
    }
});
