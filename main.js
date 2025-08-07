let inp = document.getElementById('inp')
let inp2 = document.getElementById('inp2')
let btn = document.getElementById('btn')
let err = document.getElementById('err')
let ul = document.getElementById('ul')
let age = document.getElementById('age')
let editForm = document.getElementById('editForm')
let editInp = document.getElementById('editInp')
let editAge = document.getElementById('editAge')

let editId

let data = JSON.parse(localStorage.getItem('list')) ? JSON.parse(localStorage.getItem('list')) : []

showUser()

btn.addEventListener('click', ()=>{
let val = inp.value.trim()
let val2 = inp2.value.trim()

if(val.length == 0){
err.textContent = 'Error...'
    
setTimeout(()=>{
err.textContent =''
}, 1000)
    
}else{
data.push({ism: val, age: val2})
localStorage.setItem('list', JSON.stringify(data))
showUser()
}
})

function editItem(i){
editForm.classList.remove('hidden')

editId = i

}

editForm.addEventListener('submit', (e)=>{
e.preventDefault()

let valEdit = editInp.value.trim()
let valEdit2 = editAge.value.trim()
data.splice(editId, 1, {ism: valEdit, age: valEdit2})
localStorage.setItem('list', JSON.stringify(data))
showUser()
})

function deletItem(i){
let filterItem = data.filter((item, index)=>{
return i !== index
})
data = filterItem
localStorage.setItem('list', JSON.stringify(data))
showUser( )
}


function showUser(){

ul.innerHTML = ''

data.forEach((item, index)=>{
ul.innerHTML += `<li>
<span>${item.ism}</span>
<span>${item.age}</span>
<span>${index}</span>
<div>
<span>15:16:20</span>
<span><i class="fa-solid fa-pen" onclick=(editItem(${index}))></i></span>
<span><i class="fa-solid fa-trash" onclick=(deletItem(${index}))></i></span>
</div>
</li>`
})
}

let users = ['Abror', 'Diana', 'Surayyo']
users.splice(1, 2, 'Burxon')
console.log(users);


// let users = [25, 30, 40, 50, 60]
// users.forEach(user => {
// console.log(user);
// })
// let katttasonlar =users.filter(user => user > 40)
// console.log(katttasonlar);

