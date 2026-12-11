"use strict";
var UserRole;
(function (UserRole) {
    UserRole["SUPERADMIN"] = "superadmin";
    UserRole["MODERATOR"] = "moderator";
    UserRole["VIEWER"] = "viewer";
})(UserRole || (UserRole = {}));
function canEdit(role) {
    if (role === UserRole.VIEWER) {
        return false;
    }
    return true;
}
console.log(canEdit(UserRole.SUPERADMIN)); // true
console.log(canEdit(UserRole.MODERATOR)); // true
console.log(canEdit(UserRole.VIEWER)); // false
// 2
const button = document.querySelector("button");
button.disabled = true;
