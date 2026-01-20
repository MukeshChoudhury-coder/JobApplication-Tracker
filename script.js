let companyInpt=document.querySelector("#company")
let joberoleInpt=document.querySelector("#joberole")
let appenddateInpt=document.querySelector("#appenddate")
let statusInpt=document.querySelector("#status")
let userInpts=document.querySelector(".userInpts")
const userApplicationDiv=document.querySelector(".user-application-container")
const countOffer=document.querySelector(".offer-count")
const countReject=document.querySelector(".reject-count")
const countPending=document.querySelector(".pending-count")
const countInterview=document.querySelector(".interview-count")
const editBtn=document.querySelector(".edit-btn")
const searchInpt=document.querySelector(".searchInpt")
const formSearch=document.querySelector(".searchForm")
const undo=document.querySelector(".btn-undo")
const redo=document.querySelector(".btn-redo")
const allBtn=document.querySelector(".alls")
const paraApplication=document.querySelector(".undo-para")

// get userApplication data on localStorage//
 let userApplication=JSON.parse(localStorage.getItem("applications"))||[]

function renderUserApplications(data=userApplication){
  userApplicationDiv.innerHTML=""
  paraApplication.innerText=" Your Application "
  
  data.forEach((user)=>{
   
     const div=document.createElement("div")
    div.classList.add("users-card")
    
    div.innerHTML=`
    <div class="card-data">

        <p class="companyPara">${user.company}</p>
        <p class="role-para">${user.role}</p>
        <p class="append-dates">Applied on <small>${user.date}</small>
    </div>
    
    <div class="card-btn">
    <p class="status-p">${user.status}</p>
    
    <div>
    <button onClick="edit(${user.id})" id="edits" > Edit</button>
     <button onClick="deleted(${user.id })" id="deletes" >DELETE</button>
      <button class="historyBtn" onClick="historyy(${user.id})">View history</button>
    </div>
    </div>
    `
    
    userApplicationDiv.appendChild(div)

// adding Styling and count //
let userStatus=div.querySelector(".status-p")

if(userStatus.innerText.toLowerCase().trim()==="interview"){
  userStatus.style.backgroundColor="#dbeafe"
  userStatus.style.color="#1e40af"
  
  
}else if(userStatus.innerText.toLowerCase().trim()==="pending"){
  userStatus.style.backgroundColor="#fef3c7"
  userStatus.style.color="#92400e"
  
  
}else if(userStatus.innerText.toLowerCase().trim()==="rejected"){
  userStatus.style.backgroundColor="#ef4444"
  userStatus.style.color="#991b1b"
  
}else if(userStatus.innerText.toLowerCase().trim()==="offer"){
  userStatus.style.backgroundColor="#d1fae5"
  userStatus.style.color="#065f46"
}
   
  })


}


// adding  edit feature //

renderUserApplications()


let newData=[]
let currentId
let oldNewData=[]


function edit(id){
editeApplication=userApplication.find((e)=>{
  return e.id===id
})

currentId=editeApplication.id,
companyInpt.value=editeApplication.company,
joberoleInpt.value=editeApplication.role,
appenddateInpt.value=editeApplication.date,
statusInpt.value=editeApplication.status;

}


userInpts.addEventListener("submit",(e)=>{
  e.preventDefault()
  
  if(currentId){
    const index=userApplication.findIndex((app)=>{
    return app.id===currentId
  })
  
  
  userApplication[index]={
    id:currentId,
    company: companyInpt.value,
    role: joberoleInpt.value,
    date:appenddateInpt.value,
    status:statusInpt.value
  }
  //stored to history variable//
  oldNewData=JSON.parse(localStorage.getItem("oldNew"))||[]
oldNewData.push({
   id:currentId,
   oldData:{
    company: editsApplication.company,
    role:editsApplication.role,
    date:editsApplication.date,
    status:editsApplication.status
  },
  
  newData:{
    company:companyInpt.value,
    role:joberoleInpt.value,
    date: appenddateInpt.value,
    status:statusInpt.value
  }
 })

 localStorage.setItem("oldNew", JSON.stringify(oldNewData))
 currentId=null
  }else{
let ids=Date.now()

userApplication.push({
  id:ids,
  company:companyInpt.value,
  role:joberoleInpt.value,
  date:appenddateInpt.value,
  status: statusInpt.value,
})
  }
  localStorage.setItem("applications", JSON.stringify(userApplication))
 userInpts.reset()
 renderUserApplications()
 
})


// Delete feature//
let storedLastDelete=[]
let reUndoStack=[]
function deleted(id){

  let index=userApplication.findIndex((i)=>{
    return i.id===id
  })
  let removeUser=userApplication.find((f)=>{
    return f.id===id
  })

  // create a stock to store data before removing//
  storedLastDelete.push({
    type:"delete",
    index,
    undoData:{
      id:removeUser.id,
      company:removeUser.company,
      role:removeUser.role,
      date:removeUser.date,
      status:removeUser.status
    }
  })

  userApplication=userApplication.filter((r)=>{
    return r.id!==id
  })
localStorage.setItem("applications", JSON.stringify(userApplication))
renderUserApplications()
}
//Undo feature//
undo.addEventListener("click",()=>{
  if(storedLastDelete.length===0){
    return;
  }

  let lastDelete=storedLastDelete.pop()
 console.log(lastDelete.type)
  if(lastDelete.type==="delete"){
    userApplication.splice(lastDelete.index,0, lastDelete.undoData)

    // updating localStorage data//
    localStorage.setItem("applications", JSON.stringify(userApplication))
    reUndoStack.push(lastDelete)
    renderUserApplications()
  }
})

