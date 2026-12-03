const cl=console.log;
const patientForm=document.getElementById('patientForm');
const fnamecontrol=document.getElementById('fname');
const mnamecontrol=document.getElementById('mname');
const lnamecontrol=document.getElementById('lname');
const emailcontrol=document.getElementById('email');
const contactcontrol=document.getElementById('contact');
const agecontrol=document.getElementById('age');
const gendercontrol=document.getElementById('gender');
const adatecontrol=document.getElementById('adate');
const submitbtn=document.getElementById('submitbtn');
const updatebtn=document.getElementById('updatebtn');
const patientContainer=document.getElementById('patientContainer');


let patientArr = [
    {
        stdid: 101,
        fname: "Aman",
        mname: "Kumar",
        lname: "Sharma",
        email: "aman@gmail.com",
        contact: "9876543210",
        age: 25,
        gender: "Male",
        adate: "2026-12-02"
    },
    {
        stdid: 102,
        fname: "Ravi",
        mname: "Raj",
        lname: "Patil",
        email: "ravi@gmail.com",
        contact: "9876543211",
        age: 30,
        gender: "Male",
        adate: "2026-12-03"
    },
    {
        stdid: 103,
        fname: "Neha",
        mname: "Sunil",
        lname: "Pawar",
        email: "neha@gmail.com",
        contact: "9876543212",
        age: 22,
        gender: "Female",
        adate: "2026-12-04"
    },
    {
        stdid: 104,
        fname: "Priya",
        mname: "Raj",
        lname: "Shinde",
        email: "priya@gmail.com",
        contact: "9876543213",
        age: 28,
        gender: "Female",
        adate: "2026-12-05"
    },
    {
        stdid: 105,
        fname: "Rahul",
        mname: "Vijay",
        lname: "More",
        email: "rahul@gmail.com",
        contact: "9876543214",
        age: 35,
        gender: "Male",
        adate: "2026-12-06"
    },
    {
        stdid: 106,
        fname: "Sneha",
        mname: "Ashok",
        lname: "Jadhav",
        email: "sneha@gmail.com",
        contact: "9876543215",
        age: 26,
        gender: "Female",
        adate: "2026-12-07"
    },
    {
        stdid: 107,
        fname: "Vikas",
        mname: "Ramesh",
        lname: "Kale",
        email: "vikas@gmail.com",
        contact: "9876543216",
        age: 40,
        gender: "Male",
        adate: "2026-12-08"
    },
    {
        stdid: 108,
        fname: "Pooja",
        mname: "Anil",
        lname: "Deshmukh",
        email: "pooja@gmail.com",
        contact: "9876543217",
        age: 24,
        gender: "Female",
        adate: "2026-12-09"
    },
    {
        stdid: 109,
        fname: "Karan",
        mname: "Suresh",
        lname: "Verma",
        email: "karan@gmail.com",
        contact: "9876543218",
        age: 32,
        gender: "Male",
        adate: "2026-12-10"
    },
    {
        stdid: 110,
        fname: "Anjali",
        mname: "Prakash",
        lname: "Kulkarni",
        email: "anjali@gmail.com",
        contact: "9876543219",
        age: 29,
        gender: "Female",
        adate: "2026-12-11"
    }
];
function createtable(Arr){
    let result="";
    Arr.forEach((std)=>{
        const initials = `${std.fname?.charAt(0) || ""}${std.lname?.charAt(0) || ""}`.toUpperCase();
        const genderClass = std.gender === "Female" ? "female" : "";
        result +=`<tr>
                    <td>${String(std.stdid).slice(-3).padStart(3, "0")}</td>
                    <td>
                        <div class="patient-name">
                            <span class="avatar">${initials}</span>
                            <span>${std.fname} ${std.mname ? std.mname + " " : ""}${std.lname}</span>
                        </div>
                    </td>
                    <td>${std.email}</td>
                    <td>${std.contact}</td>
                    <td>${std.age}</td>
                    <td><span class="gender-badge ${genderClass}">${std.gender}</span></td>
                    <td>${std.adate}</td>
                    <td>
                        <div class="action-group">
                            <button type="button" class="icon-button" title="Edit patient" aria-label="Edit ${std.fname}" data-id="${std.stdid}" onclick="onEdit(this)">&#9998;</button>
                            <button type="button" class="icon-button remove" title="Remove patient" aria-label="Remove ${std.fname}" data-id="${std.stdid}" onclick="onRemove(this)">&#10005;</button>
                        </div>
                    </td>
                    </tr>`
    })
    if (!Arr.length) {
        result = '<tr><td colspan="8" class="empty-state">No patient records found</td></tr>';
    }
    patientContainer.innerHTML=result;
    document.getElementById("patientCount").textContent =
        `${Arr.length} ${Arr.length === 1 ? "patient" : "patients"}`;
}
createtable(patientArr);

function onhandlebtn(pat){
    pat.preventDefault()
    let hosobj={
        stdid : Date.now(),
       fname : fnamecontrol.value, 
       mname : mnamecontrol.value,
       lname : lnamecontrol.value,
       email : emailcontrol.value,
       contact : contactcontrol.value,
       age : agecontrol.value,
       gender : gendercontrol.value,
       adate : adatecontrol.value,
    }
    patientArr.unshift(hosobj);
    createtable(patientArr);
    patientForm.reset();
}


function onEdit(pat){
    let edit_ID =pat.getAttribute('data-id')
    let edit_OBJ=patientArr.find(p=>p.stdid == edit_ID)
    if(! edit_OBJ) return
    fnamecontrol.value = edit_OBJ.fname;
    mnamecontrol.value =edit_OBJ.mname;
    lnamecontrol.value=edit_OBJ.lname;
    emailcontrol.value=edit_OBJ.email;
    contactcontrol.value = edit_OBJ.contact;
    agecontrol.value = edit_OBJ.age;
    gendercontrol.value = edit_OBJ.gender;
    adatecontrol.value = edit_OBJ.adate;

    patientForm.setAttribute('edit-id', edit_ID);
    submitbtn.classList.add('is-hidden')
    updatebtn.classList.remove('is-hidden')

}


function onhandlebtnupd(){
    let update_ID=patientForm.getAttribute('edit-id')
    let update_OBJ={
        stdid : update_ID,
        fname : fnamecontrol.value,
        mname : mnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        age : agecontrol.value,
        gender : gendercontrol.value,
        adate : adatecontrol.value,
    }

    let getindex=patientArr.findIndex(v=> v.stdid == update_ID)
    patientArr[getindex]=update_OBJ
    createtable(patientArr);
    patientForm.reset();

    patientForm.removeAttribute('edit-id');
    submitbtn.classList.remove('is-hidden')
    updatebtn.classList.add('is-hidden')

}

function onRemove(eve){
    let getconfirm=confirm(`Are Your Sure ?`)
    if(getconfirm){
        let remove_ID=eve.getAttribute('data-id')
        let removeindex=patientArr.findIndex(q=>q.stdid == remove_ID);
        patientArr.splice(removeindex,1);
        createtable(patientArr);
    }
}




patientForm.addEventListener('submit',onhandlebtn)
updatebtn.addEventListener('click',onhandlebtnupd)