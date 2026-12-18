enum environment{
    sdprocess1="Local",
    sdprocess2="Dev",
    sdprocess3="Staging",
    sdprocess4="Prod",
}
function runTests(env:string):void{
    console.log("Enum Values are "+ env)
}
runTests(environment.sdprocess1)
runTests(environment.sdprocess2)
runTests(environment.sdprocess3)
runTests(environment.sdprocess4)
