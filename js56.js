//lexical scope

const myVar = "value1"

function app()
{

    function myFunc1()
    {
        const myFunc2 = () =>
        {
            // const myVar = "value23"
        console.log("inside myFunc",myVar)
        }
        myFunc2()
    }

    console.log(myVar)
    myFunc1()

}
app()