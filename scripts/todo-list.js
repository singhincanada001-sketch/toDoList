let inputName;
let inputDate;
const todoList=JSON.parse(localStorage.getItem('todoList')) || [];
const nameElement=document.querySelector(".js-input");
let display=document.querySelector(".js-display");
const dateElement=document.querySelector(".js-date");
function addtodo(){
    
    inputName=nameElement.value;
    inputDate=dateElement.value;
    
    if(inputName==''){
        return;
    }else{
        todoList.push({name:inputName, date:inputDate});
        storage();
        updateList();
        console.log(todoList);
        nameElement.value='';
        dateElement.value='';
         
    }   
}
    function storage(){
    localStorage.setItem('todoList',JSON.stringify(todoList));
    }

function updateList(){


    let todoHtml="";
    for(i=0;i<todoList.length;i++){
        
        let todoObject=todoList[i];
        let name=todoObject.name;
        let dueDate=todoObject.date;
        //let{name, dueDate} = todoObject;
        let html=`<div class="js-input">${name}</div>
        <div class="js-date"> ${dueDate}</div>
        <button class='js-deleteB' onclick="todoList.splice(${i},1);
        storage();
       updateList();
        ">Delete</button>`;
        todoHtml+=html;
        
    }
    display.innerHTML=`
        ${todoHtml}
        `
}
updateList();