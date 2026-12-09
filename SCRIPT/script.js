'use strict'

const users = JSON.parse(localStorage.getItem('USERS') || '[]');
const currentUser = JSON.parse(localStorage.getItem("CURRENT_USER"));
const tasks = JSON.parse(localStorage.getItem("TASKS") || '[]')

console.log(currentUser);
const usertask = tasks.find(user => user.username === currentUser)
console.log(usertask)



function showMessage(message, duration) {
    const hello = message;
    const container = document.getElementById('messagebox');
    const toast = document.createElement('div');

    toast.className = 'toast';
    toast.textContent = hello;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, duration);
}


function Task() {
    Task.Create = function(person, task) {
        const founduser = tasks.find(user => user.username === person.trim())
        if (!founduser) {
            showMessage('User was not found', 3000)
            return 0
        }
        founduser.task = ''
        founduser.task = task
        founduser.status = 'In Progress'
        console.log(founduser)
        console.log(tasks)
        localStorage.setItem('TASKS', JSON.stringify(tasks))
        return 1
    }

    Task.Complete = function() {
        const founduser = tasks.find(user => user.username === currentUser.trim())
        founduser.task = 'Without work'
        founduser.status = 'Completed'
        localStorage.setItem('TASKS', JSON.stringify(tasks))
        return 1
    }

    return Task
}

const usertasks = Task()

const head = document.querySelector('#head');
head.textContent = 'Main Page';
const box = document.querySelector('#box');


const signbutton = document.createElement('button');
signbutton.textContent = 'Sign in Page'
signbutton.type = 'button'
signbutton.style.display = ""
signbutton.classList.add('signpgbutton')
signbutton.classList.add('button')
signbutton.addEventListener('click', () => {
    window.location.href = '../HTML/signin.html'
})
document.body.append(signbutton)

const logbutton = document.createElement('button');
logbutton.textContent = 'Log in Page'
logbutton.type = 'button'
logbutton.style.display = ""
logbutton.classList.add('logpgbutton')
logbutton.classList.add('button')
logbutton.addEventListener('click', () => {
    window.location.href = '../HTML/login.html'
})
document.body.append(logbutton)






const admin = document.createElement('button');
admin.textContent = 'Admin'
admin.type = 'button'
admin.style.display = "none"
admin.classList.add('adminbutt')
admin.classList.add('button')
admin.addEventListener('click', () => {
    window.location.href = '../HTML/admin.html'
})
document.body.append(admin)



const logountbutton = document.createElement('button')
logountbutton.textContent = 'Log Out'
logountbutton.type = 'button'
logountbutton.style.display = "none"
logountbutton.classList.add('button')
logountbutton.classList.add('logoutbutt')
logountbutton.addEventListener('click', () => {
    localStorage.removeItem("CURRENT_USER");
    location.reload();
})
document.body.append(logountbutton)

const accountbutton = document.createElement('button')
accountbutton.textContent = 'Account'
accountbutton.type = 'button'
accountbutton.style.display = "none"
accountbutton.classList.add('button')
accountbutton.classList.add('accountbutton')
accountbutton.addEventListener('click', () => {
    window.location.href = '../HTML/account.html'
})
document.body.append(accountbutton)


const userplace = document.createElement('textarea');
userplace.placeholder = 'Enter username';
userplace.style.display = "none"
userplace.classList.add('userplace')
userplace.classList.add('placeholder')
document.body.appendChild(userplace);

const taskplace = document.createElement('textarea');
taskplace.style.display = "none"
taskplace.classList.add('taskplace')
taskplace.classList.add('placeholder')
document.body.appendChild(taskplace);



const submbutton = document.createElement('button');
submbutton.textContent = 'SUBMIT TASK'
submbutton.type = 'button'
submbutton.style.display = "none"
submbutton.classList.add('submbutton')
submbutton.classList.add('button')
submbutton.addEventListener('click', () => {
    const crttask = usertasks.Create(userplace.value, taskplace.value)
    if (crttask === 1) {
        showMessage("Task was given", 3000)
        userplace.value = ''
        taskplace.value = ''
    } else {
        showMessage("Some problems occured", 3000)
    }
})
document.body.append(submbutton)



const compbutton = document.createElement('button');
compbutton.textContent = 'COMPLETE TASK'
compbutton.type = 'button'
compbutton.style.display = "none"
compbutton.classList.add('comptaskbutton')
compbutton.classList.add('button')
compbutton.addEventListener('click', () => {
    const comptask = usertasks.Complete()
    if (comptask === 1) {
        showMessage("Task was completed", 3000)
        location.reload()
    } else {
        showMessage("Some problems occured", 3000)
    }
})
document.body.append(compbutton)

const task = document.querySelector('#taskbox');
task.style.display = "none"

const tasksprogress = document.querySelector('#taskprogbox');
const tasksarray = []
tasks.forEach(element => {
     tasksarray.push(element.username + ': ' + element.status + '\n')
});
tasksprogress.textContent = tasksarray.join('');
tasksprogress.style.display = 'none'

if (currentUser) {
    box.textContent = 'Check task here';
    signbutton.style.display = "none"
    task.textContent = usertask.task;
    task.style.display = ""
    logbutton.style.display = "none"
    compbutton.style.display = ""
    logountbutton.style.display = ""
    accountbutton.style.display = ""
    showMessage('Greetings' + ' ' + currentUser, 2000)
}

if (currentUser == 'Admin') {
    box.textContent = 'Enter task here';
    taskplace.style.display = ""
    admin.style.display = ""
    task.style.display = "none"
    compbutton.style.display = "none"
    accountbutton.style.display = "none"
    tasksprogress.style.display = ''
    submbutton.style.display = ""
    userplace.style.display = ""
}

