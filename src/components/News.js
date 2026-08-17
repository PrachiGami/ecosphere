import React, {useEffect, useState} from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../Weather.css";

import crisis from "../images/crises.jpg";
import pollution from "../images/Unplash.jpg";
import mountain from "../images/mountain.jpg";

function News(){

const [news,setNews] = useState([]);
 useEffect(() => {

    setNews([
      {
        title: "Global Temperature Rising",
        desc: "Climate change is increasing global temperature around the world.",
        img: crisis
      },
      {
        title: "Air Pollution Crisis",
        desc: "Many cities are taking steps to control pollution levels.",
        img: pollution
      },
      {
        title: "Extreme Weather Events",
        desc: "Floods, storms and heatwaves are increasing due to climate change.",
        img: mountain
      }
    ]);

  }, []);
return(

<>

<Navbar/>


<div className="weather-page cloudy">


<div className="weather-overlay">


<div className="container py-5">


<h1 className="display-3 fw-bold text-white">
Climate News 🌍
</h1>


<p className="text-white fs-4">
Latest Environment and Climate Updates
</p>



<div className="row mt-5">


{

news.map((item,index)=>(


<div className="col-lg-4 mb-4" key={index}>


<div className="glass p-3">


<img
    src={item.img}
    className="news-img"
    alt="news"
/>


<h3 className="text-white mt-3">
{item.title}
</h3>


<p className="text-white">
{item.desc}
</p>


<button className="btn btn-info">
Read More
</button>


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


export default News;