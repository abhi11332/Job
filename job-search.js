let categories = Array.from(jCategory);
let a = 5;
console.log(a);

let body = document.querySelector("body");
body.classList.add("hidden");


let displayItems = (items)=>{
    let root = document.getElementById("root");
    root.innerHTML = "";

    items.forEach((item)=>{
        let {index,image,title,rate,avi} = item;
        let jobs = document.createElement("div");
        job.classList.add("job");
        jobs.innerHTML =`
        <h1>Hello</h1>
        `;
        root.appendChild(job);
    })
}
displayItems(categories);