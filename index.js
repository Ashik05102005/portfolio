function sendEmail(){
let obj={
    name:document.getElementById("name").value,
    email:document.getElementById('emails').value,
    subject:document.getElementById('subject').value,
    messege:document.getElementById('messege').value

}

const templateId="template_pcta1pv";
const serviceId="service_4jyh0nc";

emailjs.send(serviceId,templateId,obj)
.then(
    res =>{ document.getElementById("name").value="";
            document.getElementById("emails").value="";
            document.getElementById("subject").value="";
            document.getElementById("messege").value="";
            console.log(res);
            alert("messege sent succesfully");
    }
    
)
}