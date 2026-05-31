import Button from "../../ui/Button"

function EventCard({ title, image, variant = "small" }) {

    const styles = {
        small: 'w-[343px] h-[260px]',
        wide: 'w-[543px] h-[260px] '
    }


    return (
        <div className={`bg-cover bg-center rounded-4xl flex flex-col justify-center pl-6 gap-10 ${styles[variant]}`} style={{ backgroundImage: `url(${image})` }}>

            <h3 className="text-white text-2xl w-full max-w-[160px] font-medium">
                {title}
            </h3>

            <Button btnName="More" />
        </div>
    )
}

export default EventCard