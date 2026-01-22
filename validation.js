let nameerror=document.getElementById("name-error");
let phoneerror=document.getElementById("phone-error");
let emailerror=document.getElementById("email-error");
let messageerror=document.getElementById("message-error");
let submiterror=document.getElementById("submit-error");

function validatename() {
  let name = document.getElementById("fullname").value.trim();
  const regex = /^[A-Za-z]+ [A-Za-z]+$/;

  if (name === "") {
    nameerror.textContent = "please fill this field";
    nameerror.style.color = "red";
  } 
  else if (regex.test(name)) {
    nameerror.textContent = "✔";
    nameerror.style.color = "green";
  } 
  else {
    nameerror.textContent = "Enter first and last name";
    nameerror.style.color = "red";
  }
}

function validatephonenumber(){
    let phone=document.getElementById("phonenumber").value.trim();
    const phoneRegex = /^\d{2}(?:-\d{2}){4}$/;
    if(phone===""){
        phoneerror.textContent = "please fill this field";
        phoneerror.style.color = "red";
  } 
  else if (phoneRegex.test(phone)) {
    phoneerror.textContent = "✔";
    phoneerror.style.color = "green";
  } 
  else {
    phoneerror.textContent = "Enter you phone nubmer";
    phoneerror.style.color = "red";
  }
    

}

function validateemailid(){
    let email=document.getElementById("emailid").value.trim();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if(email===""){
        emailerror.textContent = "please fill this field";
        emailerror.style.color = "red";
  } 
  else if (emailRegex.test(email)) {
    emailerror.textContent = "✔";
    emailerror.style.color = "green";
  } 
  else {
    emailerror.textContent = "Enter you phone nubmer";
    emailerror.style.color = "red";
  }
}

function validatemessage() {
    let message = document.getElementById("yourmessage").value.trim();
    if (message === "") {
        messageerror.textContent = "Please fill this field";
        messageerror.style.color = "red";
    } 
    else if (message.length < 30) {
        messageerror.textContent = "Message must be at least 30 characters";
        messageerror.style.color = "red";
    } 
    else {
        messageerror.textContent = "✔";
        messageerror.style.color = "green";
    }
}

function validatesubmit(){
    let name = document.getElementById("fullname").value.trim();
    let phone=document.getElementById("phonenumber").value.trim();
    let email=document.getElementById("emailid").value.trim();
    let message = document.getElementById("yourmessage").value.trim();

    if(name==="" || phone==="" || email===""|| message===""){
        submiterror.textContent="Please Fill The Field Properly";
        submiterror.style.color="red";
    }
    else{
        submiterror.textContent="Great";
        submiterror.style.color="green";
    }
}
