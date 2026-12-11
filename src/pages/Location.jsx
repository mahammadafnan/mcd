import './Location.css'

const stores=[
    {
        id:1,
        name:'Mangaluru Cashews and Dry Fruits',
        location:'12, 4th Cross Road, Gandhi Nagar, Majestic, Bengaluru, Karnataka 560009',
        timings:'8:00 A.M - 11:30 P.M',
        phone: '+91 7337861338',
        mapUrl:'https://share.google/AI83e1Y42nuBioYvJ'
    },
    {
        id:2,
        name:'Mangaluru Cashews',
        location:'No 262, Ramakrishna Lodge Building, Subedar Chatram Rd, Gandhi Nagar, Bengaluru, Karnataka 560009',
        timings:'8:00 A.M - 11:30 P.M',
        phone: '+91 94832 92117',
        mapUrl:'https://share.google/t8F021GvmcI8VWPuU'
    }
]
function Location()
{
    return(
        <div className='location-page'>
            <h1> Visit Our Stores.</h1>
            <h1 >Stores in <span style={{color:'#800020'}}>Bengaluru.</span></h1>
            {/* <h1 >Stores in <span style={{color:'#39FF14'}}>Bengaluru</span></h1> */}
            <div className="stores-list">
                {stores.map((store)=>(
                    <div className='store-card' key={store.id}>
                        <h2><span style={{ color: '#800020' }}>{store.name}.</span></h2>
                        <p>{store.location}</p>
                        <p>{store.timings}</p>
                        <p>{store.phone}</p>
                    
                    <div className="card-action">
                        <a className='call-btn' href={`tel:${store.phone}`}>Call</a>
                        <a className="direction-btn" href={store.mapUrl} target="_blank" rel="noopener noreferrer">Get Direction</a>

                    </div>
                    </div>
                ))}
            </div> 
        </div>
    )
}
export default Location