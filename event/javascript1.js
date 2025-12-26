//event in javascript=an event is an action,that happens in the browser,whitch ditected the javascript and respond it.

//addEventListener => hame konsi properti activate krwani hai


//1: event=click

// const btn=document.getElementById("btn");
// btn.addEventListener("click", ()=>{

//     alert("button is clicked");
// });
// document.getElementById("parent").addEventListener("click" ,()=>{

//     alert("parent is clicked");
// })
// document.getElementById("child").addEventListener("click" ,()=>{

//     alert("child is clicked");
// });

// let box=document.getElementById("box");
// box.addEventListener("mouseover",()=>{

//     box.style.backgroundColor="green"
// });


// let select=document.getElementById("select");
// select.addEventListener("change" ,()=>{

//     alert("selected:"+select.value);
// });

// //preventDafault=server reload pr empty

// document.getElementById("form").addEventListener("submit" ,(e)=>{

//     e.preventDefault();
//     let name=document.getElementById("name").value;
//     if(name === ""){

//         alert("name requeried");
//     }else{

//         alert("form submitted");
//     }
// });
// const ip=document.getElementById("ip");
// const output=document.getElementById("output");
// ip.addEventListener("input" ,() =>{

//     output.innerText=ip.value;
// });
// ip.addEventListener("keydown",(e)=>{


//     alert("key pressed:"+e.key);
// });
// ip.addEventListener("keyup" ,() =>{

//     output.innerText="your typed:"+ip.value
// });

const h1=document.querySelector("h1");
window.addEventListener("keydown",function(dets){
//     console.log(dets);
// });

    if(dets.key =""){

         h1.textContent="SPC";
    }else{

      h1.textContent=dets.key;
    }
});
 const btn1=document.getElementById("btn1");
 const file=document.getElementById("file");

 btn1.addEventListener("click",()=>{

  file.click();
 });

 file.addEventListener("change",function(det){
//  console.log(det.target.files[0].name);



    btn1.textContent=det.target.files[0].name;
});