import lightening from '../../public/homeImg/lightening.svg'
import img2 from '../../public/homeImg/img2.svg'
import img1 from '../../public/homeImg/img1.svg'
import fries from '../../public/homeImg/fries.svg'
import pizza from '../../public/homeImg/pizza 10.19.55.svg'
import { IoIosPlay } from 'react-icons/io'
import { Link } from 'react-router-dom';
import Button from '../ui/Button'

function Home() {
    return (
        <div className='flex justify-around pt-[222px] items-center pb-[76px]'>
            <div className='text-white flex flex-col gap-8'>

                {/* Essential part */}
                <div className='text-[69px] leading-tight font-extrabold'>
                    <p>The Fastest</p>
                    <div className='flex items-center gap-5'>
                        <p>Pizza</p>
                        <img src={lightening} alt="" />
                        <p>Delivery</p>
                    </div>
                </div>

                <div>
                    <p className='w-full max-w-[400px] text-[#A3A3A3] text-[19px]'>We will deliver juicy pizza for your family in 30 minutes, if the courier is late - <span className='text-white'>pizza is free </span>!</p>
                </div>

                {/* Video part */}
                <div>
                    <p className='text-[#A3A3A3]'>Cooking process:</p>
                    <div>
                        <img src={img2} alt="" />
                        <div className='relative'>
                            <IoIosPlay className='absolute bottom-[86px] left-30 bg-black w-[80px] h-[80px] py-2 px-3 rounded-full border-3 border-[#FF3D00AB] text-center' />
                        </div>
                    </div>
                </div>

                {/* Buttons */}
                <div className='border-2 border-[#FF6939] rounded-full w-fit flex gap-4 items-center'>
                    <Button btnName='Order Now' variant='biggerBtn' />
                    <Link to="/menu"><button className='cursor-pointer bg-gradient-to-l from-[#FF6432] to-[#FFA228] bg-clip-text text-transparent font-medium text-[18px] pr-10 pl-3'>Pizza-Menu</button></Link>
                </div>
            </div>


            <div>

                <div className='relative'>
                    <img className='absolute left-[300px] top-[-100px]' src={pizza} alt="" />
                </div>

                <img src={img1} alt="" />

                <div className='relative'>
                    <img className='absolute bottom-[-40px] left-[-100px]' src={fries} alt="" />
                </div>

            </div>
        </div>
    )
}

export default Home