let textInput = document.querySelector("textarea");
textInput.style.display = "none";
let create = document.querySelector("#create");
let save = document.querySelector("#save");
let notes = document.querySelector(".notes");
let container=document.querySelector(".container");
//show text area on clicking create button
create.addEventListener("click", () => {
    textInput.style.display = "block";
});
//save note on clicking save button
save.addEventListener("click", () => {
    if (textInput.value.trim() == "") {
        alert("First create a note to save");
    }
    else {
        let notehold = document.createElement("div");
        notehold.classList.add("noteholder");
        let note = document.createElement("div");
        note.classList.add("note");
        note.style.backgroundColor = getRandomColor();
        note.innerText = textInput.value;
        notes.appendChild(notehold);
        notehold.appendChild(note);
        textInput.value = "";
        textInput.style.display = "none";
        let buttonhold = document.createElement("div");
        buttonhold.classList.add("buttonholder");
        notehold.appendChild(buttonhold);
        let edit = document.createElement("button");
        edit.innerText = "Edit";
        edit.classList.add("edit");
        buttonhold.appendChild(edit);
        let deletebtn = document.createElement("button");
        deletebtn.innerText = "Delete";
        deletebtn.classList.add("delete");
        buttonhold.appendChild(deletebtn);
        //edit note
        edit.addEventListener("click", () => {
            textInput.style.display = "block";
            textInput.value = note.innerText;
            let saveEdit=document.createElement("button");
            saveEdit.innerText="Save Edit";
            container.appendChild(saveEdit);
            saveEdit.classList.add("saveEdit");
            save.style.display="none";
            saveEdit.addEventListener("click",()=>{
                note.innerText=textInput.value;
                textInput.style.display="none";
                saveEdit.style.display="none";
                textInput.value="";
                save.style.display="block";
            });
        });
        //delete note
        deletebtn.addEventListener("click", () => {
            notehold.style.display = "none";
        });
    }

});

//create random background color for notes
function getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}
