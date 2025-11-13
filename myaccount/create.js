
function checkEmail() {
    let email = document.getElementById('email').value;

    if (email === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter your email!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false;
    } else if (!email.includes('@')) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter a valid email!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false;
    }
    return true;
}

function checkName() {
    let name = document.getElementById('name').value;

    if (name === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please write a valid name!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false;
    } else if (name.split(' ').length > 10) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Name should not exceed 10 words!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false;
    }
    return true;
}

function checkForname() {
    let forname = document.getElementById('forname').value;

    if (forname === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter your forname!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false; 
    }
    return true; 
}

function checkPassword() {
    let password = document.getElementById('pass').value;

    if (password === "") {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter your password!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false; 
    } else if (password.length < 6) {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Password should be at least 6 characters long!',
            confirmButtonColor: '#3085d6',
            confirmButtonText: 'OK'
        });
        return false; 
    }
    return true; 
}
const createAccountButton = document.getElementById('b2');
createAccountButton.addEventListener('click', function() {
    const isEmailValid = checkEmail(); 
    const isNameValid = checkName(); 
    const isFornameValid = checkForname(); 
    const isPasswordValid = checkPassword(); 
    
    if (isEmailValid && isNameValid && isFornameValid && isPasswordValid) {
        alert("Success");
    }
});