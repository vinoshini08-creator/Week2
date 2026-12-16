//callbacks to handle asynchronous tasks in JavaScript

const browser="chrome";//global variable

 function checkBrowserVersion(callback)//given parameter to get the argument while calling the function
 {
setTimeout(callback,3000)// calling callback function with 3 sec delay
 }

function declareBrowserVersion(){//call back function
    console.log(browser)
}

checkBrowserVersion(declareBrowserVersion);//calling main function and argument as call back function