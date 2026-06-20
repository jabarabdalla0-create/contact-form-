const contactForm = document.getElementById("contact-form") 
    contactMessage = document.getElementById("contact-message")

    const sendEmail = async (e) => {
     
      e.preventDefault()

      try{
        await emailjs.sendForm("service_lw973ec","template_klokido","#contact-form","2IaJQCry5WQEYjfhg")

        contactMessage.textContent = "Message sent successfully✅"
      }catch(error) {
        contactMessage.textContent = "Message not sent (service error) ❌"
      }finally{
        setTimeout(() => contactMessage.textContent = "",5000)
      }
    }

    contactForm.addEventListener("submit", sendEmail)