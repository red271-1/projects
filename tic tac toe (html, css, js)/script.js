// tic tac toe script

// constants and config
const combosofwin = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
]

// variables (global)
let arr = ['', '', '', '', '', '', '', '', '']
let end = false
let player
let ai
let scoreX = 0
let scoreO = 0

// dom
const cards = document.querySelectorAll(".card")
const h2 = document.querySelector("h2")
const img = document.querySelector(".image")

// buttons
const replay = document.querySelector(".replay")
const next = document.querySelector(".nextround")

// score
const scoreo = document.querySelector(".scoreo")
const scorex = document.querySelector(".scorex")

// functions
function init() {
    // our choice
    let choice
    do {
        choice = prompt("choose x or o")
    } while (choice != 'x' && choice != 'o')
    player = choice

    // the ai choice
    ai = player === 'x' ? 'o' : 'x'

    // load scores from local storage (converted to numbers)
    scoreX = Number(localStorage.getItem("scorexc")) || 0
    scoreO = Number(localStorage.getItem("scoreoc")) || 0
    scorex.textContent = scoreX
    scoreo.textContent = scoreO
}

function winnercheck(turn) {
    for (let combo of combosofwin) {
        let [a, b, c] = combo
        if (arr[a] == turn && arr[b] == turn && arr[c] == turn) {
            cards[a].style.backgroundColor = "blue"
            cards[b].style.backgroundColor = "blue"
            cards[c].style.backgroundColor = "blue"
            return true
        }
    }
    return false
}

function drawcheck() {
    let count = 0
    for (let i = 0; i < 9; i++) {
        if (arr[i] !== '') {
            count++
        }
    }
    if (count === 9) {
        // delay so the board repaints before the alert blocks the page
        setTimeout(() => alert(`its a draw`), 50)
        return true
    }
    return false
}

// handles a win for either side: UI, body color, score
function handleWin(winner) {
    end = true
    h2.style.display = "block"
    img.style.display = "block"

    // green if the human won, red if the ai won
    document.body.style.backgroundColor = winner === player ? "green" : "red"

    if (winner === 'x') {
        scoreX++
        localStorage.setItem("scorexc", scoreX)
        scorex.textContent = scoreX
    } else {
        scoreO++
        localStorage.setItem("scoreoc", scoreO)
        scoreo.textContent = scoreO
    }

    // delay so the board and colors repaint before the alert
    setTimeout(() => alert(winner === player ? `you won` : `you lost`), 50)
}

// see if ai could win: plays the winning move
function trywin() {
    for (let combo of combosofwin) {
        let [a, b, c] = combo

        if (arr[a] === ai && arr[b] === ai && arr[c] === '') {
            arr[c] = ai
            cards[c].textContent = ai
            return true
        }
        else if (arr[a] === ai && arr[b] === '' && arr[c] === ai) {
            arr[b] = ai
            cards[b].textContent = ai
            return true
        }
        else if (arr[a] === '' && arr[b] === ai && arr[c] === ai) {
            arr[a] = ai
            cards[a].textContent = ai
            return true
        }
    }
    return false
}

// if ai cannot win we block the player
function block() {
    for (let combo of combosofwin) {
        let [a, b, c] = combo

        if (arr[a] === player && arr[b] === player && arr[c] === '') {
            arr[c] = ai
            cards[c].textContent = ai
            return true
        }
        else if (arr[a] === player && arr[b] === '' && arr[c] === player) {
            arr[b] = ai
            cards[b].textContent = ai
            return true
        }
        else if (arr[a] === '' && arr[b] === player && arr[c] === player) {
            arr[a] = ai
            cards[a].textContent = ai
            return true
        }
    }
    return false
}

function randommove() {
    // the ai could not win and could not lose, so it plays a random move
    let emptyarr = []

    for (let i = 0; i < 9; i++) {
        if (arr[i] == '') {
            emptyarr.push(i)
        }
    }

    let randomindex = emptyarr[Math.floor(Math.random() * emptyarr.length)]

    arr[randomindex] = ai
    cards[randomindex].textContent = ai
}

function aimove() {
    if (!trywin() && !block()) {
        randommove()
    }

    // after the ai plays, check whether it won
    if (winnercheck(ai)) {
        handleWin(ai)
    }
}

function resetboard() {
    arr = ['', '', '', '', '', '', '', '', '']
    end = false
    cards.forEach(card => {
        card.innerHTML = ''
        card.style.backgroundColor = "azure"
        card.classList.remove("active")
    })

    h2.style.display = "none"
    img.style.display = "none"
    document.body.style.backgroundColor = "white"
}

// event listeners
cards.forEach(card => {
    card.addEventListener("click", () => {
        if (card.innerHTML !== 'x' && card.innerHTML !== 'o' && end === false) {

            // display on the screen and fill up the array
            card.innerHTML = player
            let order = card.getAttribute("order")
            arr[order] = player

            // check for a winner
            if (winnercheck(player)) {
                handleWin(player)
                return
            }

            // check for draw
            if (drawcheck()) {
                end = true
                return
            }

            // the ai move
            aimove()
        }
    })
})

replay.addEventListener("click", () => {
    resetboard()
    localStorage.clear()
    // reset the variables too, not only the display
    scoreX = 0
    scoreO = 0
    scorex.textContent = 0
    scoreo.textContent = 0
})

next.addEventListener("click", () => {
    resetboard()
})

init()
