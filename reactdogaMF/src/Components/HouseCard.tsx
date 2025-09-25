import '../hazstilus.css'

interface HouseCardProps {
    title: string,
    location: string,
    isNew: boolean,
    price: number,
    features: string[]
}

export function HouseCard({ title, location, isNew, price, features }: HouseCardProps) {
    const hatter = {
        backgroundColor: isNew ? '#DFF0D8' : '#F2F2F2',
        color: isNew ? '#000' : '#333'
    }
    return (

        <div id="hazkartya" style={hatter}>
            <div className="kiemelt">
                {title} ({location}) - Ár: {price} Forint, Jellemzők: {features.join(", ")}
            </div>
            <div>
                 {isNew ? "Ez egy új építésű ingatlan." : "Ez egy használt ingatlan."}
            </div>
        </div>



    )
}