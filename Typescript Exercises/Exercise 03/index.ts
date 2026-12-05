function FullName(frist: string, last: string) : string{
    return `Hello ${frist} ${last}`
}
console.log("Nur","Abdi")

function RegisterUser(Username: string,  language:string = "En", isAdmin?: boolean,){
    return `${Username} ${isAdmin} ${language}`
}
console.log(RegisterUser("nur","Somaali",true))

function Average(...scores: number[]) : number{
    return scores.reduce((total,sum) => total+sum, 0)
}
console.log(Average(123,33,44,88))