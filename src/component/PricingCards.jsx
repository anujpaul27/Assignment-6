import React from 'react';
const cardInfo = [
  {
    "id": "ds-103",
    "name": "DesignVault Lifetime",
    "description": "One-time access to a massive library of 50,000+ high-resolution digital assets and UI kits.",
    "price": 149.00,
    "period": "one-time",
    "tag": "new",
    "tagType": "new",
    "features": ["Commercial license", "Vector source files", "Monthly asset drops", "Priority support"],
    "icon": "layout-template",
    "logo": 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkAZKoLdfhguK-SJuaITbN_zUnEGy-EqW_OQ&s'
  },
  {
    "id": "ds-104",
    "name": "CodeReview Bot",
    "description": "Automated digital code auditing service that scans for security vulnerabilities and style consistency.",
    "price": 45.00,
    "period": "monthly",
    "tag": "popular",
    "tagType": "popular",
    "features": ["GitHub/GitLab integration", "OWASP security check", "Auto-fix suggestions", "Team reports"],
    "icon": "code-2",
    "logo":'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsr1HSPNAQta_9PbvmgJ-dqh_ATiprHi2fiA&s'
  },
  {
    "id": "ds-105",
    "name": "SocialPulse Analytics",
    "description": "Real-time digital monitoring service for brand mentions and sentiment analysis across social platforms.",
    "price": 29.00,
    "period": "monthly",
    "tag": "new",
    "tagType": "new",
    "features": ["Real-time alerts", "Competitor tracking", "PDF report generation", "Sentiment scoring"],
    "icon": "bar-chart-3",
    "logo": 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6EbgYTUYYVaN3ImMZBgUvIZ3fAMESfRQEyA&s'
  },
  {
    "id": "ds-106",
    "name": "DevOps Guard",
    "description": "Enterprise-grade digital uptime monitoring and incident response service for high-traffic apps.",
    "price": 480.00,
    "period": "yearly",
    "tag": "best seller",
    "tagType": "best seller",
    "features": ["1-minute check intervals", "SMS/Slack alerts", "Public status pages", "SSL expiry tracking"],
    "icon": "activity",
    'logo': 'https://media.istockphoto.com/id/1706613841/vector/kubernetes-development-and-environment-icon-showing-aspect.jpg?s=612x612&w=0&k=20&c=wuXkks2vzvH_sdq8KNpA8PTo-SIePD0KP5MVZbLtRr0='
  },
  {
    "id": "ds-107",
    "name": "MailMerge Master",
    "description": "High-deliverability digital cold email service with built-in warming and sequence automation.",
    "price": 35.00,
    "period": "monthly",
    "tag": "popular",
    "tagType": "popular",
    "features": ["Email warming", "A/B testing", "Spam filter testing", "Unlimited sequences"],
    "icon": "mail",
    'logo': 'https://customer_resources.s3.us-east-1.amazonaws.com/WebsiteImages/Test_Images/EmailMerge_logo.webp'
  },
  {
    "id": "ds-108",
    "name": "StockFlow API",
    "description": "Lightning-fast digital API service providing real-time financial market data and crypto rates.",
    "price": 89.00,
    "period": "monthly",
    "tag": "new",
    "tagType": "new",
    "features": ["Websocket support", "Historical data", "99.9% uptime SLA", "JSON/XML formats"],
    "icon": "trending-up",
    'logo': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD7eEmcMuWhZ84c0WsbeIEtkfadkI6B-g_6Q&s'
  }
]


const PricingCard = () => {
  
  const arPrint =  (ar)=>
  {
    const arr = ar.map(val=> {
      return <p>↪️ {val}</p>
    } )

    return arr
  }

  
  return (
    <div className='w-10/12 text-center mx-auto lg:mt-15 mt-10  '>

      <div>
        <h1 className='text-4xl font-bold my-2  '>Premium Digital Tools</h1>
        <p className='lg:w-1/2 mx-auto '>Choose from our curated collection of premium digital products designedto boost your productivity and creativity.</p>

        <div className='my-3 '>
          <button className='btn  m-1  '>Products</button>
          <button className='btn  m-1  '>Cart </button>
        </div>
      </div>

      <div className='grid lg:grid-cols-3 gap-y-4  '>
      {
        cardInfo.map(val =>
          <div className=' relative rounded-md bg-gray-100  p-2   text-left  w-75 '>
            <p className='text-end text-white bg-blue-500 btn btn-sm  '>{val.tagType}</p>
            <div className='card-body'>
              <img className='w-10 h-10 rounded-full  ' src={val.logo} alt="image" />
              <h1 className='card-title'>{val.name} </h1>
              <p className='text-sm '>{val.description}</p>
              <h1 className='text-2xl font-bold'>$29/mo</h1>

              {/* True icon with text */}
              <div className='text-sm '>
                {arPrint(val.features)}
              </div>
            </div>
            <button className='btn btn-success w-full px-2   text-center  '>Buy Now</button>
          </div>
        )
      }
      </div>
    </div>
  );
};

export default PricingCard;