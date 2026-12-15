const students=[
    {name:"hana",score:90, track:"frontend"},
    {name:"dawit",score:72, track:"backend"},
    {name:"sara",score:85, track:"frontend"},
    {name:"samuel",score:58, track:"backend"}, 
];
// calulate grade
const calculateGrade =(score) =>{
    if (score >= 90) {
        return "A"; 
    }
    else if(score >=80){
        return "B";
    }
     else if(score >=70){
        return "C";
    }
    else{
        return "F";
    }
    
};
//filter student
const filterStudents =(students,minscore) => {
    return students.filter((student)=>student.score >= minscore);
};

// average score
const averageScore =(students) => {
    if(students.length === 0){
        return 0;
    }
    const scores = students.map((student) => student.score);
    const total =scores.reduce((sum,score)=> sum+score,0);
    const average =total/students.length;
    return Number(average.toFixed(2));
};

//search by name 
const searchByName =(students,query) =>{
    return students.filter((student)=> student.name.toLowerCase().includes(query.toLowerCase()));
};

// get summary 
const getSummary =(students) =>{
    if(students.length === 0){
        return{
         total:0,
         average:0,
         highest:0,
         lowest:0
    };
        
    }
    const scores =students.map((student)=>student.score);
    const total =students.length;
    const average =averageScore(students);
    const highest = Math.max(...scores);
    const lowest = Math.min(...scores);
    return{total,average,highest,lowest};
};   
console.log("1,grade:", calculateGrade(85));
console.log("2,filter:",filterStudents(students,80));
console.log("3,average:",averageScore(students));
console.log("4,search:",searchByName(students,"sam")) 
console.log("5,summary:",getSummary(students));