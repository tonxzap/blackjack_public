
let player ={
    name: "Anthony",
    chips: "$200"
}


let cards = []
let sum = 0
let isAlive = false
let hasBlackjack = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")

let playerName = "Anthony"
let playerChips = 145

let playerEl = document.getElementById("player-el")

playerEl.textContent = player.name + ": " + player.chips

console.log(cards)

function getRandomCard(){
    
    let diceResult = Math.floor(Math.random()*13)+1
    if (diceResult === 1){
        return 11
    }
    else if (diceResult > 10){
        return 10
    }
    else {
        return diceResult
    }
}


function startGame(){
    isAlive = true
    let firstCard = getRandomCard()
    console.log(firstCard)
    let secondCard = getRandomCard()
    console.log(secondCard)
    sum = firstCard + secondCard
    console.log(sum)

    cards = [firstCard,secondCard]

    sumEl.textContent = "Sum: " + sum
    renderGame()
}

function renderGame (){

    sumEl.textContent = "Sum: " + sum

   cardsEl.textContent = "Cards: "
    for (let i=0; i < cards.length; i=i+1){
        cardsEl.textContent = cardsEl.textContent + cards[i] + " "
      
    }

    if (sum <= 20){
        messageEl.textContent = "Do you want to draw a new card?"
    }
    else if (sum === 21){
        messageEl.textContent = "Woohoo!! You've got a blackjack!!"
        hasBlackjack = true
     
    }
    else {
        messageEl.textContent = "You're out of the game!!" 
        isAlive = false


    }


    }

function newCard (){
        if (isAlive === true && hasBlackjack === false){

        let card = getRandomCard()
        sum += card

        cards.push(card)
        renderGame()    
    }   
}

/*let airbnb = {
    isBooked: false,
    city: "Paris",
    rooms: 2,
    functionalties: ["pool","garden"]

}

console.log(airbnb.isBooked)
console.log(airbnb.functionalties)
console.log(airbnb.city)*/

/*let object = {
    name: "Anthony",
    age: 41,
    country: "France"

}

function logdata(){
    let sentence = object.name +" is " + object.age + " years old and lives in " + object.country
    console.log (sentence)  
}


logdata()*/


/*let age = 104

if (age < 6) {
    console.log("free")}
else if (age >= 6 && age <= 17){
    console.log("child discount")}
else if (age >=18 && age <=26){
    console.log("student discount")}
else if (age >=27 && age <=66){
        console.log("full price")}
else{
    console.log("senior citizen discount")}
*/

/*let largeCountries = ["China","India","USA","Indonesia","Pakistan"]

console.log("The largest countries in the world are: ")
for (let i = 0; i < largeCountries.length; i++){   
    console.log ("- " + largeCountries[i])
}

*/

/*let largeCountries = ["Tuvalu","India","USA","Indonesia","Monaco"]

largeCountries.shift()
largeCountries.unshift("China")

largeCountries.pop()
largeCountries.push("Pakistan")

console.log(largeCountries)*/

/*let dayOftheMonth = 13
let weekDay = "Friday"

if (dayOftheMonth === 13 && weekDay === "Friday"){
    console.log("Its friday the 13th!!")
}*/


let hands = ["rock","paper","scissor"]

function rpshands (){
    let i = Math.floor(Math.random()*3)
    console.log(hands[i])

}

rpshands()