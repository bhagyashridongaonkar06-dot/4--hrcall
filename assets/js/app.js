const cl = console.log;

const spinner = document.getElementById('spinner')


function hrCall(){
   spinner.classList.remove('d-none')
   return new Promise((resolve, reject)=>{
      setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
            let res = "Profile is shortlisted"
            resolve(res)
         }else{
            let err = "profile is not shortlisted"
            reject(err)
         }
         
      }, 700);
   })
}

function firstRound(){
   spinner.classList.remove('d-none')
   return new Promise((resolve, reject)=>{
      setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
            let res = "candidate selected for first round"
            resolve(res)
         }else{
            let err = "candidate not selected for first round"
            reject(err)
         }
         
      }, 700);
   })
}

function secondRound(){
   spinner.classList.remove('d-none')
   return new Promise((resolve, reject)=>{
      setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
            let res = "candidate selected for second round"
            resolve(res)
         }else{
            let err = "candidate not selected for second round"
            reject(err)
         }
         
      }, 700);
   })
}

function thirdRound(){
   spinner.classList.remove('d-none')
   return new Promise((resolve, reject)=>{
      setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
            let res = "candidate selected for third round"
            resolve(res)
         }else{
            let err = "candidate not selected for third round"
            reject(err)
         }
         
      }, 700);
   })
}

function finalRound(){
   spinner.classList.remove('d-none')
   return new Promise((resolve, reject)=>{
      setTimeout(() => {
         let success = Math.random() > .5;
         if(success){
            let res = "candidate selected for final round"
            resolve(res)
         }else{
            let err = "candidate not selected for final round"
            reject(err)
         }
         
      }, 700);
   })
}

hrCall()
.then((res)=>{
   cl(res);
   return firstRound()
})
.then((res)=>{
   cl(res);
   return secondRound()
})
.then((res)=>{
   cl(res);
   return thirdRound()
})
.then((res)=>{
   cl(res);
   return finalRound()
})
.then((res)=>{
   cl(res);
   swal.fire({
      title : res,
      icon : "success",
      timer : 3000
   })
})
.catch((err)=>{
   cl(err);
   swal.fire({
      title :err,
      icon : 'error',
      timer : 3000
   })
})
.finally(()=>{
   cl("process done")
   spinner.classList.add('d-none')
})