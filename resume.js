// function addNewEField(){
//     console.log("Adding");

//     let newNode = document.createElement('textarea');
//     newNode.classList.add('form-control');
//     newNode.classList.add('weField');
//     newNode.setAttribute("rows",3);

//     let we = document.getElementById('we');
//     let weAddButton = document.getElementById('addButton');

//     we.insertBefore(newNode,weAddButton);
    
// }

// let button = document.querySelector(".button");
// button.addEventListener('click',()=>{
//     let newNode = document.createElement('textarea');
//         newNode.classList.add('form-control');
//         newNode.classList.add('eqField');
//         newNode.setAttribute("rows",3);

//         let we = document.getElementById('we');
//             let weAddButton = document.getElementById('aqAddButton');
        
//             we.insertBefore(newNode,weAddButton);

// })

// function addNewEField(){
//     // console.log(5);

//     let newNode = document.createElement('textarea');
//     newNode.classList.add('form-control');
//     newNode.classList.add('weField');
//     newNode.setAttribute('rows',3);
//     let weAddButton = document.getElementById('addButton');
//     let we = document.getElementById('we');
//     we.insertBefore(newNode,weAddButton);
    
// }
// function addNewEField(){
//     let newNode = document.createElement('textarea');
//     newNode.classList.add('form-control');
//     newNode.classList.add('weField');
//     newNode.setAttribute('rows', 3);

//     let we = document.getElementById('we');
//     we.appendChild(newNode); // This will add it as the last child of 'we'
// }

function addNewEField() {
    // Create a new container div to hold the textarea
    let newFieldContainer = document.createElement('div');
    newFieldContainer.classList.add('field-container');
    
    // Create the new textarea
    let newNode = document.createElement('textarea');
    newNode.classList.add('form-control');
    newNode.classList.add('weField');
    newNode.setAttribute('rows', 3);
    
    // Append the new textarea to the container
    newFieldContainer.appendChild(newNode);
    
    // Find the 'we' element (parent container for Work Experience)
    let we = document.getElementById('we');
    
    // Append the new field container to the 'we' container
    we.appendChild(newFieldContainer);
    
    // Show the Remove button if there is more than one field
    let removeButtonContainer = document.getElementById('removeButtonContainer');
    if (we.children.length > 2) {
        console.log(we.children.length);
        removeButtonContainer.classList.remove('hidden');
    }
}

function addNewAqField() {
    // Create a new container div to hold the textarea
    let newFieldContainer = document.createElement('div');
    newFieldContainer.classList.add('field-container');
    
    // Create the new textarea
    let newNode = document.createElement('textarea');
    newNode.classList.add('form-control');
    newNode.classList.add('aqField');
    newNode.setAttribute('rows', 3);
    
    // Append the new textarea to the container
    newFieldContainer.appendChild(newNode);
    
    // Find the 'eq' element (parent container for Academic Qualification)
    let eq = document.getElementById('eq');
    
    // Append the new field container to the 'eq' container
    eq.appendChild(newFieldContainer);
    
    // Show the Remove button if there is more than one field
    let removeButtonContainer = document.getElementById('removeButtonContainerEq');
    if (eq.children.length > 2) {
        console.log(eq.children.length);
        removeButtonContainer.classList.remove('hidden');
    }
}

function removeLastField() {
    let we = document.getElementById('we');
    let lastField = we.lastElementChild;  // Get the last added field container
    if (lastField) {
        we.removeChild(lastField);  // Remove the last added field container
    }

    // If there is only one field left, hide the Remove button
    let removeButtonContainer = document.getElementById('removeButtonContainer');
    if (we.children.length <= 2) {
        console.log(we.children.length);
        removeButtonContainer.classList.add('hidden');  // Hide Remove button
    }
}

function removeLastEqField() {
    let eq = document.getElementById('eq');
    let lastField = eq.lastElementChild;  // Get the last added field container
    if (lastField) {
        eq.removeChild(lastField);  // Remove the last added field container
    }

    // If there is only one field left, hide the Remove button
    let removeButtonContainer = document.getElementById('removeButtonContainerEq');
    if (eq.children.length <= 2) {
        console.log(eq.children.length);
        removeButtonContainer.classList.add('hidden');  // Hide Remove button
    }
}


// generating cv 

function generateCv(){
    // console.log(5);

    let n = document.getElementById("nameField").value;
    let n1 =document.getElementById("nameT1");

    nameT1.innerHTML = n;

    // direct 

    document.getElementById("nameT2").innerHTML = n;

    // contacts 

    document.getElementById("contactT").innerHTML = document.getElementById("contact").value;

    // address 

    document.getElementById("addressT").innerHTML = document.getElementById("address").value;

    // links 

    document.getElementById("fbT").innerHTML = document.getElementById("fbField").value;

    document.getElementById("instaT").innerHTML = document.getElementById("instaField").value;

    document.getElementById("emailT").innerHTML = document.getElementById("emailField").value;

    // objective 

    document.getElementById("objectiveT").innerHTML = document.getElementById("objectiveField").value;

    // wE 

    let wes = document.getElementsByClassName("weField");

    let str = "";

    for(let e of wes){
        str = str+`<li> ${e.value} </li>`;
    }
    document.getElementById("weT").innerHTML = str;

    // aq 

    let aqs = document.getElementsByClassName("aqField");

    let str2 = "";

    for(let e1 of aqs){
        str2 = str2+`<li> ${e1.value} </li>`;
    }
    document.getElementById("aqT").innerHTML = str2;

    document.getElementById("header").style.display='none';

    document.getElementById("cv-form").style.display='none';

    document.getElementById("footer").style.display='none';

    document.getElementById("cv-template").style.display='block';


}

// print cv 

function printCv(){
    window.print();
}

