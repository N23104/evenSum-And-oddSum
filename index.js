let numbers =[5,8,2,10,3,7 ,25,40,20,5];

let evenSum =0;
let oddSum = 0;

  for (let i =0; i<numbers.length;i++){
    if(numbers[i] %2 ===0){
        evenSum +=numbers[i];


    }else{
        oddSum += numbers[i];
    }
  }

  console.log(" even number:", evenSum);
  console.log(" odd number:", oddSum);