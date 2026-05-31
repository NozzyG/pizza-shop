import React from 'react'
import { IoBagHandleOutline } from 'react-icons/io5'
import { Link, NavLink, Outlet } from 'react-router-dom'
import Pizzashop from '../ui/Pizzashop'
import { FaFacebook, FaInstagram } from 'react-icons/fa'
import { FiTwitter } from 'react-icons/fi'
import Button from '../ui/Button'

function Layout() {

    const links = [
        {
            id: 1,
            link: 'Home',
            to: '/'
        },
        {
            id: 2,
            link: 'Menu',
            to: '/menu'
        },
        {
            id: 3,
            link: 'Events',
            to: '/events'
        },
        {
            id: 4,
            link: 'About',
            to: '/about'
        }
    ]

    const footerLinks = [
        {
            id: 1,
            title: [{ to: '/', name: 'Home' }],
            texts: ['To Order', 'About us', 'Events', 'Menu']
        },
        {
            id: 2,
            title: [{ to: '/events', name: 'Events' }],
            texts: ['3 Pizza 1 Free Coffee', '2 Pizza for 1 Price', 'Kitchen Tour']
        },
        {
            id: 3,
            title: [{ to: '/menu', name: 'Menu' }],
            texts: ['Show All', 'Seaproducts', 'Vegan', 'Meat']
        },
        {
            id: 4,
            title: [{ to: '/about', name: 'About us' }],
            texts: ['Our history', 'Why we?']
        }
    ]

    const socialLinks = [
        {
            id: 1,
            icon: <FaInstagram />,
            to: 'https://www.instagram.com/'
        },
        {
            id: 2,
            icon: <FiTwitter />,
            to: 'https://x.com/'
        },
        {
            id: 3,
            icon: <FaFacebook />,
            to: 'https://www.facebook.com/'
        }
    ]

    return (
        <div>
            <nav className='flex justify-around items-center p-8 fixed w-full z-50 top-0 left-0 bg-[#1D0800]'>
                <Pizzashop />

                <div className='flex gap-28 items-center'>
                    {links.map((link) => (
                        <NavLink key={link.id} className={({ isActive }) => isActive ? 'bg-gradient-to-l from-[#FF6432] to-[#FFA228] bg-clip-text text-transparent transition-all duration-100 font-normal' : 'text-[#A3A3A3]'} to={link.to}>{link.link}</NavLink>
                    ))}
                </div>

                <div className='flex gap-10 items-center'>
                    <Button btnName='Log in' />
                    <IoBagHandleOutline size={45} className='bg-gradient-to-l from-[#FF6432] to-[#FFA228] rounded-full text-white py-2' />
                </div>
            </nav>

            <Outlet />

            <footer className='text-white bg-[#170600] py-10'>
                <div className='flex justify-around pr-20'>
                    <Pizzashop />
                    {footerLinks.map((item) => (
                        <div key={item.id}>

                            {item.title.map((link) => (
                                <p key={link.name} className='text-[#A3A3A3] text-[19px] mb-6 font-normal'>
                                    <Link to={link.to}>{link.name}</Link>
                                </p>
                            ))}

                            {item.texts.map((text, index) => (
                                <p key={index} className='text-[#515151] mb-4'>{text}</p>
                            ))}

                        </div>
                    ))}
                </div>

                <div className='flex justify-between px-20 items-between mt-20'>
                    <p className='bg-gradient-to-l from-[#FF6432] to-[#FFA228] bg-clip-text text-transparent text-[20px]'>+7 (937) 333-55-33</p>

                    <div className='flex gap-4'>
                        {
                            socialLinks.map((item) => (
                                <Link key={item.id} to={item.to} className='text-[28px] text-[#FFA228]'>{item.icon}</Link>
                            ))
                        }
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Layout