import React, {useState} from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../Weather.css";


function Contact(){


const [form,setForm]=useState({

name:"",
email:"",
message:""

});



const handleChange=(e)=>{

setForm({

...form,

[e.target.name]:e.target.value

});

};



const submitForm=(e)=>{

e.preventDefault();

alert("Message Sent Successfully!");

setForm({

name:"",
email:"",
message:""

});

};



return(

<>

<Navbar/>


<div className="weather-page contact-bg">


<div className="weather-overlay">


<div className="container py-5">


<h1 className="display-3 fw-bold text-white">

Contact Us 🌍

</h1>


<p className="text-white fs-4">

Have questions? Get in touch with us.

</p>



<div className="row mt-5">



{/* Contact Form */}

<div className="col-lg-7 mb-4">


<div className="glass p-4">


<h2>
📩 Send Message
</h2>



<form onSubmit={submitForm}>


<input

className="form-control mb-3"

type="text"

name="name"

placeholder="Your Name"

value={form.name}

onChange={handleChange}

/>



<input

className="form-control mb-3"

type="email"

name="email"

placeholder="Your Email"

value={form.email}

onChange={handleChange}

/>




<textarea

className="form-control mb-3"

rows="5"

name="message"

placeholder="Your Message"

value={form.message}

onChange={handleChange}

/>



<button 
className="btn btn-info"
type="submit"
>

Send Message

</button>



</form>


</div>


</div>






{/* Information */}


<div className="col-lg-5 mb-4">


<div className="glass p-4">


<h2>
🌱 Climate App
</h2>


<p>

This project provides information about:

</p>


<ul>

<li>
Live Weather Updates
</li>

<li>
Air Pollution Monitoring
</li>

<li>
Climate News
</li>

<li>
Environmental Awareness
</li>


</ul>



<h4>
📧 Email
</h4>

<p>
climateapp@gmail.com
</p>


<h4>
🌍 Location
</h4>

<p>
India
</p>


</div>


</div>



</div>



</div>


</div>


</div>


<Footer/>


</>

)


}


export default Contact;