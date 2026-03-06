const students = [
  {id:1, name:"An", score:8},
  {id:2, name:"Binh", score:6},
  {id:3, name:"Chi", score:9},
  {id:4, name:"Dung", score:5}
 ];
 
 function getExcellentStudents(students) {
 
   return students
     .filter(student => student.score >= 8)
     .sort((a,b) => b.score - a.score)
     .map(student => {
       return {
         name: student.name,
         score: student.score
       };
     });
 
 }
 
 function showExcellentStudents(){
 
   const result = getExcellentStudents(students);
 
   const list = document.getElementById("result");
 
   list.innerHTML = "";
 
   result.forEach(student => {
 
     const li = document.createElement("li");
 
     li.innerHTML = `${student.name} - Score: ${student.score}`;
 
     list.appendChild(li);
 
   });
 
 }