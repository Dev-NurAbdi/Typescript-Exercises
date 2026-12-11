// 1 
enum UserRole {
    SUPERADMIN = "superadmin",
    MODERATOR = "moderator",
    VIEWER = "viewer"
}
function canEdit(role: UserRole) {
    if(role === UserRole.VIEWER){
        return false
    }
        return true;
}
console.log(canEdit(UserRole.SUPERADMIN)); // true
console.log(canEdit(UserRole.MODERATOR));  // true
console.log(canEdit(UserRole.VIEWER));     // false

// 2
const button = document.querySelector("button") as HTMLButtonElement;
button.disabled = true; 