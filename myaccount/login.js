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
const loginButton = document.getElementById('b2');
loginButton.addEventListener('click', function() {
    const isEmailValid = checkEmail(); 
    const isPasswordValid = checkPassword(); 
    
    if (isEmailValid && isPasswordValid) {
        alert("Success");
    }
});










document.getElementById('b1').addEventListener('click', function() {
    const sig = document.querySelector('.sig');
    const hidden = document.getElementById('hidden');

    sig.style.display = 'none';
    hidden.style.display = 'block';
});

document.getElementById('back').addEventListener('click', function() {
    const sig = document.querySelector('.sig');
    const hidden = document.getElementById('hidden');
    
    hidden.style.display = 'none';
    sig.style.display = 'block';
});

