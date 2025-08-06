import { RiReactjsFill } from "react-icons/ri";
import { RiNodejsFill } from "react-icons/ri";
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
    initial: { y: -10 },
    animate: {
        y: [10, -10],
        transition: {
            ease: "linear",
            duration: duration,
            repeat: Infinity,
            repeatType: "reverse",
        },
    },
});

const Technologies = () => {
    const duration = 2.5;

    return (
        <div className="pb-24">
            <motion.h2
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: -100 }}
                transition={{ duration: 1.5 }}
                className="my-20 text-center text-4xl"
            >
                Technologies
            </motion.h2>
            <motion.div
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -100 }}
                transition={{ duration: 1.5 }}
                className="flex flex-wrap items-center justify-center gap-4"
            >
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={iconVariants(duration)}
                    className="p-4"
                >
                    <RiReactjsFill className="text-7xl text-cyan-400" />
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={iconVariants(duration)}
                    className="p-4"
                >
                    <RiNodejsFill className="text-7xl text-green-500" />
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={iconVariants(duration)}
                    className="p-4"
                >
                    <SiMongodb className="text-7xl text-cyan-600" />
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={iconVariants(duration)}
                    className="p-4"
                >
                    <SiExpress className="text-7xl text-gray-500" />
                </motion.div>
                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={iconVariants(duration)}
                    className="p-4"
                >
                    <RiTailwindCssFill className="text-7xl text-cyan-300" />
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Technologies;
