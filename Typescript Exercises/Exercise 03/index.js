"use strict";
function FullName(frist, last) {
    return `Hello ${frist} ${last}`;
}
console.log("Nur", "Abdi");
function RegisterUser(Username, language = "En", isAdmin) {
    return `${Username} ${isAdmin} ${language}`;
}
console.log(RegisterUser("nur", "Somaali", true));
function Average(...scores) {
    return scores.reduce((total, sum) => total + sum, 0);
}
console.log(Average(123, 33, 44, 88));
