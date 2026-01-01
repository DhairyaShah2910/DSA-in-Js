let amount = Number(prompt("What is the Final amount ?"));

let  dis = 0;
if(amount> 0 && amount<=5000){
    console.log(amount);
}
else if(amount> 5000 && amount<=7000){
    dis = 5;
}
else if(amount> 7000 && amount<=9000){
    dis = 10;
}
else if(amount> 9000){
    dis = 20;
}
else{
    console.log("Wrong Input")
}

console.log(amount - Math.floor((dis*amount)/100));