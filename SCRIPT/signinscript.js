'use strict';


const users = JSON.parse(localStorage.getItem('USERS') || '[]');
const tasks = JSON.parse(localStorage.getItem("TASKS") || '[]');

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

function System() {

    
    System.createuser = function(username, password, chkPassword) {
        if (username.trim() === '' || password.trim() === '' || chkPassword.trim() === '') {
            return 0;
        }
        if (password === chkPassword) {
            const userfind = users.find(user => user.username === username);
            if (userfind) {
                showMessage('User already exists', 2000)
                return 0
            }
            let n = 0
            users.push({
                username: username.trim(),
                password: password.trim()
            })
            tasks.push({
                username: username.trim(),
                task: 'Without work',
                status: 'Without work'
            })
            localStorage.setItem('TASKS', JSON.stringify(tasks))
            localStorage.setItem('USERS', JSON.stringify(users))
            return 1;
        } else {
            showMessage('User creation failed. Passwords do not match or fields are empty.', 3000)
            return 0;
        }
    };

    System.getpass = function(username) {
        const user = users.find(
            user => user.username === username
        );
        if (user) {
            return user;
        }

        console.log('User not found');
        return null;
        }
    return System;
}
const sys = System();


const box = document.querySelector('#signbox');
box.textContent = 'SIGN IN';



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


const chkPassword = document.createElement('input');
chkPassword.type = 'password';
chkPassword.placeholder = 'Confirm password';
chkPassword.classList.add('checkpasswordfield')
chkPassword.classList.add('placeholder')
document.body.appendChild(chkPassword);


const signbutton = document.createElement('button');
signbutton.textContent = 'Create User';
signbutton.type = 'button';
signbutton.classList.add('signbutt');
signbutton.classList.add('button')
signbutton.addEventListener('click', () => {
    const createdUser = sys.createuser(username.value, password.value, chkPassword.value)
    if ( createdUser === 1) {
        showMessage('User created successfully', 2000);
        setTimeout(() => {window.location.href = '../HTML/login.html'}, 1000);
    } else {
        showMessage('User creation failed', 2000)
    }
    username.value = '';
    password.value = '';
    chkPassword.value = '';
});
document.body.appendChild(signbutton);

const loginbutt = document.createElement('button');
loginbutt.textContent = 'Already have account?'
loginbutt.type = 'button'
loginbutt.classList.add('signtologbutt')
loginbutt.classList.add('button')
loginbutt.addEventListener('click', () => {
    window.location.href = '../HTML/login.html'
})
document.body.append(loginbutt)


const mainpg = document.createElement('button');
mainpg.textContent = 'Main Page'
mainpg.type = 'button'
mainpg.classList.add('mainpgbutton')
mainpg.classList.add('button')
mainpg.addEventListener('click', () => {
    window.location.href = '../HTML/index.html'
})
document.body.append(mainpg)

