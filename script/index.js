//Write a isValidPassword function 
//It accepts 2 arguments: password and username 
//Password must:
//- be at least 8 characters  
//- cannot contain spaces  
//- cannot contain the username  
//If all requirements are met, return true,  otherwise return false 

function isValidPassword(password, username) {
    if (password.length < 8) {
        return false;
    }
    if (password.includes(' ')) {
        return false;
    }
    if (password.includes(username)) {
        return false;
    }
    return true;
}

// Example hur det skulle fungera:
console.log(isValidPassword("Emilyunsworth123", "user")); // true
console.log(isValidPassword("short", "user")); // false
console.log(isValidPassword("no spaces allowed", "user")); // false
console.log(isValidPassword("userpassword", "user")); // false  
console.log(isValidPassword("Emily unsworth123", "user")); // false
console.log(isValidPassword("Emily123", "user")); // true