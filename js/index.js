let body = document.getElementById("body")
console.log(body);

let avocado = document.getElementById('avocado')
console.log(avocado);

let pineapple = document.getElementById('pineapple')
console.log(pineapple);

let grape = document.getElementById('grape')
console.log(grape);

let span = document.getElementById('span')
console.log(span);

let fruit = document.getElementById('fruit')
console.log(fruit);





body.style.display = 'flex'
body.style.marginTop = '100px'
body.style.justifyContent = 'center'
body.style.width = '100%'
body.style.gap = '20px'
body.style.display = 'flex'
body.style.flexDirection = 'column'
body.style.alignItems = 'center'

//


//

avocado.style.padding = '10px 10px'
avocado.style.fontSize = '70px'
avocado.style.backgroundColor = 'lightgreen'
avocado.style.border  = 'none'
avocado.style.borderRadius = '20px'
//

pineapple.style.padding = '10px 10px'
pineapple.style.fontSize = '70px'
pineapple.style.backgroundColor = 'rgb(237, 178, 151)'
pineapple.style.border = 'none'
pineapple.style.borderRadius = '20px'
//

grape.style.padding = '10px 10px'
grape.style.fontSize = '70px'
grape.style.backgroundColor = 'rgb(215, 59, 215)'
grape.style.border = 'none'
grape.style.borderRadius = '20px'
//

span.style.backgroundColor = 'lightblue'
span.style.width = '1000px'
span.style.height = '250px'
span.style.borderRadius = '20px'
span.style.marginTop = '150px'

let count = 0

function addCount (){
  pineapple.textContent = (count)
}

function addFruit() {
  span.appendChild(avocado)
    
    }

avocado.addEventListener('click', () => {
addFruit()

})

pineapple.addEventListener('click', () => {
  count++
  addCount()
})


grape.addEventListener('click', () => {
  addFruit()
})
