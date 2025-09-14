import './Services.css'
import Services_Data from '../../assets/Services_data'
function Services() {
  return (
    <div id="services" className="services">
      <div className="services-title">
        <h1>My services</h1>
        <img src="" alt />
      </div>
      <div className="service-container">
        {Services_Data.map((service, index) => {
          return (
            <div key={index} className="services-format">
              <h3>{Services.s_no}</h3>
              <h2>{service.s_name}</h2>
              <p>{service.s_desc}</p>
              <div className="services-readmore">
                <p>Read more</p>
                <img src="" alt="" />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
export default Services
