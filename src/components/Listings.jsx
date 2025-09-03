import ListingServices from './ListingServices';
import bloosoms from '../images/bloosoms.jpg';
import Cards from './Cards';
import { motion } from 'framer-motion';
import WorkWithUs from './WorkWithUs';


const Listings = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.6, ease: 'easeIn' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            className='flex flex-col items-center justify-center p-4 bg-white'
        >
            <ListingServices />

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                transition={{ duration: 0.5, ease: 'easeIn' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className='w-full flex flex-col place-items-center m-20'
            >
                <Cards image={bloosoms} alt='Cherry Bloosoms' className='w-full h-[700px] rounded-3xl max-md:h-96' />
            </motion.div>

            <WorkWithUs />
        </motion.div>
    )
}

export default Listings
