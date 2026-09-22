const students = [];
students.push({
name : "sara" ,
score :80
},
{
name:"ahmad",
score:90
});
const nameInput = document.getElementById("nameInput");
const scoreInput = document.getElementById("scoreInput");
const addBtn = document.getElementById("addBtn");

const tbody= document.getElementById("tbody");function getGrade(score)
{
if(score>=90)
return "Excellent";
else if (score >= 75)
return "Good";
else
return "Needs Imporovement";
}

addBtn.addEventListener("click" , function(){
const name = nameInput.value.toLowerCase().trim();
const score =  scoreInput.value;
if(!(name=="")&&(!score==""))
    {
students.push({
name : name,
score: score})}
else
    alert("Please Fill The Inputs Firstly")

render();
});

function render(arr = students){
tbody.innerHTML="";
for(let i=0 ; i<arr.length ; i++){

    const std= arr[i]; 
    const tr = document.createElement("tr");
    const tdName= document.createElement("td"); 
    tdName.textContent = std.name; 

    const tdScore= document.createElement("td"); 
    tdScore.textContent = std.score; 
    
    const tdGrade= document.createElement("td"); 
    tdGrade.textContent =getGrade(std.score) ;

    tr.appendChild(tdName); 
    tr.appendChild(tdScore); 
    tr.appendChild(tdGrade); 

    tbody.appendChild(tr);
    ////////////

    const tdAction = document.createElement("td");
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      deleteStudent(std);
      });

    tdAction.appendChild(deleteBtn);
    tr.appendChild(tdAction);

}
}
render();

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click" , function(){
const search = searchInput.value.toLowerCase().trim();
const searchStudent =students.filter(function (students) {
    return students.name.includes(search);
})
if (searchStudent.length == 0) {
    alert("No student found!");
  } else {
    render(searchStudent);}
})

/*
Honestly, I didn't know the required display method. 
But when I saw the other trainees' solutions showing the results in the table itself rather than in an alert, 
it occurred to me: why not use the existing render function?

I need to modify the render function.
However, an error occurred when deleting a row because after searching and then deleting, the index of the filtered row changes and no longer matches the original index in the main array

  First Try:
searchBtn.addEventListener("click" , function(){
const search = searchInput.value.toLowerCase() ;
let restultStr="";
for(let i=0; i<students.length;i++)
    if(students[i].name.startsWith(search) || students[i].name.includes(search))
        restultStr+=students[i].name+"\n";
if(restultStr==""){
    restultStr="Not found";
}
    alert(restultStr)
*/


function deleteStudent(std) {
const index = students.indexOf(std);
  if (index !== -1) {
    students.splice(index, 1);
    render();

}}

const clearAllBtn = document.getElementById("clearAllBtn");
clearAllBtn.addEventListener("click", function () {
  if (students.length == 0) {
    alert("There are no students already");
  } 
  else {
    students.length = 0; 
    render();
  }})
//students = []; That's wrong: because it is constant array
/*
Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')at script.js:93:13
 That's Happenning because there is no matching between id in html and js. Pleace FOCUSE! 
*/
