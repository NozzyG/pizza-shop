import React, { useState } from 'react'
import Button from '../../ui/Button'

function PizzaCard({ pizza }) {

    const [count, setCount] = useState(1)

    function Increase() {
        setCount(count + 1)
    }

    function Decrease() {
        if (count > 1) {
            setCount(count - 1)
        }
    }

    const totalPrice = (pizza.price * count).toFixed(2)

    return (
        <div>
            <div className='text-white bg-[#210A01] rounded-3xl w-[295px] h-[459px] my-16'>
                <div className='relative flex justify-center'>
                    <img className='absolute -bottom-30' src={pizza.img} alt="" />
                </div>
                <div className='flex flex-col gap-12 pt-32'>
                    <div className='flex flex-col items-center gap-16'>
                        <p className='text-[25px] font-medium'>{pizza.title}</p>
                        <p className='text-[#A3A3A3] text-sm font-normal w-[237px]'>{pizza.description}</p>
                    </div>
                    <div>
                        <div className='flex justify-between items-center mb-8 px-5'>
                            <p className='text-[25px] font-medium'>{totalPrice}&#65129;</p>
                            <div className='flex items-center gap-3'>
                                <button className='border border-[#A3A3A3] rounded-full py-1 px-3 flex justify-center items-center cursor-pointer' onClick={Decrease}>-</button>
                                <p className='text-[22px] text-[#A3A3A3]'>{count}</p>
                                <button className='bg-gradient-to-l from-[#FF6432] to-[#FFA228] text-white rounded-full py-1 px-3 flex justify-center items-center cursor-pointer' onClick={Increase}>+</button>
                            </div>
                        </div>

                        <div className='flex justify-center'>
                            <Button btnName='Order Now' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PizzaCard