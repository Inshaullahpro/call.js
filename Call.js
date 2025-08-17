function SetUsername(username){
    // complex DB calls
    this.username = username
    console.log("called");
    
}

function CreativeUser(username, email, password){
    SetUsername.call(this, username)

    this.email = email;
    this.password = password;
}

const chai = new CreativeUser("chai", "chai@fb", "123");
console.log(chai);


