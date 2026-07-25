// ===============================
// الصفحات
// ===============================

const welcomeScreen = document.getElementById("welcomeScreen");
const appScreen = document.getElementById("appScreen");

const startBtn = document.getElementById("startBtn");

startBtn.onclick = () => {

welcomeScreen.classList.remove("active");

appScreen.classList.add("active");

};

// ===============================
// العناصر
// ===============================

const input=document.getElementById("taskInput");
const addTask=document.getElementById("addTask");
const taskList=document.getElementById("taskList");
const search=document.getElementById("searchInput");
const clearTasks=document.getElementById("clearTasks");

const counter=document.getElementById("counter");
const completedCounter=document.getElementById("completedCounter");
const progress=document.getElementById("progress");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];

// ===============================
// حفظ
// ===============================

function save(){

localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ===============================
// تحديث الإحصائيات
// ===============================

function updateStats(){

counter.textContent=tasks.length;

let done=tasks.filter(t=>t.completed).length;

completedCounter.textContent=done;

let percent=0;

if(tasks.length>0){

percent=Math.round(done/tasks.length*100);

}

progress.textContent=percent+"%";

}

// ===============================
// رسم المهام
// ===============================

function render(){

taskList.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

if(task.completed){

li.classList.add("completed");

}

const text=document.createElement("span");

text.innerText=task.text;

const buttons=document.createElement("div");

buttons.className="task-buttons";

const done=document.createElement("button");

done.className="doneBtn";

done.innerHTML="✔";

const del=document.createElement("button");

del.className="deleteBtn";

del.innerHTML="🗑";

buttons.append(done);

buttons.append(del);

li.append(text);

li.append(buttons);

taskList.append(li);

done.onclick=()=>{

tasks[index].completed=!tasks[index].completed;

save();

render();

};

del.onclick=()=>{

tasks.splice(index,1);

save();

render();

};

});

updateStats();

}

render();

// ===============================
// إضافة مهمة
// ===============================

addTask.onclick=()=>{

let value=input.value.trim();

if(value==="") return;

tasks.push({

text:value,

completed:false

});

input.value="";

save();

render();

};// ===============================
// البحث
// ===============================

search.oninput=()=>{

let value=search.value.toLowerCase();

document.querySelectorAll("#taskList li").forEach(li=>{

li.style.display=

li.innerText.toLowerCase().includes(value)

? "flex"

: "none";

});

};

// ===============================
// حذف الكل
// ===============================

clearTasks.onclick=()=>{

if(confirm("حذف جميع المهام؟")){

tasks=[];

save();

render();

}

};

// ===============================
// تغيير اللغة
// ===============================

const langButtons=document.querySelectorAll(".lang");

const title=document.getElementById("title");
const langTitle=document.getElementById("langTitle");
const message=document.getElementById("message");

langButtons.forEach(btn=>{

btn.onclick=()=>{

langButtons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

if(btn.dataset.lang==="en"){

document.documentElement.lang="en";
document.documentElement.dir="ltr";

title.innerHTML="💜 TaskFlow";

langTitle.innerHTML="🌍 Choose Language";

input.placeholder="Write a task";

search.placeholder="🔍 Search";

addTask.innerHTML="➕ Add";

clearTasks.innerHTML="🗑 Clear";

message.innerHTML="💜 Welcome to TaskFlow";

}else{

document.documentElement.lang="ar";
document.documentElement.dir="rtl";

title.innerHTML="💜 TaskFlow";

langTitle.innerHTML="🌍 اختر اللغة";

input.placeholder="اكتب مهمة جديدة";

search.placeholder="🔍 البحث";

addTask.innerHTML="➕ إضافة";

clearTasks.innerHTML="🗑 حذف الكل";

message.innerHTML="💜 مرحبًا بك في TaskFlow";

}

};

});

// ===============================
// اختيار الجنس
// ===============================

const genderButtons=document.querySelectorAll(".gender");

genderButtons.forEach(btn=>{

btn.onclick=()=>{

genderButtons.forEach(b=>b.classList.remove("active"));

btn.classList.add("active");

if(document.documentElement.lang==="ar"){

if(btn.innerText.includes("رجل")){

message.innerHTML="💪 أنت تستطيع يا بطل!";

}else if(btn.innerText.includes("امرأة")){

message.innerHTML="👑 واصلي التألق يا أميرة!";

}else{

message.innerHTML="💜 مرحبًا بك في TaskFlow";

}

}else{

if(btn.innerText.includes("👨")){

message.innerHTML="💪 You can do it!";

}else if(btn.innerText.includes("👩")){

message.innerHTML="👑 Keep shining!";

}else{

message.innerHTML="💜 Welcome to TaskFlow";

}

}

};

});

// ===============================
// الوضع الليلي
// ===============================

const themeBtn=document.getElementById("themeBtn");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀ الوضع النهاري";

}else{

themeBtn.innerHTML="🌙 الوضع الليلي";

}

};

// ===============================
// Enter لإضافة مهمة
// ===============================

input.addEventListener("keypress",e=>{

if(e.key==="Enter"){

addTask.click();

}

});