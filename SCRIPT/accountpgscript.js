'use strict'

const users = JSON.parse(localStorage.getItem('USERS') || '[]');
const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
const tasks = JSON.parse(localStorage.getItem("TASKS") || '[]')


const head = document.querySelector('#head');
head.textContent = 'Account Page';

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

function chngepass(oldPassword, newPassword) {
        if (oldPassword.trim() === '' || newPassword.trim() === '') {
            showMessage('Fields cannot be empty');
            return;
        }
        const foundUser = users.find(item => item.username === currentUser)

        if (!foundUser){
            showMessage('User not found', 3000)
            return 0
        }

        if (foundUser.password === oldPassword) {
            foundUser.password = newPassword
            localStorage.setItem('USERS', JSON.stringify(users))
            return 1
        } else {
            showMessage('Incorrect password', 3000);
            return 0
        }
}


function chngeusername(newUsername) {
        if (newUsername.trim() === '') {
            showMessage('Field cannot be empty');
            return;
        }
        const foundUser = users.find(item => item.username === currentUser)
        const foundUsertasks = tasks.find(item => item.username === currentUser)
        const alrexist = users.find(item => item.username === newUsername)

        if (alrexist) {
            showMessage('Username already exists', 3000)
            return 0
        }
        if (!foundUser){
            showMessage('User not found', 3000)
            return 0
        }
        
        foundUsertasks.username = newUsername.trim()
        foundUser.username = newUsername.trim()

        localStorage.setItem("CURRENT_USER", JSON.stringify(foundUser.username))
        localStorage.setItem('USERS', JSON.stringify(users))
        localStorage.setItem('TASKS', JSON.stringify(tasks))
        return 1
}

const box = document.querySelector('#box');
box.textContent = 'User' + ' ' + '"' + currentUser + '"' + ' ' + 'Page';

const img = document.createElement('img');
img.src = '../Images/profilepic3.jpg';
img.alt = 'Profile photo';
img.classList.add('card-img');
document.body.appendChild(img);

const newusername = document.createElement('input');
newusername.type = 'username';
newusername.placeholder = 'Enter new username';
newusername.style.display = ""
newusername.classList.add('newusername')
newusername.classList.add('placeholder')
document.body.appendChild(newusername);

const chngeuser = document.createElement('button');
chngeuser.textContent = 'Change Username'
chngeuser.type = 'button'
chngeuser.style.display = ""
chngeuser.classList.add('chngeuserbutt')
chngeuser.classList.add('button')
chngeuser.addEventListener('click', () => {
    if (chngeusername(newusername.value) === 1) {
        showMessage('Username was changed', 3000)
        newusername.value = ''
        setTimeout(() => {location.reload()}, 1000);
    } else {
        //showMessage('Some problems occured', 3000)
    }
})
document.body.append(chngeuser)

const password = document.createElement('input');
password.type = 'password';
password.placeholder = 'Enter previous password';
password.style.display = ""
password.classList.add('prevpasswordfield')
password.classList.add('placeholder')
document.body.appendChild(password);


const newpassword = document.createElement('input');
newpassword.type = 'password';
newpassword.placeholder = 'Enter new password';
newpassword.style.display = ""
newpassword.classList.add('newpasswordfield')
newpassword.classList.add('placeholder')
document.body.appendChild(newpassword);


const mainpg = document.createElement('button');
mainpg.textContent = 'Main Page'
mainpg.type = 'button'
mainpg.classList.add('mainbutton')
mainpg.classList.add('button')
mainpg.addEventListener('click', () => {
    window.location.href = '../HTML/index.html'
})
document.body.appendChild(mainpg)

const chngepassbutton = document.createElement('button');
chngepassbutton.textContent = 'Change Password'
chngepassbutton.type = 'button'
chngepassbutton.style.display = ""
chngepassbutton.classList.add('resetbutton')
chngepassbutton.classList.add('button')
chngepassbutton.addEventListener('click', () => {
    if (chngepass(password.value, newpassword.value) === 1) {
        showMessage('Password was changed', 3000)
        password.value = '';
        newpassword.value = '';
    }
})
document.body.append(chngepassbutton)


const logountbutton = document.createElement('button')
logountbutton.textContent = 'Log Out'
logountbutton.type = 'button'
logountbutton.classList.add('button')
logountbutton.classList.add('logoutbutt')
logountbutton.addEventListener('click', () => {
    localStorage.removeItem("CURRENT_USER");
    window.location.href = '../HTML/index.html';
})
document.body.append(logountbutton)


if (currentUser == 'Admin') {
    newusername.style.display = "none"
    newpassword.style.display = "none"
    password.style.display = "none"
    chngeuser.style.display = "none"
    chngepassbutton.style.display = "none"
}

