import { useEffect, useState } from "react"
import Button from "../ui/Button"
import PizzaCard from './PizzaCard/PizzaCard';

function MenuPage({ pizza }) {

    const btns = [
        'Meat', 'Vegetarian', 'Sea products', 'Mushroom'
    ]

    const [pizzas, setPizzas] = useState([])

    useEffect(() => {
        fetch('http://localhost:4000/pizzas')
            .then((res) => res.json())
            .then((data) => setPizzas(data))
    }, [])

    return (
        <div className="my-12 pt-20">
            <div>
                <div>
                    <p className="text-[69px] text-white font-extrabold text-center">Menu</p>
                    <div className="flex items-center justify-around mt-[69px] mb-[54px]">
                        <Button btnName='Show All' variant="biggerBtn" />
                        {
                            btns.map((item, index) => (
                                <p key={index} className="text-white text-[22px] font-medium cursor-pointer">{item}</p>
                            ))
                        }
                    </div>
                </div>

                <div className="grid grid-cols-4 place-items-center px-20">
                    {
                        pizzas.map((pizza) => (
                            <PizzaCard key={pizza.id} pizza={pizza} />
                        ))
                    }
                </div>

            </div>

            <div className="bg-cover bg-center w-[1241px] h-[286px] m-auto mb-24" style={{ backgroundImage: "url('/menuImg/popularPizza.svg')" }}>
                <p className="flex justify-center items-center min-h-full text-white text-[43px] font-medium">MOST POPULAR PIZZA</p>
            </div>
        </div>
    )
}

export default MenuPage