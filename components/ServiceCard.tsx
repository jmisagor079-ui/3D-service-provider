
import React from 'react';
import { motion } from 'framer-motion';
import { ServiceItem } from '../types';
import { getIcon } from '../constants';

interface Props {
  service: ServiceItem;
  index: number;
}

const ServiceCard: React.FC<Props> = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
      className="glass-card p-6 rounded-2xl flex flex-col h-full group"
    >
      <div className="mb-4 bg-white/5 w-12 h-12 rounded-lg flex items-center justify-center border border-white/10 group-hover:neon-border transition-all">
        {getIcon(service.icon)}
      </div>
      <h3 className="text-xl font-bold mb-2 font-orbitron text-white group-hover:text-blue-400 transition-colors">
        {service.title}
      </h3>
      <p className="text-gray-400 text-sm mb-6 flex-grow">
        {service.description}
      </p>
      <ul className="space-y-2 mb-6">
        {service.features.map((feature, i) => (
          <li key={i} className="text-xs text-gray-500 flex items-center">
            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
            {feature}
          </li>
        ))}
      </ul>
      <button className="mt-auto py-2 px-4 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 hover:bg-blue-600 hover:text-white transition-all text-sm font-semibold uppercase tracking-wider">
        Learn More
      </button>
    </motion.div>
  );
};

export default ServiceCard;
