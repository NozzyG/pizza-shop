import pizza from '../../public/aboutImg/pizza 19.57.09.svg'
import pizzas from '../../public/aboutImg/pizzas.svg'

function About() {
    return (
        <div className='flex justify-center gap-10 mb-10'>
            <div className='flex flex-col gap-3 mt-[220px]'>
                <p className='text-[69px] font-extrabold text-white'>About us</p>
                <p className='w-full max-w-[380px] text-[#A3A3A3]'>In just a couple of years, we have opened 6 outlets in different cities: Kazan, Chelyabinsk, Ufa, Samara, Izhevsk, and in the future we plan to develop the network in other major cities of Russia.</p>
                <img src={pizzas} className='py-5' alt="" />
                <p className='w-full max-w-[360px] text-[#A3A3A3]'>The kitchen of each point is at least: 400-500 sq. m. meters, hundreds of employees, smoothly performing work in order to receive / prepare / form / deliver customer orders on time.</p>
            </div>

            <img className='mt-[200px]' src={pizza} alt="" />
        </div>
    )
}

export default About