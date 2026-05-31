import React from 'react'
import img1 from '../../public/eventsImg/cooking.svg'
import img2 from '../../public/eventsImg/blog.svg'
import img3 from '../../public/eventsImg/alex.svg'
import img4 from '../../public/eventsImg/tour.svg'
import img5 from '../../public/eventsImg/pizza.svg'
import img6 from '../../public/eventsImg/insta.svg'
import img7 from '../../public/eventsImg/choose.svg'
import eggBacon from '../../public/eventsImg/eggBacon.svg'
import buritto from '../../public/eventsImg/buritto.svg'
import coffee from '../../public/eventsImg/coffee.svg'
import EventCard from './EventCard/EventCard';

function Events() {

    const events = [
        {
            type: 'card',
            id: 1,
            img: img1,
            title: 'HOW WE COOKING',
            size: "small"
        },
        {
            type: 'card',
            id: 2,
            img: img2,
            title: 'OUR BLOG',
            size: "small"
        },
        {
            type: 'text',
            title: 'Events',
            description: 'There are regular events in our pizzeria that will allow you to eat delicious food for a lower price!'
        },
        {
            type: 'card',
            id: 3,
            img: img3,
            title: 'TWO PIZZA FOR 1 PRICE',
            size: "wide"
        },
        {
            type: 'card',
            id: 4,
            img: img4,
            title: 'KITCHEN TOUR',
            size: "wide"
        },
        {
            type: 'card',
            id: 5,
            img: img5,
            title: 'FREE COFFEE FOR 3 PIZZA',
            size: "small"
        },
        {
            type: 'card',
            id: 6,
            img: img6,
            title: 'OUR INSTAGRAM',
            size: "small"
        },
        {
            type: 'card',
            id: 7,
            img: img7,
            title: 'WHERE ARE YOU CHOOSE US?',
            size: "small"
        },
    ]

    return (
        <div className='pt-[200px] pb-20 flex flex-wrap gap-10 justify-center'>
            {events.map((event, index) => {
                if (event.type === 'text') {
                    return (
                        <div key={index} className='flex flex-col items-center gap-6'>
                            <p className='text-[69px] font-extrabold text-white'>{event.title}</p>
                            <p className='w-[410px] text-[#A3A3A3] text-[19px] font-normal'>{event.description}</p>
                        </div>
                    )
                }

                return (
                    <EventCard
                        key={event.id}
                        title={event.title}
                        image={event.img}
                        variant={event.size}
                    />
                )
            })}


        </div>
    )
}

export default Events