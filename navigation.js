document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('aside a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            
            links.forEach(l => l.style.backgroundColor = '');
            
            this.style.backgroundColor = '#ccc';
        });
    });

    const moreLink = document.querySelector('a[href="More"]');
    if (moreLink) {
        moreLink.href = 'future-robotics.html'; 
    }
});