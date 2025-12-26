const input=document.getElementById("textvlaue");
const text=document.getElementById(".text");
function Add(){

    if(input.value===""){

        alert("please enter the text")
    }else{

        const new1=document.getElementById("ui");
        new1.innerText=input.value
        text.appendChild(new1);
        input.value="";
        const editbtn=new1.querySelector(".edit-btn");
        editbtn.addEventListener("click",()=>{

            let newtext=prompt("edit your text",currenttext);
            if(newtext){


            };
        })
        const deletebtn=new1.querySelector(".delete-btn");
        deletebtn.addEventListener("click",()=>{


        });
    }
}