let ans = Number(prompt("What's your age?"))
console.log(ans)

if(isNaN(ans)){
    console.log("Wriong Input");
}
else if (ans>=18){
    console.log("You can vote")
}
else{
    console.log("You can't vote");
}