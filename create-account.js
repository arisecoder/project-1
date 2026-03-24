let users = []
let form = document.querySelector(".form");
let name1 = document.querySelector(".name")
let email = document.querySelector(".email")
let number = document.querySelector(".submit")
form.addEventListener("submit",(e)=>{
  e.preventDefault();
  if (name1.value===""&&number.value===""&&email.value==="") {
    alert("fill the empty portion")
   return
  }
  if (!email.value.includes("@")) {
    alert("improper syntax")
    return
  }
      let username = {
        name1:name1.value,
        number:number.value,
        email:email.value
      };
      users.push(username)
      users.push(username)
      users.push(username)
      console.log(users)
  form.reset();
})