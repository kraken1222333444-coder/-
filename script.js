const students={
  "80":{school:"بابا الشعرية",nationalId:"5",name:"إياد علي محيّن",stage:"الصف الثالث الثانوي",total:"92%",grades:{"اللغة العربية":95,"اللغة الإنجليزية":90,"الرياضيات":93,"الفيزياء":91,"الكيمياء":92,"الأحياء":89}},
  "45":{school:"النصر",nationalId:"10",name:"أحمد محمد حسن",stage:"الصف الثاني الإعدادي",total:"85%",grades:{"اللغة العربية":80,"اللغة الإنجليزية":88,"الرياضيات":84,"العلوم":86,"الدراسات":87,"الكمبيوتر":90}},
  "90":{school:"النصر",nationalId:"6",name:"أحمد سعد حسن",stage:"الصف الأول الإعدادي",total:"90%",grades:{"اللغة العربية":90,"اللغة الإنجليزية":88,"الرياضيات":84,"العلوم":86,"الدراسات":87,"الكمبيوتر":95}},
  "701":{school:"خطاب السبكي",nationalId:"90",name:"اياد ايمن عبدالتواب",stage:"الصف الخامس الابتدائي",total:"100%",grades:{"اللغة العربية":100,"اللغة الإنجليزية":100,"الرياضيات":100,"العلوم":100,"الدراسات":100,"الكمبيوتر":100}},
};

let currentGrades=null;

function goToPage2(){
  if(seatNumber.value===""){alert("من فضلك أدخل رقم الجلوس");return;}
  page1.classList.add("hidden"); page2.classList.remove("hidden");
}

function goBackPage2(){page2.classList.add("hidden"); page1.classList.remove("hidden");}

function goToPage3(){
  let seat=seatNumber.value,nid=nationalId.value,sch=school.value.trim();
  if(stage.value===""||sch===""||nid===""){alert("من فضلك أكمل جميع البيانات");return;}
  if(!students[seat]){alert("رقم الجلوس غير موجود");return;}
  let student=students[seat];
  if(student.nationalId!==nid||student.school!==sch){alert("البيانات غير متطابقة");return;}
  currentGrades=student.grades;
  page2.classList.add("hidden"); page4.classList.remove("hidden");
  studentName.innerText=student.name; studentNID.innerText=nid; finalTotal.innerText=student.total;
}

function goBackPage4(){page4.classList.add("hidden"); page2.classList.remove("hidden");}

function showGrades(){
  grades.innerHTML="<div class='loader'></div>";
  setTimeout(()=>{
    grades.innerHTML="";
    let delay=0;
    for(let subject in currentGrades){
      const p=document.createElement('p');
      p.classList.add('grade-item');
      p.style.animationDelay=`${delay}s`;
      p.textContent=`${subject}: ${currentGrades[subject]}`;
      grades.appendChild(p);
      delay+=0.25;
    }
  },1200);
}
