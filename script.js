const sortBtns = document.querySelectorAll(".job-id > *");

const sortItems = document.querySelectorAll(".jobs-conatainer >*");

let more = document.querySelector('.more-jobs');
let show = document.querySelector('.show-btn');
let button = document.querySelector('.show');
let job = document.querySelector('.jobss');

show.addEventListener('click',()=>{
   if(button.innerHTML == "Show More"){
    button.innerHTML="Show Less";
   }
   else{
    button.innerHTML="Show More";
   }
   more.classList.toggle('hidden'); 
   job.classList.toggle('hidden');
})

sortBtns.forEach((btn) =>{
    btn.addEventListener('click',()=>{
        sortBtns.forEach((btn) => btn.classList.remove("active"));
        btn.classList.add("active");
        more.classList.remove('hidden');
        show.classList.add('hidden');

        const targetData = btn.getAttribute('data-target');
        sortItems.forEach((item) =>{
            item.classList.add("hidden");
            if(item.getAttribute('data-item')==targetData){
                item.classList.remove("hidden");
                more.classList.remove('hidden');
                
                
            }
            if(targetData==="all"){
                item.classList.remove("hidden");
                more.classList.add('hidden');
                show.classList.remove('hidden');
                button.innerHTML="Show More";
            }
        })
    })
})
