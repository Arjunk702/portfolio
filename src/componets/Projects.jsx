import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';


const Projects = () => {

    
    return (
        <div className="pb-4">
            <motion.h2 
                initial={{ opacity: 0, y: -50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 1 }}
                className="my-20 text-center text-4xl"
            >
                Projects
            </motion.h2>
            <div>
                {PROJECTS.map((project, index) => (
                    <motion.div 
                        key={index} 
                        initial={{ opacity: 0, y: 50 }} 
                        whileInView={{ opacity: 1, y: 0 }} 
                        viewport={{ once: true }} 
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="mb-8 flex flex-wrap lg:justify-center"
                    >
                        <div className="w-full lg:w-1/4">
                            <motion.img 
                                src={project.image} 
                                alt={project.title} 
                                width={250} 
                                height={250} 
                                className="mb-6 rounded"
                                initial={{ scale: 0.9, opacity: 0 }} 
                                whileInView={{ scale: 1, opacity: 1 }} 
                                transition={{ duration: 1 }}
                            />
                        </div>
                        <div className="w-full max-w-xl lg:w-3/4">
                            <motion.h3 
                                className="mb-2 font-semibold text-2xl"
                                initial={{ opacity: 0, x: -30 }} 
                                whileInView={{ opacity: 1, x: 0 }} 
                                transition={{ duration: 1 }}
                            >
                                {project.title}
                            </motion.h3>
                            <motion.p 
                                className="mb-4 text-stone-400"
                                initial={{ opacity: 0, x: 30 }} 
                                whileInView={{ opacity: 1, x: 0 }} 
                                transition={{ duration: 1 }}
                            >
                                {project.description}
                            </motion.p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Projects;
