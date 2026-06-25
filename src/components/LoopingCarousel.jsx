import flowerImage from '../images/pinkbouquet.jpg';
import flower2Image from '../images/bouquet.jpg';
import flower3Image from '../images/flowerbouquet.jpg';
import flower4Image from '../images/pinktulips.jpg';
import flower5Image from '../images/whiteflower.jpg';
import Cards from './Cards';

const flower = [
    { src: flowerImage, alt: "Pink Flower arrangement" },
    { src: flower2Image, alt: "Flower bouquet" },
    { src: flower3Image, alt: "Flower bouquet" },
    { src: flower4Image, alt: "Pink tulips" },
    { src: flower5Image, alt: "White flower" }
]

const LoopingCarousel = () => {
    return (
        <div className='relative w-full overflow-x-hidden justify-around'>
            <div className='inline-flex animate-slide' id='container'>
                <ul className='flex gap-4 justify-between'>
                    {[...flower,...flower].map((item, index) => (
                        <li className='w-64' key={`a-${index}`} aria-hidden={index >= flower.length ? 'true' : 'false'}>
                            <Cards image={item.src} alt={item.alt} className=''/>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

    )
}

export default LoopingCarousel