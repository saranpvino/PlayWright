function fibonacci(n:number){
    if(n<=0) return []
    if(n===1) return[0]
    const series=[0,1]
    for(let i=2;i<n;i++){
        let nextNum:number=series[i-1]+series[i-2]
        series.push(nextNum)
    }
    return series
}
console.log(fibonacci(8))