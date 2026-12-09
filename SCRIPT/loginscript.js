'use strict'

const users = JSON.parse(localStorage.getItem('USERS') || '[]');
const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
let account = ''

function checkUser(username, password) {
    const user = users.find(user => user.username === username && user.password === password);
    if (user) {
        account = username
        localStorage.setItem("CURRENT_USER", JSON.stringify(account));
    return 1
    }
}

function showMessage(message, duration) {
    const container = document.getElementById('messagebox');
    const toast = document.createElement('div');

    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, duration);
}

const box = document.querySelector('#logbox');
box.textContent = 'LOG IN';

const username = document.createElement('input');
username.type = 'username';
username.placeholder = 'Enter username';
username.classList.add('userfield')
username.classList.add('placeholder')
document.body.appendChild(username);


const password = document.createElement('input');
password.type = 'password';
password.placeholder = 'Enter password';
password.classList.add('passwordfield')
password.classList.add('placeholder')
document.body.appendChild(password);


const logbutton = document.createElement('button');
logbutton.textContent = 'Log In';
logbutton.type = 'button';
logbutton.classList.add('logbutton');
logbutton.classList.add('button')
logbutton.addEventListener('click', () => {
    if ( checkUser(username.value, password.value) === 1) {
        // alert('Log in successful');
        setTimeout(10)
        window.location.href = '../HTML/index.html'
    } else {
        showMessage('Uncorrect username or password', 3000)
    }
    password.value = '';
});
document.body.appendChild(logbutton);

const signbutt = document.createElement('button');
signbutt.textContent = 'Havent created account yet?'
signbutt.type = 'button'
signbutt.classList.add('logtosignbutt')
signbutt.classList.add('button')
signbutt.addEventListener('click', () => {
    window.location.href = '../HTML/signin.html'
})
document.body.append(signbutt)

const mainpg = document.createElement('button');
mainpg.textContent = 'Main Page'
mainpg.type = 'button'
mainpg.classList.add('mainpgbutton')
mainpg.classList.add('button')
mainpg.addEventListener('click', () => {
    window.location.href = '../HTML/index.html'
})
document.body.append(mainpg)

