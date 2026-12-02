let productName: string = "Mouse";
let price: number = 2.5;
let discountAvailable: boolean = true;

//  productName = 22; ❌ Error
//  price = "mouse"; ❌ Error
//  discountAvailable = "true"  ❌ Error

console.log(productName)
console.log(price)
console.log(discountAvailable)


// Convert this JS function to TypeScript and add types:
// function getDiscount(price, discount) {
//   return price - price * discount;
// }

function getDiscount(price: number, discount: number) : number{
    return price - discount
}
console.log(getDiscount(100,50))


function printLength(x:unknown){
    if(typeof x === "string"){
           console.log(x.length);
    }else{
         console.log("Xogtu String ma aha");
    }
}
printLength("Hello")
printLength(123)

