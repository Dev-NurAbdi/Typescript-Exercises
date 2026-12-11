function echo<t> (date: t): t {
    return date
}

const myname = echo("ali")
console.log(myname.toUpperCase())

const age = echo(22);
console.log(age.toFixed())


function products<t> (items: t[]) : t {
    return items[4]
}
const LastProduct = products(["Mouse","labtop","keyboard","memory","charger"]);
console.log(LastProduct)

interface ApiResult<t> {
    success: boolean,
    date: t,
}
const StringResponse: ApiResult<string> = {
    success: true,
    date: "hello"
}
console.log(StringResponse)
const UserResponse: ApiResult<{name: string, id: number}> = {
    success: true,
    date : {
        name: "nur",
        id: 33
    }
}
console.log(UserResponse)

