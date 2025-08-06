import ProfilePic from '../assets/hero-img-removebg-preview.png';
import { motion, stagger } from 'framer-motion';

const containerVariants ={
    hidden:{opacity:0, x:-100},
    visible:{
        opacity:1,
        x:0,
        transition:{
            duration:0.5,
            staggerChildren:0.5
        }
    }
}
const childVariants={
    hidden:{opacity:0, x:-100},
    visible:{opacity:1, x:0, transition:{duration:0.5}} 
}
const Hero = () =>{
    return(
        <div className="pb-4 lg:mb-36">
            <div className="flex flex-wrap lg:flex-row-reverse">
                <div className="w-full lg:w-1/2">
                <div className="flex justify-center lg:p-8">
                    <motion.img src={ProfilePic} alt="Arjun" className="border border-stone-900 rounded-3xl " 
                    width={650}
                    height={650}
                    initial={{x:100,opacity:0}}
                    animate={{x:0,opacity:1}}
                    transition={{duration:1,delay:1.5}}/>
                </div>
                </div>
                <div className="w-full lg:w-1/2">
                    <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}

                        className="flex flex-col items-center lg:items-start mt-10">
                        <motion.h2
                        variants={childVariants}
                         className='pb-2 text-4xl tracking-tighter lg:text-8xl '> Arjun k</motion.h2>
                        <motion.span 
                        variants={childVariants}
                        className='bg-gradient-to-r from-stone-300 to-stone-600 bg-clip-text text-3xl tracking-tight text-transparent '> Full Stack Devolper</motion.span>
                        <motion.p 
                        variants={childVariants}
                        className='my-2 max-w-lg py-6 text-xl loading-relaxed tracking-tighter'> As a passionate and driven Full Stack Developer, I specialize in crafting dynamic, user-friendly web applications. With a solid foundation in front-end technologies like HTML, CSS, and JavaScript, coupled with experience in frameworks such as React.js, I create seamless and engaging user interfaces. My back-end skills include working with Node.js, Express.js, and databases like MongoDB, enabling me to build robust and scalable server-side applications.

                      </motion.p>
                    </motion.div>
                </div>

            </div>

        </div>
    )
}
export default Hero;