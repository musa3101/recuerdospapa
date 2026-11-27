import * as React from 'react';
import {
  HTMLMotionProps,
  MotionValue,
  Variants,
  motion,
  useScroll,
  useTransform,
} from 'framer-motion';

interface ContainerScrollContextValue {
  scrollYProgress: MotionValue<number>;
}

const SPRING_CONFIG = {
  type: 'spring' as const,
  stiffness: 100,
  damping: 16,
  mass: 0.75,
  restDelta: 0.005,
};

const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const ContainerScrollContext = React.createContext<
  ContainerScrollContextValue | undefined
>(undefined);

function useContainerScrollContext() {
  const context = React.useContext(ContainerScrollContext);
  if (!context) {
    throw new Error(
      'useContainerScrollContext must be used within a ContainerScroll Component'
    );
  }
  return context;
}

interface ContainerScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  scrollContainerRef?: React.RefObject<HTMLElement>;
}

export const ContainerScroll: React.FC<ContainerScrollProps> = ({
  children,
  className = '',
  style,
  scrollContainerRef,
  ...props
}) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    container: scrollContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <ContainerScrollContext.Provider value={{ scrollYProgress }}>
      <div
        ref={scrollRef}
        className={`ag-scroll-track ${className}`}
        style={{
          perspective: '1000px',
          perspectiveOrigin: 'center top',
          transformStyle: 'preserve-3d',
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    </ContainerScrollContext.Provider>
  );
};
ContainerScroll.displayName = 'ContainerScroll';

export const ContainerSticky: React.FC<
  React.HTMLAttributes<HTMLDivElement>
> = ({ className = '', style, ...props }) => {
  return (
    <div
      className={`ag-sticky-viewport ${className}`}
      style={{
        perspective: '1000px',
        perspectiveOrigin: 'center top',
        transformStyle: 'preserve-3d',
        transformOrigin: '50% 50%',
        ...style,
      }}
      {...props}
    />
  );
};
ContainerSticky.displayName = 'ContainerSticky';

interface GalleryContainerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export const GalleryContainer: React.FC<
  GalleryContainerProps & HTMLMotionProps<'div'>
> = ({ children, className = '', style, ...props }) => {
  const { scrollYProgress } = useContainerScrollContext();
  const rotateX = useTransform(scrollYProgress, [0, 0.5], [75, 0]);
  const scale = useTransform(scrollYProgress, [0.5, 0.9], [1.2, 1]);

  return (
    <motion.div
      className={`ag-grid-stage ${className}`}
      style={{
        rotateX,
        scale,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        ...style,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
};
GalleryContainer.displayName = 'GalleryContainer';

export const GalleryCol: React.FC<
  HTMLMotionProps<'div'> & { yRange?: string[] }
> = ({ className = '', style, yRange = ['0%', '-10%'], ...props }) => {
  const { scrollYProgress } = useContainerScrollContext();
  const y = useTransform(scrollYProgress, [0.5, 1], yRange);

  return (
    <motion.div
      className={`ag-column ${className}`}
      style={{
        y,
        ...style,
      }}
      {...props}
    />
  );
};
GalleryCol.displayName = 'GalleryCol';

export const ContainerStagger = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<'div'>
>(({ className = '', viewport, transition, ...props }, ref) => {
  return (
    <motion.div
      className={`ag-stagger-header ${className}`}
      ref={ref}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2, ...viewport }}
      transition={{
        staggerChildren: transition?.staggerChildren ?? 0.14,
        ...transition,
      }}
      {...props}
    />
  );
});
ContainerStagger.displayName = 'ContainerStagger';

export const ContainerAnimated = React.forwardRef<
  HTMLDivElement,
  HTMLMotionProps<'div'>
>(({ className = '', transition, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      className={className}
      variants={revealVariants}
      transition={transition ?? SPRING_CONFIG}
      {...props}
    />
  );
});
ContainerAnimated.displayName = 'ContainerAnimated';
