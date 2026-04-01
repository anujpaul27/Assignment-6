import React, { useState } from 'react';
import AddToCart from './AddToCart';
import { toast, ToastContainer } from 'react-toastify';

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
    "logo": 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsr1HSPNAQta_9PbvmgJ-dqh_ATiprHi2fiA&s'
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
  const [cartToogle, setCartToogle] = useState('Products')
  const [addToCart, setAddToCart] = useState([])

  
  // Add to Cart
  const BuyNow = (product) => {
    setAddToCart([...addToCart, product])
    toast('Add to cart success.')
  }

  // Remove Carted Element
  const removeAddToCart = (product) => {
    // filter
    const newProduct = addToCart.filter(value => {
      return value.id !== product.id
    })
    setAddToCart(newProduct)
    toast('Remove Successful.')
  }

  // Calculate Total Cart Item Price
  const CalculateTotal = (ar) => {
    const totalSum = ar.reduce((ac, val) => { return ac + val.price }, 0)
    return totalSum;
  }

  const arPrint = (ar) => {
    const arr = ar.map(val => {
      return <p>↪️ {val}</p>
    })

    return arr
  }


  return (
    <div className='w-10/12 text-center mx-auto lg:mt-15 mt-10  '>

      <div>
        <h1 className='lg:text-4xl text-2xl  font-bold my-2  '>Premium Digital Tools</h1>
        <p className='lg:w-1/2 mx-auto '>Choose from our curated collection of premium digital products designedto boost your productivity and creativity.</p>

        <div className='my-3 '>
          <button onClick={() => setCartToogle('Products')} className={`btn  m-1   ${cartToogle === 'Products' && 'bg-gradient-to-r from-primary to-secondary text-white'}`}>Products</button>
          <button onClick={() => setCartToogle('Cart')} className={`btn  m-1   ${cartToogle === 'Cart' && 'bg-gradient-to-r from-primary to-secondary text-white'}`}>Cart
            <span>{addToCart.length}</span> </button>
        </div>
      </div>

      {/* Buy Now Cart */}
      {cartToogle === 'Products' &&
        <div className='grid lg:grid-cols-3 gap-4 '>
          {
            cardInfo.map(val =>
              <div className='  rounded-md bg-gray-100  p-2   text-left  lg:w-68  '>

                <div className='py-3 px-5 '>
                  <div className="flex items-center gap-30  ">
                    <img
                      className="w-10 h-10 rounded-full object-cover"
                      src={val.logo}
                      alt="image"
                    />
                    <p className="text-white text-center  bg-blue-500  p-1 rounded text-sm">
                      {val.tagType}
                    </p>
                  </div>
                  <h1 className='card-title'>{val.name} </h1>
                  <p className='text-sm my-1  '>{val.description}</p>
                  <h1 className='text-2xl font-bold'>${val.price}/<span className='text-sm '>mon</span> </h1>

                  {/* True icon with text */}
                  <div className='text-sm my-1'>
                    {arPrint(val.features)}
                  </div>
                </div>
                <button onClick={() => {
                  BuyNow(val)
                }} className='btn  w-10/12  bg-gradient-to-r from-primary to-secondary text-white   mx-auto flex rounded-full   '>Buy Now</button>
                
              </div>
            )
          }
        </div>
      }

      {/* Add to cart */}
      {
        cartToogle === 'Cart' &&
        <div className='lg:w-10/12 mx-auto text-left shadow-sm lg:p-10 p-3 '>
          <h1 className='text-xl font-bold my-2 '>Your Cart</h1>

          {/* Product Cart */}
          <ul className="list bg-base-100 rounded-box shadow-md">
            {addToCart.map(product =>
              <li className="list-row ">
                <div><img className="size-10 rounded-box" src={product?.logo} /></div>
                <div>
                  <div>{product?.name}</div>
                  <div className="text-xs uppercase font-semibold opacity-60">$ {product?.price}</div>
                </div>
                <button onClick={() => removeAddToCart(product)} className="btn text-red-500 btn-sm  btn-ghost">
                  remove
                </button>

              </li>
            )}
          </ul>

          {/* Total Price Of the cart items */}
          {addToCart.length > 0 &&
            <div>

              <div className='flex justify-between mx-3 text-lg '>
                <p>Total</p>
                <p>${CalculateTotal(addToCart)}</p>
              </div>
              <button onClick={() => {setAddToCart([])
                toast('Order Complete.')
              }} className='btn w-full text-center  bg-gradient-to-r from-primary to-secondary text-white '>Proceed to Checkout</button>
            </div>
          }
        </div>
      }
    </div>
  );
};

export default PricingCard;