import { motion } from "framer-motion";
import { SKILLS } from "../constants";

const Skills = () => {
    return (
        <div className="pb-4">
            <motion.h2
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="my-20 text-center text-4xl"
            >
                Skills
            </motion.h2>
            <div>
                {SKILLS.map((skill, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="mb-8 flex flex-wrap lg:justify-center"
                    >
                        <div className="w-full lg:w-1/4">
                            <motion.h3
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1 }}
                                className="mb-2 font-semibold text-2xl"
                            >
                                {skill.skill}
                            </motion.h3>
                        </div>
                        <div className="w-full max-w-xl lg:w-3/4">
                            <motion.p
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1 }}
                                className="mb-4 text-stone-400"
                            >
                                {skill.description}
                            </motion.p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Skills;
