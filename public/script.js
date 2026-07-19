const btn = document.querySelector(".btn-submit");
const notes = document.querySelector(".notes-grid");
const form = document.querySelector("#noteForm");
const filter = document.querySelector("#filterDate");
const clear = document.querySelector("#clearFilterBtn");
const clearbtn = document.querySelector(".btn-clear-filter");
const count = document.querySelector("#totalNotes");
const body = document.querySelector(".container");
const note = document.querySelector("#notesContainer");




//Update and Add Data

let editId = ""

btn.addEventListener('click', async (e) => {
    e.preventDefault()

    const date = document.querySelector("#noteDate").value
    const text = document.querySelector("#noteText").value



    if (editId) {

        //Update Data


        await fetch(`/record/${editId}`, {
            method: 'PUT',
            headers: {
                "content-Type": "application/json"
            },
            body: JSON.stringify({ date, text })
        })

        editId = ""

        btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> <span id="submitBtnText">Save Note</span>`
    }

    else {


        //Add Data


        if (!date || !text) {
            alert("Please Fill All Feild");
        }
        else {
            await fetch(`/record`, {
                method: 'POST',
                headers: {
                    "content-Type": "application/json"
                },
                body: JSON.stringify({date,text})

            })
        }
    }
    fetchData();
    form.reset()
})


// Edit Function

function triggerEdit(id, date, text) {


    editId = id

    document.querySelector("#noteDate").value = date
    document.querySelector("#noteText").value = text


    btn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> <span id="submitBtnText">Update Note</span>`;

    body.scrollIntoView()({
        behavior: "smooth"
    })

}




//Display Data 

async function fetchData() {

    notes.innerHTML = "";

    const res = await fetch('/record')
    const AllNotes = await res.json();

    count.textContent = `${AllNotes.length} Note`;

    if (AllNotes.length == 0) {
        notes.innerHTML = `<p class="no-data"><i class="fa-regular fa-folder-open"></i> No Notes Found.</p>`;
    }


    AllNotes.forEach((i) => {
        let write = document.createElement("div");
        write.className = 'note-card';
        write.innerHTML = ` 
        <div>
            <div class="note-date">${i.date}</div>
            <p class="note-text">${(i.text)}</p>
        </div>
        <div class="card-footer">
            <button class="btn-action-edit" onclick="triggerEdit('${i._id}', '${i.date}', '${i.text}')">
                Edit
            </button>
            <button class="btn-action-delete" onclick="deleteNote('${i._id}')">
                Delete
            </button>
        </div>
        `;
        notes.append(write);
    });

}
fetchData()



//Find data

filter.addEventListener('input', async () => {

    const filterdata = filter.value;
    notes.innerHTML = ""
    
    const record = await fetch(`/record/${filterdata}`)
    
    if (!record.ok) {
        notes.innerHTML = `<p class="no-data"><i class="fa-regular fa-folder-open"></i> No Notes Found.</p>`;
        count.textContent = `0 Note`;
        return;
    }
    
    
    const find_data = await record.json();
    
    count.textContent = `${find_data.length} Note`;
    
    find_data.forEach((j) => {
        let modify = document.createElement("div");
        modify.className = 'note-card';
        modify.innerHTML = ` 
        <div>
            <div class="note-date">${j.date}</div>
            <p class="note-text">${(j.text)}</p>
        </div>
        <div class="card-footer">
            <button class="btn-action-edit" onclick="triggerEdit('${j._id}', '${j.date}', '${j.text}')">
                Edit
            </button>
            <button class="btn-action-delete" onclick="deleteNote('${j._id}')">
                Delete
            </button>
        </div>
        `;
        notes.append(modify);

    })

})



//Clear Filter

clear.addEventListener('click', () => {
    filter.value = "";
    fetchData();
})



//Delete Data

async function deleteNote(id) {
    await fetch(`/record/${id}`, {
        method: 'DELETE'
    })

    fetchData()

}

