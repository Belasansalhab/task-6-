
const left =document.querySelector("#left")
const right =document.querySelector("#right")
const slides = document.querySelectorAll(".slider .slide")
console.log(slides)
let count = 0
left.addEventListener("click" , () => {
    if (count == 4){
        count = 0
    }
    else{
        count++
    }

console.log("test")
slides.forEach(slide => {
    slide.style.transform = `translateX(calc(${count} * (-100% - 24px)))`
})
})
right.addEventListener("click" , () => {
    if (count == 0){
        count = 4
    }
    else{
        count--
    } 
console.log("test")
slides.forEach(slide => {
    slide.style.transform =`translateX(calc(${count} * (-100% - 24px)))`
})
})

document.addEventListener('DOMContentLoaded', () => {

const booksCounterElement = document.getElementById("booksCounter");
const updateBooksCounter = () => {
    let currentBooks = JSON.parse(localStorage.getItem("books")) || defaultBooks;
    if (booksCounterElement) {
        booksCounterElement.innerText = currentBooks.length;
    }
};
updateBooksCounter();
    const slides = document.querySelectorAll('.slider .slide');
    const searchInput = document.getElementById('searchinput');
    const categoryButtons = document.querySelectorAll('#btn-Group .btn');
    const sortSelect = document.getElementById('sortSelect');
    const sliderSection = document.querySelector('.slider');
    const arrows = sliderSection.querySelector('.arrwos');

    function filterSlides() {
    const query = searchInput.value.trim().toLowerCase();
    const activeBtn = document.querySelector('#btn-Group .btn.active-btn');
    let category ;
    if(activeBtn){
        category = activeBtn.dataset.category ;
    }
    else{
        category = 'All';
    }
    slides.forEach(slide => {
        const title = slide.querySelector('h2').textContent.trim().toLowerCase();
        const slideCategory = slide.querySelector('.info span').textContent.trim();

        const matchesCategory = category === 'All' || slideCategory === category;
        const matchesSearch = title.includes(query);

    slide.style.display = (matchesCategory && matchesSearch) ? '' : 'none';
    });
}

    searchInput.addEventListener('input', filterSlides);

    categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active-btn'));
        btn.classList.add('active-btn');
        filterSlides();
    });
    });

    sortSelect.addEventListener('change', () => {
    let ordered = Array.from(slides);

    switch (sortSelect.value) {
    case 'AtoZ':
        ordered.sort((a, b) =>
        a.querySelector('h2').textContent.trim().localeCompare(b.querySelector('h2').textContent.trim()));
        break;
    case 'ZtoA':
        ordered.sort((a, b) =>
        b.querySelector('h2').textContent.trim().localeCompare(a.querySelector('h2').textContent.trim()));
        break;
    case 'priceLowHigh':
        ordered.sort((a, b) =>
        parseFloat(a.querySelector('.info p').textContent.replace('$', '')) -
        parseFloat(b.querySelector('.info p').textContent.replace('$', '')));
        break;
    case 'priceHighLow':
        ordered.sort((a, b) =>
        parseFloat(b.querySelector('.info p').textContent.replace('$', '')) -
        parseFloat(a.querySelector('.info p').textContent.replace('$', '')));
        break;
    default:
        break;
    }

    ordered.forEach(slide => sliderSection.insertBefore(slide, arrows));
});

filterSlides();
});
