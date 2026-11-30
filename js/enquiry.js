const params=new URLSearchParams(location.search);
const requested=params.get("product");
if(requested){
 const select=document.getElementById("product");
 for(const option of select.options){if(option.text===requested){option.selected=true;break;}}
}
document.getElementById("enquiry-form").addEventListener("submit",event=>{
 event.preventDefault();
 const form=event.currentTarget;
 if(!form.reportValidity()) return;
 const data=new FormData(form);
 const subject=`Export enquiry: ${data.get("product")}`;
 const body=[
 `Name: ${data.get("name")}`,`Company: ${data.get("company")}`,`Country: ${data.get("country")}`,
 `Email: ${data.get("email")}`,`Phone/WhatsApp: ${data.get("phone")||"-"}`,
 `Product: ${data.get("product")}`,`Estimated quantity: ${data.get("quantity")||"-"}`,
 `Requirements: ${data.get("message")}`
 ].join("\n");
 document.getElementById("form-status").textContent="Opening your email application with the completed enquiry.";
 location.href=`mailto:pluckneatme@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
