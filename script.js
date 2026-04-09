let students = [
  {
    rollNumber: 1,
    fullName: 'N.Jaya Surya',
    branch: "ECE",
    cgpa: 7.8,
    mobileNumber: "9876543210"
  },
  {
    rollNumber: 2,
    fullName: "Priya Sharma",
    branch: "CSE",
    cgpa: 9.1,
    mobileNumber: "9876543211"
  },
  {
    rollNumber: 3,
    fullName: "Amit Verma",
    branch: "EEE",
    cgpa: 7.8,
    mobileNumber: "9876543212"
  },
  {
    rollNumber: 4,
    fullName: "Sneha Reddy",
    branch: "ECE",
    cgpa: 8.9,
    mobileNumber: "9876543213"
  },
  {
    rollNumber: 5,
    fullName: "Arjun Patel",
    branch: "MECH",
    cgpa: 7.5,
    mobileNumber: "9876543214"
  },
  {
    rollNumber: 6,
    fullName: "Kavya Nair",
    branch: "CSE",
    cgpa: 9.3,
    mobileNumber: "9876543215"
  },
  {
    rollNumber: 7,
    fullName: "Ravi Teja",
    branch: "ECE",
    cgpa: 8.0,
    mobileNumber: "9876543216"
  },
  {
    rollNumber: 8,
    fullName: "Pooja Singh",
    branch: "IT",
    cgpa: 8.7,
    mobileNumber: "9876543217"
  },
  {
    rollNumber: 9,
    fullName: "Manoj Das",
    branch: "EEE",
    cgpa: 7.9,
    mobileNumber: "9876543218"
  },
  {
    rollNumber: 10,
    fullName: "Anjali Gupta",
    branch: "CSE",
    cgpa: 9.0,
    mobileNumber: "9876543219"
  }
]
var tablebody=document.querySelector('#table-body')

function loadTable(){
    
    students.forEach((s,idx)=>{
        let trEle=document.createElement('tr')
        let  td1=document.createElement('td')
        td1.innerHTML=s.rollNumber
        trEle.appendChild(td1)

        let  td2=document.createElement('td')
        td2.innerHTML=s.fullName
        trEle.appendChild(td2)

        let  td3=document.createElement('td')
        td3.innerHTML=s.branch
        trEle.appendChild(td3)

        let  td4=document.createElement('td')
        td4.innerHTML=s.cgpa
        trEle.appendChild(td4)

        let  td5=document.createElement('td')
        td5.innerHTML=s.mobileNumber
        trEle.appendChild(td5)
        
        tablebody.appendChild(trEle) 
        
    })
    
}
   
loadTable()