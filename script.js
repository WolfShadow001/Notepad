//variables
const note = document.getElementById("note")
const clearBtn = document.getElementById("clearBtn")

//save and load note
note.value = localStorage.getItem("note")
note.addEventListener("input",function() {
    localStorage.setItem("note",note.value)
})

//clear button
clearBtn.addEventListener("click",function() {
    const clearNote = confirm("Are you sure you want to clear this note?")
    if(clearNote) {
        note.value = ""
        localStorage.removeItem("note")
    }
})