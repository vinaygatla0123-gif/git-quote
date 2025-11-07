const btE1= document.getElementById("btn");
const quote1=document.getElementById("quote");
const author1=document.getElementById("author");
AudioParam.quote

async function getQuote(){
try {
    btE1.innerText="Loading...";
    btE1.disabled=true;
    const Responce= await fetch("http://api.quotable.io/random");
    const data= await Responce.json();
    quote1.innerText=`"${data.content}"`;
    author1.innerText=`- ${data.author}`;
    console.log(data);
    
} catch (error) {
    console.log("error);
        quote1.innerText="An error occurred while fetching the quote.";
        author1.innerText="pls trt again later";

    }
   
}

btE1.addEventListener("click",getQuote)