let users = [];

// Function to add a user to the users array
const addUser = (username, name, age, country) =>{
    users.push({username, name, age, country});
};

// Function to display all users in the users array
const showUsers = () =>{
    console.log(users);
};

// Function to filter and return users who are 18 years old or older
const adultUsers = () => {
    return users.filter(user => user.age >=18);
};

// Function to search for a user by their username
const searchUser = (username) =>{
    const user = users.find(user => user.username  === username);
    if (!user) {
        return "User not found";
    }
    return user;
};

// Function to delete a user from the users array based on their username
const deleteUser = (username) => {
    users = users.filter(user => user.username !== username);
    return users;
};

const countUsers = () => {
    return users.length;
};

addUser('shawonone', "Shawon", 21, "Bangladesh");
addUser('mariatwo', "Maria", 17, "Italy");
addUser('rahimthree', "Rahim", 25, "Bangladesh");

showUsers();
console.log(adultUsers());
console.log(searchUser('mariatwo'));
deleteUser('mariatwo');
console.log(countUsers());