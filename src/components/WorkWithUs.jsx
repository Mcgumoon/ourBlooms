import { motion } from "framer-motion"
import { Link } from "react-router-dom"

const WorkWithUs = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.5, ease: 'easeIn' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className='w-full h-screen bg-white flex flex-col justify-center items-center'
        >
            <h4 className='uppercase font-semibold text-gray-600'>Work with us</h4>
            <h2 className='font-dancing font-extrabold  text-4xl md:text-5xl text-center py-24 px-6'>Discover how we can add a touch of natural beauty <br /> to your next event</h2>
            <button className='relative rounded-md bg-red-400 w-[100px] h-10 flex justify-center items-center mt-5 hover:bg-red-300 transition-colors duration-300'>
                <Link to="/about">
                    <p className='no-underline text-bold text-white'>About Us</p>
                </Link>
            </button>
        </motion.div>
    )
}

export default WorkWithUs
