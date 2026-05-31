import React from 'react'

function Button({ btnName, variant = 'smallerBtn' }) {

    const styles = {
        smallerBtn: 'bg-gradient-to-l from-[#FF6432] to-[#FFA228] text-white py-[11px] px-[56px] rounded-full cursor-pointer',
        biggerBtn: 'bg-red-500 rounded-full py-[17px] px-[71px] cursor-pointer text-[22px] text-white font-medium bg-gradient-to-l from-[#FF6432] to-[#FFA228]'
    }


    return (
        <div>
            <button className={styles[variant]}>{btnName}</button>
        </div>
    )
}

export default Button