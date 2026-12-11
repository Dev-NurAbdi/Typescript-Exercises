interface User {
    username: string;
    password: string;
    email?: string;
    readonly id: number;
}

function login(user: User): void {
    console.log(user.username);
    console.log(user.password);
    console.log(user.email);
}

const u: User = {
    id: 3333333,
    username: "nur",
    password: "33Abs",
    email: "nur@gmail.com"
};

login(u);
u.id = 4444444; // Error