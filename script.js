let fruits = ['apple', 'banana', 'watermelon', 'orange'];
console.log(fruits) 

alert('boshlanish arryning ununligi:' +  fruits.length)

let user = confirm('sizning arryingizdan malumotlarni olib tashlomoqchimiz')
if(user){
    let fruit = ['apple', 'banana', 'watermelon', 'orange'];
    console.log(fruit.pop())

    alert('arryning uzunligi:' + ' ' + fruit.length)
    console.log(fruit);
}
else{
    let fruit = ['apple', 'banana', 'watermelon', 'orange'];
    alert( 'arryning uzunligi:' + ' ' + fruit.length);
}
