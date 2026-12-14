 let quate =document.getElemntById('quate');
 let author=document.getElemntById('author');

console.log(quate);
console.log(author);

async function getDataApi() {
    try {
        let result = await fetch("https://dummyjson.com/quotes/random");

        let data = await result.json();

        console.log(data);
        console.log(data.quote);
        console.log(data.author);

        document.getElementById("quote").innerHTML = data.quote;
        document.getElementById("author").innerHTML = data.author;

    } catch (error) {
        console.log("Error nya " + error);
    }
}

getDataApi();