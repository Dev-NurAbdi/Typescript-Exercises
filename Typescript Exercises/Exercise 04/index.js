"use strict";
function login(user) {
    console.log(user.username);
    console.log(user.password);
    console.log(user.email);
}
const u = {
    id: 3333333,
    username: "nur",
    password: "33Abs",
    email: "nur@gmail.com"
};
login(u);
// u.id = 4444444; // Error
