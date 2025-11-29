import sedan from './assets/images/icon-sedans.svg'
import suv from './assets/images/icon-suvs.svg'
import luxury from './assets/images/icon-luxury.svg'


function App() {


  return (
    <>
      <div className='w-full max-w-[375px] mx-auto min-h-screen flex flex-col justify-center items-center z-20 xl:max-w-[900px]  '>
        <div className='flex flex-col justify-center items-center mx-5 my-10 xl:flex-row xl:justify-center xl:items-stretch  xl:max-w-[900px] xl:mx-auto '>
          <div className='flex flex-col gap-4 justify-start items-start p-5   text-white rounded-t-lg xl:rounded-tr-none xl:rounded-bl-lg bg-[#e38826]'>
            <img src={sedan} alt="sedan" className='w-15 h-auto object-cover mt-5' />
            <p className='text-2xl font-bold uppercase my-5'>Sedans</p>
            <p className='text-white text-sm leading-relaxed w-[70%]'>Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.</p>
            <div className='bg-white px-7 py-3 my-5 rounded-full text-[#e38826] '>Learn More</div>
          </div>
          <div className='flex flex-col gap-4 justify-start items-start p-5   text-white  bg-[#006970]'>
            <img src={suv} alt="suv" className='w-15 h-auto object-cover mt-5' />
            <p className='text-2xl font-bold uppercase my-5'>SUVs</p>
            <p className='text-white text-sm leading-relaxed w-[70%]'>Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.</p>
            <div className='bg-white px-7 py-3 my-5 rounded-full text-[#006970] '>Learn More</div>
          </div>
          <div className='flex flex-col gap-4 justify-start items-start p-5   text-white rounded-b-lg xl:rounded-br-lg xl:rounded-tr-lg xl:rounded-bl-none bg-[#004241]'>
            <img src={luxury} alt="luxury" className='w-15 h-auto object-cover mt-5' />
            <p className='text-2xl font-bold uppercase my-5'>Luxury</p>
            <p className='text-white text-sm leading-relaxed w-[70%]'>Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.</p>
            <div className='bg-white px-7 py-3 my-5 rounded-full text-[#004241] '>Learn More</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
