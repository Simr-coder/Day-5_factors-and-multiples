process.stdin.on('data',(chunk)=>{
   const value= main(chunk.toString())
    process.stdout.write(value)
})

// 1.Count the Total Number of Factors of a Number
function main(input){
    let num=parseInt(input)
    let arr=[1]
    for(let i=2;i<=(input/2);i++){
        if((num%i) == 0)
            arr.push(i)
    } arr.push(num)
return arr.length+' Factors\n'
}


//2.Sum of All Factors of a Number
function main(input){
    let num=parseInt(input)
    let arr=[1]
    for(let i=2;i<=(input/2);i++){
        if((num%i) == 0)
            arr.push(i)
    } arr.push(num)
return 'Sum = '+arr.reduce((acc,curr)=>acc+curr,0)+' \n'
}


// 3.Find the Greatest Factor of a Number (Other Than Itself)
function main(input){
    let num=parseInt(input)
    let gcdExceptItself=1
    //s1
    // for(let i=2;i<=(input/2);i++){
    //     if((num%i) == 0)
    //         gcdExceptItself=i   //pura loop chlega, aur greatest factor s last m replace ho jayega(taking lot of time for large number)
    // }

    //s2
    for(let i=(input/2).toFixed();i>=1;i--){
        if((num%i)==0)
          return i+'\n'   //jese hi greatest factor milega ye eturn ho jayega (time saving comparatively-[until input large prime number n h])
    }
return gcdExceptItself+' \n'
}

// 4.Check if a Number is a Perfect Number
function main(input){
    let num=parseInt(input)
    let sum=1
   
    for(let i=2;i<=(input/2);i++){
        if((num%i) == 0)
           sum+=i
    }

return (sum==num?'Perfect Number':'Not Perfect number')+' \n'
}


// 5.Find the HCF and LCM of Three Numbers
function main(input){ 
    let inputArr=input.split(' ')
    inputArr=inputArr.map(e=>parseInt(e)) // for 'n' numbers
    const length=inputArr.length
    //HCF
    let minDigit=Math.min(...inputArr)
    let HCFandLCM={}
    if( (inputArr.filter(e=>(e%minDigit)==0)).length === length)
        HCFandLCM['hcf']=minDigit
    else{
        let i=Number((minDigit/2).toFixed())
        while(i>=1){
        if(( inputArr.filter(e=>(e%i)==0)).length === length){
             HCFandLCM['hcf']=i
             break
        }
        i--
        }
    }
    //LCM
    let maxDigit=Math.max(...inputArr)
    let p=1
    inputArr.forEach(e=>p*=e)
    for(let j=1;j<=(p/maxDigit);j++){
        if(inputArr.filter(e=>((j*maxDigit)%e)==0).length == length){
            HCFandLCM['lcm']=j*maxDigit
            break
        }
           
    }
    console.log(HCFandLCM);

return `\n`
}