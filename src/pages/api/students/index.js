





let student = [
    {id:1,name:"Abhirath",major:"Informatika"},
    {id:2,name:"Cihuy",major:"Fokus Mancing"},

]


export default function handler(req,res){

    if(req.method === "GET"){
        res.status(200).json(student)
    }

    else if(req.method === "POST"){
        const data = {id:Date.now(),...req.body}
        student.push(data)
        res.status(201).json(data)
    }

    else{
        res.status(404).json(error ="Error")

    }
}

export {student}