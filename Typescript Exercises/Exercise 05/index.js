"use strict";
function echo(date) {
    return date;
}
const myname = echo("ali");
console.log(myname.toUpperCase());
const age = echo(22);
console.log(age.toFixed());
function products(items) {
    return items[4];
}
const LastProduct = products(["Mouse", "labtop", "keyboard", "memory", "charger"]);
console.log(LastProduct);
const StringResponse = {
    success: true,
    date: "hello"
};
console.log(StringResponse);
const UserResponse = {
    success: true,
    date: {
        name: "nur",
        id: 33
    }
};
console.log(UserResponse);
