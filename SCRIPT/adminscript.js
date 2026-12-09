'use strict'

const users = JSON.parse(localStorage.getItem('USERS') || '[]');
const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
const tasks = JSON.parse(localStorage.getItem("TASKS") || '[]')


function clearUsers() {
    localStorage.removeItem('USERS');
    users.length = 0

    users.push({
        username: 'Admin',
        password: 'passmeplease123',
    })


    localStorage.setItem('USERS', JSON.stringify(users))
}

function clearTasks() {
    localStorage.removeItem('TASKS');
    tasks.length = 0

    tasks.push({
        username: 'Admin',
        task: 'Work',
        status: 'All time work'
    })


    localStorage.setItem('TASKS', JSON.stringify(tasks))
}

function exportfunc(name) {
    const data = localStorage.getItem(name);
    const blob = new Blob ([data], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name + ".json";
    a.click();
    URL.revokeObjectURL(url);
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




const box = document.querySelector('#head');
box.textContent = 'Admin Page';



const uservis = document.querySelector('#usersbox');
const usersarray = []
users.forEach(element => {
     usersarray.push(element.username + ': ' + element.password + '\n')
});
uservis.textContent = 'Logins + passwords:' + '\n' + '\n' + usersarray.join('');

const usertaskvis = document.querySelector('#userstaskbox');
const usertaskarray = []
tasks.forEach(element => {
     usertaskarray.push(element.username + ': ' + element.task + '\n')
});
usertaskvis.textContent = 'Tasks:' + '\n' + '\n' + usertaskarray.join('');


const downusers = document.createElement('button');
downusers.textContent = 'Export users'
downusers.type = 'button'
downusers.classList.add('exportbutt')
downusers.classList.add('button')
downusers.addEventListener('click', () => {
    exportfunc('USERS')
    showMessage('Users was exported', 2000)
})
document.body.append(downusers)

const downtasks = document.createElement('button');
downtasks.textContent = 'Export tasks'
downtasks.type = 'button'
downtasks.classList.add('downtasks')
downtasks.classList.add('button')
downtasks.addEventListener('click', () => {
    exportfunc('TASKS')
    showMessage('Tasks was exported', 2000)
})
document.body.append(downtasks)

const clearusersbutton = document.createElement('button')
clearusersbutton.textContent = 'CLEAR USERS'
clearusersbutton.type = 'button'
clearusersbutton.classList.add('button')
clearusersbutton.classList.add('clusbutton')
clearusersbutton.addEventListener('click', () => {
    clearUsers()
    showMessage('Users was cleared', 2000)
    location.reload()
})
document.body.appendChild(clearusersbutton)


const cleartasksbutton = document.createElement('button')
cleartasksbutton.textContent = 'CLEAR TASKS'
cleartasksbutton.type = 'button'
cleartasksbutton.classList.add('button')
cleartasksbutton.classList.add('cltasbutton')
cleartasksbutton.addEventListener('click', () => {
    clearTasks()
    showMessage('Tasks was cleared', 2000)
    location.reload()
})
document.body.appendChild(cleartasksbutton)


const mainpg = document.createElement('button');
mainpg.textContent = 'Main Page'
mainpg.type = 'button'
mainpg.classList.add('mainbutton')
mainpg.classList.add('button')
mainpg.addEventListener('click', () => {
    window.location.href = '../HTML/index.html'
})
document.body.append(mainpg)


const mem = document.createElement('button');
mem.textContent = 'Log file'
mem.type = 'button'
mem.classList.add('membutton')
mem.classList.add('button')
mem.addEventListener('click', () => {
    window.location.href = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
})
document.body.append(mem)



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


