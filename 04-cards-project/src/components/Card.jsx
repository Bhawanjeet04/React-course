import {Bookmark} from 'lucide-react'

const Card = (prop) => {
  return (
    <div className="card">
        <div>
          <div className="top"> 
          <img src= {prop.brandLogo}/>
          <button>Save <Bookmark size={12}/> </button>
          </div>
          <div className="center">
            <h3>{prop.companyName} <span>{prop.datePosted}</span></h3>
            <h2>{prop.post}</h2>
            <div>
              <h4>{prop.tag1}</h4>
              <h4>{prop.tag2}</h4>
            </div>
          </div>
        </div>
        <div className="bottom">
          <div>
            <div><h3>{prop.pay}</h3></div>
            <p>{prop.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>

  )
}

export default Card
