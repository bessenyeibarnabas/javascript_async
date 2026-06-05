///**
// * 
// * @param {number} num 
// * @returns {Promise<number|string>}
// */
//const buyaApple1 = (num) => {
//    if(num < 5){
//        return Promise.resolve(num);
//    }
//    else{
//        return Promise.reject("hiba");
//    }
//}
//console.log("indul a program");
//const res1 = buyaApple1(6);
//console.log(res1);
//res1.then((value) =>{
//    console.log(value);
//}).catch((e) => {
//    console.log(e);
//})
//console.log("vége a programnak")

const buyapple2 = (num) =>{
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            if (num < 5){
                resolve(num);
            }
            else{
                reject(num)
            }
        }, 3000)
    })
}
console.log("buy2 indul");
const res2 = buyapple2(3);
console.log(res2);
res2.then((value) => {
    console.log("vett almák: " + value);
}).catch((value) => {
    console.log("nincs ennyi, csak ennyi: " + value)
})
console.log("vége");

console.log("buy2 indul");
const res3 = buyapple2(5);
console.log(res3);
res3.then((value) => {
    console.log("vett almák: " + value);
}).catch((value) => {
    console.log("nincs ennyi, csak ennyi: " + value)
}).finally(() =>{
    console.log('vége');
})
console.log("vége");


