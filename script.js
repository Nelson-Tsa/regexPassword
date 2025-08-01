const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d](?=.*?[#?!@$%^&*-]).{8,}$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const regexPhone = /^\+?[1-9]\d{1,14}$/;

const boutonValider = document.getElementById('valider');
const inputPassword = document.getElementById('password');
const inputEmail = document.getElementById('email');
const inputPhone = document.getElementById('phone');

boutonValider.addEventListener('click', () => {
    const password = inputPassword.value;

    // if (validatePassword(password) && validateEmail(email) && validatePhone(phone)) {
        if (validatePassword(password) ) {
        console.log('Validation réussie');
    } else {
        console.log('Validation échouée');
    }
});


function validatePassword(password) {
    return regexPassword.test(password);
}

// function validateEmail(email) {
//     return regexEmail.test(email);
// }

// function validatePhone(phone) {
//     return regexPhone.test(phone);
// }

function remplirJaugeValidationPassword(password) {
    const strengthBar = document.getElementById('strength-bar');
    let strength = 0;

        if (password.length >= 9) {
            strength += 20; 
        }
        if (/[A-Z]/.test(password)) {
            strength += 20;
        }
        if (/[a-z]/.test(password)) {
            strength += 20;
        }
        if (/\d/.test(password)) {
            strength += 20; 
        }
        if (/[#?!@$%^&*-]/.test(password)) {
            strength += 20; 
        }
        
    strengthBar.value = strength;

    strengthBar.classList.remove('red', 'orange', 'green');

    if (strength === 100) {
        strengthBar.classList.add('green');
    } else if (strength >= 60) {
        strengthBar.classList.add('orange');
    } else {
        strengthBar.classList.add('red');
    }
}

addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password');

    passwordInput.addEventListener('input', () => {
        remplirJaugeValidationPassword(passwordInput.value);
    });
});