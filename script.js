document.getElementById('contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    const name=document.getElementById('name').value.trim();
    const email=document.getElementById('email').value.trim();
    const message=document.getElementById('message').value.trim();
    if(name && email && message){
        document.getElementById('status').textContent='Thank you, '+name+'! Your message has been sent.';
        this.reset();
    }else{
        document.getElementById('status').textContent='Please fill in all fields.';
    }
});
