// like button logic
// document.querySelectorAll(".like").forEach((likeBtn) => {
//     likeBtn.addEventListener("click", () => {
//         likeBtn.style.background = "black";
//         likeBtn.style.color = "white";
//     });
// });


// aside bar toggle logic
const asideToggleBtn = document.getElementById('asideToggleBtn');
const asideBar = document.getElementById('asideBar');
asideToggleBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    asideBar.classList.toggle('open');
});

// Close aside bar when clicking outside
document.addEventListener('click', function (e) {
    if (asideBar.classList.contains('open')) {
        // Check if click is outside aside bar and toggle button
        if (!asideBar.contains(e.target) && !asideToggleBtn.contains(e.target)) {
            asideBar.classList.remove('open');
        }
    }
});

// Top bar show/hide on scroll logic
const topBar = document.getElementById('mainTopBar');
window.addEventListener('scroll', function () {
    if (window.scrollY > 20) {
        topBar.classList.add('visible');
    } else {
        topBar.classList.remove('visible');
    }
});

// hero section video logic
function setupHoverPlay(videoId, otherId) {
    const video = document.getElementById(videoId);
    const otherVideo = document.getElementById(otherId);
    video.addEventListener('mouseenter', function () {
        video.play();
        otherVideo.classList.add('blur');
    });
    video.addEventListener('mouseleave', function () {
        video.pause();
        otherVideo.classList.remove('blur');
    });
}
setupHoverPlay('video1', 'video2');
setupHoverPlay('video2', 'video1');


// toggle submenu logic 
function toggleSubMenu(id) {
    const subMenu = document.getElementById(id);
    subMenu.classList.toggle('sub-menu-open');
}




