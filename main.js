let btn = document.querySelector("button");
let btn2 = document.querySelector(".btn2");
let link = document.getElementById("light");


btn.addEventListener("click", function () {
   let result = link.getAttribute("href")
   console.log(link)
   if (result == "./style.css") {
      link.setAttribute("href", "./dark.css");
     

   } else {
      link.setAttribute("href",".style.css")
   } 
});
// console.log(link.getAttribute("href"))