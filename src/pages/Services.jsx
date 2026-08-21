function Services() {

const services=[
"Electrical Contracting",
"Industrial Automation",
"HT Panels",
"LT Panels",
"Solar Power Systems",
"AMC Maintenance"
];

return(

<div className="page">

<h1>Our Services</h1>

<div className="features">

{services.map((service,index)=>(

<div className="card" key={index}>

<h3>{service}</h3>

<p>
Professional electrical engineering services for industries.
</p>

</div>

))}

</div>

</div>

);

}

export default Services;