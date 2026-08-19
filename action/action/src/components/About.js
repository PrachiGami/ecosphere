import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../Weather.css";


function About(){

const sections=[

{
title:"🌍 Project Introduction",
text:"Climate App is a web-based application designed to provide live weather information, pollution monitoring and climate updates in an interactive way.",
img:"https://images.unsplash.com/photo-1569163139394-de4e4f43e4e5"
},


{
title:"🌦️ Features",
text:"Live Weather Updates, Air Pollution Monitoring, Climate News and Environmental Awareness features help users understand environmental changes.",
img:"https://images.unsplash.com/photo-1534088568595-a066f410bcda"
},


{
title:"🎯 Our Mission",
text:"Our mission is to increase awareness about climate change and provide useful environmental information for better decisions.",
img:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
},


{
title:"🛠️ Technologies Used",
text:"React.js, API Integration, CSS, Bootstrap, Weather API and Charts are used to build this interactive application.",
img:"https://images.unsplash.com/photo-1518770660439-4636190af475"
}

];


return(

<>

<Navbar/>


<div className="weather-page sunny">


<div className="weather-overlay">


<div className="container py-5">


<h1 className="display-3 fw-bold text-white">
About Climate App 🌍
</h1>


<p className="text-white fs-4">
Smart information about weather, pollution and climate
</p>



<div className="row mt-5">


{
sections.map((item,index)=>(


<div 
className="col-lg-6 mb-4"
key={index}
>


<div 
className="about-card"
>


<img
src={item.img}
alt="about"
/>


<div className="about-content">


<h2>
{item.title}
</h2>


<p>
{item.text}
</p>


</div>


</div>


</div>


))

}


</div>



</div>


</div>


</div>


<Footer/>


</>

)

}


export default About;