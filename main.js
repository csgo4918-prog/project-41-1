const burgerBtn = document.getElementById('burger-btn');
const burgerClose = document.getElementById('burger-close');
const headerNav = document.getElementById('header__nav');
const linkList = document.querySelectorAll('.header__link');


const burgerFunc = () =>{
    if(headerNav.className.includes('show')){
        headerNav.className = 'header__nav'
    } else{
        headerNav.className = 'header__nav header__nav--show'
    }
}

burgerBtn.onclick = () =>{
    burgerFunc();
};

burgerClose.onclick = () =>{
    burgerFunc();
};

linkList.forEach(item => item.onclick = () =>{
    burgerFunc();
});

headerNav.onclick = () => {
    burgerFunc();
};
document.querySelector('.header__menu').onclick = (e) => {
     e.stopPropagation()
}