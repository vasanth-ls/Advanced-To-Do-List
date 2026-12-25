const container=document.querySelector(".container");
const maintitle=document.getElementById("maintitle");
const taskcount=document.getElementById("taskcount");
const completedcount=document.getElementById("completedcount");
const taskinput=document.getElementById("taskinput");
const addBtn=document.getElementById("addBtn");
const importantBtn=document.getElementById("importantBtn");
const themeBtn=document.getElementById("themeBtn");
const clearBtn=document.getElementById("clearbtn");
const tasklist=document.getElementById("tasklist");
maintitle.innerHTML="<i>Smart To-Do App</i>";
// eippo input la minimm ma 10 character tha add panna mudhiyum ; athu set atribute usepanni html la access panna poren 
taskinput.setAttribute("maxLength",10);
// dynamic aa vom css js la eiruthu add pannna athu tha eippo panrom 
maintitle.style.fontSize="32px";
// eappo eathuk entha function na eipo logiclly think pannuam user input kudhuthurukaru na atha oru function na vangidhu antha tasklist la push pannuam annga inside neriya value vara pothu anga na list createp anna poren okay and one more think importnat aha work importnant na true nu pannaporm so athuku oruisImportnant nu vachu atha false aa vaika poren user eapo importnatn btn clickpanraro apo mathuam than athu truek; ellana athu false
function createtask(tasktext,isImportant=false){
    const li=document.createElement("li");
    li.innerHTML=`
    <span class="task-text">${tasktext}</span>
    <div class="actions-button">
    <button class="completed-btn">Completed</button>
    <button class="edit-btn">Edit</button>
    <button class="delete-btn">Delete</button>

    
    </div>
    `;
    if(isImportant){
        li.style.borderLeft="solid red 6px";
    }
    // oru doubt vaalam because eappiyum document tha us pannuam crt enga li acces pannnuam apo li tha use pannnuam 
    const completedbtn=li.querySelector(".completed-btn");
    const editbtn=li.querySelector(".edit-btn");
    const deletebtn=li.querySelector(".delete-btn");
    const tasktexts=li.querySelector(".task-text");
    completedbtn.addEventListener("click",function(){
        tasktexts.classList.toggle("completed");
    })
    editbtn.addEventListener("click",function(){
        let pop=prompt("Enter your task",tasktexts.innerHTML);
        if(pop==null){
            return
        }
        if(pop.trim()==""){
            alert("Task has empty ");
            return
        }
        tasktexts.innerHTML=pop;
        
        
    })
    deletebtn.addEventListener("click",function(){

        let confirms=confirm("Sure you want to delete");
        if(confirms==true){
            li.remove();
        }
    })

    return li;
    

    

}
// eipo mela panna mathiri tasktext value kudhutha chu 
// eippo button tha click pannavaru user antha button click panrao enna nadakanuam nu eipo cod ellutha poren 
addBtn.addEventListener("click",function(){
    // logically think eippo antha button click panrpo inside element eirutha okay oru vella ella na atha alert message venuam 
    const tasktext=taskinput.value.trim();
    if(tasktext===""){
        alert("Plese enter the task");
        return;
    }
    // eipo oru vela input kudhuthanga na 
    const newtask=createtask(tasktext);
    // eiipo antha create task call aguam so athu nama eipo dyncmi a oru li elemetn crate panni value display browser kupanrom 
    tasklist.append(newtask);
    taskinput.value="";

})
// eippo antha value uhh arunuam crt and oru vel aantha important button press panrpo true aguam athu code iepo 
importantBtn.addEventListener("click",function(){
    const tasktext=taskinput.value.trim();
    if(tasktext==""){
        alert("Pleses enter the task!");
        return ;
         
    }
    const newtask=createtask(tasktext,true);
    tasklist.append(newtask);
    taskinput.value="";

})
clearBtn.addEventListener("click",function(){
    let confirms=confirm("Sure you want to delete");
    if(confirms==true){
       
        tasklist.textContent="";
    }

})
themeBtn.addEventListener("click",function(){
    // enga eathuku document podhu body podhurken na because body inrathu html page html page venuam nama document valiya th edhuka mudhiyum so athunala
    document.body.classList.toggle("dark-mode");
})


