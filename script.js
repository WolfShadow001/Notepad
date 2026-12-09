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

//text color dropdown
document.getElementById("colorDrp").addEventListener("change",function() {
    note.style.color = colorDrp.value
})

document.getElementById("textSizeDrp").addEventListener("change",function() {
    note.style.fontSize = document.getElementById("textSizeDrp").value
})

document.getElementById("fontDrp").addEventListener("change",function() {
    note.style.fontFamily = document.getElementById("fontDrp").value
})