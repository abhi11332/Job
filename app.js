let categories = Array.from(jCategory);

let a =2;
console.log(a);


function searchJob() {
    const searchTerm = document.getElementById('searchBar').value.toLowerCase();

    // Filter songs based on the search term
    const filteredData = categories.filter(item => 
        item.title.toLowerCase().includes(searchTerm) 
        
    );

    // Display the filtered songs
    displayItems(filteredData);
};
const searchInput = document.getElementById('searchBar');
searchInput.addEventListener('input', searchJob);


// let div = document.querySelector(".divss");
// div.classList.add("hidden");


let displayItems = (items)=>{
    let root = document.querySelector("#root");
    root.innerHTML = "";

    items.forEach((item)=>{
        let {index,image,title,rate,avi} = item;
        let jobs = document.createElement("div");
        jobs.classList.add("job");
        jobs.innerHTML =`
        <img src="${image}" alt="">
                <h3>${title}</h3>
                <p>${rate}</p>
                <span>${avi}</span>
        `;
        root.appendChild(jobs);

        jobs.addEventListener('click',()=>{
            window.location.href = `job-details.html?id=${index}`;
        })
       
    })
  
}
displayItems(categories); 

