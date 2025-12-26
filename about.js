// Hero button scroll to volunteer page (homepage)
const heroBtn = document.getElementById('heroBtn');
if(heroBtn){
    heroBtn.addEventListener('click', function() {
        window.location.href = 'volunteer.html';
    });
}
