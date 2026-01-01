let unit = Number(prompt("Your Unit is:")) // 800
let amount = 0
if(unit > 400){
    amount+= (unit-400)*13 // 400 (5200)
    unit = 400 
}
if(unit > 200 && unit <= 400 ){
    amount+= (unit-200)* 8 // 200 (1600)
    unit = 200
}
if(unit > 100 && unit <= 200){
    amount += (unit-100)*6 // 100 (600)
    unit = 100
}
amount+= unit*4 // 0 (400)

console.log(amount)