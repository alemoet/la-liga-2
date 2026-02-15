import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

const CountUp: React.FC<{ value: number; className?: string }> = ({ value, className }) => {
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const displayValue = useTransform(spring, (current) => Math.round(current));
  const [hasRendered, setHasRendered] = useState(false);

  useEffect(() => {
    spring.set(value);
    setHasRendered(true);
  }, [value, spring]);

  if (!hasRendered) return <span className={className}>{value}</span>;

  return (
    <motion.span className={className}>
      {displayValue}
    </motion.span>
  );
};

export default CountUp;