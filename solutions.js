process.stdin.on('data',(chunk)=>{
   const value= main(chunk.toString())
    process.stdout.write(value)
})

// 1.Print All Factors of a Number
function main(input){
    let num=parseInt(input)
    let arr=[1]
    for(let i=2;i<=(input/2);i++){
        if((num%i) == 0)
            arr.push(i)
    } arr.push(num)
return arr+'\n'
}

// 2.Print All Multiples of a Number up to N
function main(input){
    let [num,limit]=input.split(' ')
    num=parseInt(num)
    limit=parseInt(limit)
    let arr=[]
    //solution 1
    // let i=1
    // while((num*i)<=limit){
    //     arr.push(num*i)
    //     i++
    // }

    //solution 2
    for(let i=1;i<=(limit/num);i++){
            arr.push(i*num)
    } 
return arr+'\n'
}

// 3.Find the HCF (Highest Common Factor) or GCD of Two Numbers
function main(input){
    let [num1,num2]=input.split(' ')
    num1=parseInt(num1)
    num2=parseInt(num2)
   function makepositive(n){
        if(n<0)
          return -n
        else
            return n
    }
   num1= makepositive(num1)
   num2= makepositive(num2)
    let num=num1<num2?num1:num2
    let hcf
    if(num1%num ==0 && num2%num ==0)
        return num +'\n'
    //solution 1
    let i=(num/2).toFixed()
    while(i>=1){
        if(num1%i ==0 && num2%i ==0) 
             return i +'\n'
            i--
        }
    // let j=1
    // while((num/j)>=1){
    //     let div=(num/j).toFixed()   //divide by j 1-->num , divide by (num/j) num-->1
    //     if(num1%div ==0 && num2%div ==0)
    //          return (num/j) +'\n'
    //     j++
    // }
    return '0'
}

// 4.Find the LCM (Least Common Multiple) of Two Numbers
function main(input){
    let [num1,num2]=input.split(' ')
    num1=parseInt(num1)
    num2=parseInt(num2)
   function makepositive(n){
        if(n<0)
          return -n
        else
            return n
    }
   num1= makepositive(num1)
   num2= makepositive(num2)
    let num=num1>num2?num1:num2
    //solution 1
    let i=1
    while(i<=(num1*num2)){
        if((num*i)%num1 ==0 && (num*i)%num2 ==0)
             return (num*i) +'\n'
        i++
    }
    return '0\n'
}