// redo//

redo.addEventListener("click",()=>{
  if(reUndoStack.length===0){
    return
  }

  let lastAction=reUndoStack.pop()

  if(lastAction.type=="delete"){
    userApplication.splice(lastAction.index,1)
     // updating localStorage data//
    localStorage.setItem("applications", JSON.stringify(userApplication))
    renderUserApplications()
  }
})
// filter feature//
const offerBtn=document.querySelector(".offers")
const rejectBtn=document.querySelector(".rejects")
const pendingBtn=document.querySelector(".pendings")
const interviewBtn=document.querySelector(".interviews")

function interviewUi(){
  const userInterview = userApplication.filter((f)=>{
    return f.status.toLowerCase().trim()==="interview"
  })
  
  if(userInterview.
    length===0
  ){
    userApplicationDiv.innerHTML=`
    <h1 class="not-found-msg"> Please Add Application </h1>
    `
  }else{
    renderUserApplications(userInterview)
  }
}

function offerUi(){
let userOffer = userApplication.filter((f)=>{
    return f.status.toLowerCase().trim()==="offer"
  })
  
if(userOffer.length===0){
  userApplicationDiv.innerHTML=`
  <h1 class="not-found-msg" > Please Add Application</h1>
  `
}else{
  renderUserApplications(userOffer)
}
  
}
function rejectUi(){
  const userReject = userApplication.filter((f)=>{
    return f.status.toLowerCase().trim()==="rejected"
  })
if(userReject.length===0){
  userApplicationDiv.innerHTML=`
  <h1 class="not-found-msg"> Please Add Application</h1>
  `
}else{
  renderUserApplications(userReject)
}
  
}
function pendingUi(){
  const userPending = userApplication.filter((f)=>{
    return f.status.toLowerCase().trim()==="pending"
  })
  
  if(userPending.length===0){
  userApplicationDiv.innerHTML=`
  <h1 class="not-found-msg"> Please Add Application</h1>
  `
}else{
  renderUserApplications(userPending)
}
}


interviewBtn.addEventListener("click",()=>{
  interviewUi()
})
pendingBtn.addEventListener("click",()=>{
  pendingUi()
})
rejectBtn.addEventListener("click",()=>{
  rejectUi()
})
offerBtn.addEventListener("click",()=>{
  offerUi()
})

allBtn.addEventListener("click",()=>{
  renderUserApplications()
})
//searching feature//
function searchingFeature(){
  let keyword=searchInpt.value.toLowerCase().trim()
let userSearch=userApplication.filter((item)=>{
 return (
      item.company.toLowerCase().includes(keyword) ||
      item.role.toLowerCase().includes(keyword) ||
      item.status.toLowerCase().includes(keyword)
    )
  
  
})
if(userSearch.length === 0){
    userApplicationDiv.innerHTML = `<h1 class="not-found-msg" >Result not found</h1>`
    return
  }
renderUserApplications(userSearch)
}
formSearch.addEventListener("submit", (e)=>{
  e.preventDefault()
  searchingFeature()
})


//view history feature//
function historyy(id){
  

  const oldNewData = JSON.parse(localStorage.getItem("oldNew")) || []

  const historyList = oldNewData.filter(h => h.id === id)

  if (historyList.length === 0) {
    userApplicationDiv.innerHTML = `<h1 class="not-found-msg">History not found yet!</h1>
    `
    return
  }

  userApplicationDiv.innerHTML = ""
paraApplication.innerText="Application History"
  historyList.forEach(his => {
    const div = document.createElement("div")
    div.classList.add("history-div")

    div.innerHTML = `
    <div class="history-container">
      <div class="history-company">
        <h3>Company</h3>
        <p>${his.oldData.company} ➜ ${his.newData.company}</p>
      </div>

      <div class="history-role">
        <h3>Role</h3>
        <p>${his.oldData.role} ➜ ${his.newData.role}</p>
      </div>

      <div class="history-date">
        <h3>Date</h3>
        <p>${his.oldData.date} ➜ ${his.newData.date}</p>
      </div>

      <div class="history-status">
        <h3>Status</h3>
        <p>${his.oldData.status} ➜ ${his.newData.status}</p>
      </div>
      <hr/>
     </div>
    `

    userApplicationDiv.appendChild(div)
  })
}


// store status value to the array for counting//
let arrStatus=[]

function statusCount(){
  userApplication.forEach((s)=>{
  arrStatus.push(s.status)
})

////
let counts={}
for(let i=0; i<arrStatus.length; i++){
  if(counts[arrStatus[i]]===undefined){
    counts[arrStatus[i]]=1
  }else{
    counts[arrStatus[i]]++
  }
}
//console.log(counts)//

let keyValueCount=Object.entries(counts).map(([stattus, counts])=>{
  return {stattus, counts}
})

keyValueCount.forEach((e)=>{
if(e.stattus==="Pending"){
  countPending.innerText=parseInt(e.counts)
}else if(e.stattus==="Interview"){
  countInterview.innerText=parseInt(e.counts)
}else if(e.stattus==="Offer"){
countOffer.innerText=parseInt(e.counts)
}else if(e.stattus==="Rejected"){
countReject.innerText=parseInt(e.counts)
}
})

}
statusCount()
/**---------**/
