import React from 'react'

const CircularScroll = () => {
  return (
    <div >
      <section className='intro '></section>
      <section className='steps'>
        <div className="step-counter absolute flex flex-col m-[2em] ">
            <div className="counter-title relative w-[1200px] h-[150px] overflow-hidden">
                <h1>Steps</h1>
            </div>
            <div className="count relative w-[1200px] h-[150px] overflow-hidden -top-[10px]">
                <div className="count-container relative translate-y-[150px] will-change-transform">
                    <h1 className=' step-counter'>01</h1>
                    <h1 className=' step-counter'>02</h1>
                    <h1 className=' step-counter'>03</h1>
                    <h1 className=' step-counter'>04</h1>
                    <h1 className=' step-counter'>05</h1>
                </div>
            </div>
        </div>
        <div className="counter-cards absolute top-[25%] left-[25%] transform -translate-x-[50%] -translate-y-[50%] will-change-transform  w-[150vw] h-[600px]">
            <div className="counter-card absolute w-[500px] h-[550px] top-1/2 left-1/2 origin-center -ml-[250px] flex flex-col gap-3 will-change-transform ">
                <div className="counter-card-img flex-1 rounded-lg overflow-hidden">
                    <img className=' object-cover w-[100%] h-[100%]' src="/img1.jpg" alt="" />

                </div>
                <div className="counter-card-content w-[100%] h-[60px]">
                    <p className=' text-[16px]  font-medium leading-5'>Hello</p>
                </div>
                
            </div>
            <div className="counter-card">
                <div className="counter-card-img">
                    <img src="/img2.jpg" alt="" />

                </div>
                <div className="counter-card-content">
                    <p>Hello</p>
                </div>
                
            </div>
            <div className="counter-card">
                <div className="counter-card-img">
                    <img src="/img3.jpg" alt="" />

                </div>
                <div className="counter-card-content">
                    <p>Hello</p>
                </div>
                
            </div>
            <div className="counter-card">
                <div className="counter-card-img">
                    <img src="/img4.jpg" alt="" />

                </div>
                <div className="counter-card-content">
                    <p>Hello</p>
                </div>
                
            </div>
            <div className="counter-card">
                <div className="counter-card-img">
                    <img src="/img5.jpg" alt="" />

                </div>
                <div className="counter-card-content">
                    <p>Hello</p>
                </div>
                
            </div>
            <div className="empty-card"></div>
            <div className="empty-card"></div>
        </div>
      </section>
      <section className='outro flex justify-center items-center h-64 w-64 '>
        <p> Next section</p>
      </section>
    </div>
  )
}

export default CircularScroll
