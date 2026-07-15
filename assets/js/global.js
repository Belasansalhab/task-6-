const buttons = document.querySelectorAll('.nav-btn');
const storeBtn= buttons[0];
const adminBtn= buttons[1];
storeBtn.addEventListener('click' , () =>
{
    adminBtn.classList.remove('active-button')
    storeBtn.classList.add('active-button')
    window.location.href = 'index.html'
})
adminBtn.addEventListener('click' , () =>
{
    storeBtn.classList.remove('active-button')
    adminBtn.classList.add('active-button')
    window.location.href = 'admin.html'
})
