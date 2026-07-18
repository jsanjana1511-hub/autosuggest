// alert("stop!!")

var users=[
    {
        "name":"john doe",
        "gender":"male",
        "img":"john.png"
    },
  {
    "name":"jane doe",
     "gender":"female",
     "img":"jane.png"
  }
]
var id=0;
function toggleUser(){
    id=(id+1)%2
    var userImage = document.getElementById("user-image");
    userImage.src = users[id].img;

    // 2: name
    var userName = document.getElementById("user-name");
    userName.innerHTML = users[id].name;

    // 3: gender
    var userGender = document.getElementById("user-gender");
    userGender.innerHTML = users[id].gender;

}