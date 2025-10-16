import React, { useEffect, useRef } from "react";

type InViewProps = {
  onInView: () => void;
  children: React.ReactNode;
};

export const InView: React.FC<InViewProps> = ({ onInView, children }) => {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onInView();
          }
        });
      },
      {
        threshold: 0.5, // hiển thị >=50% mới tính là "seen"
      },
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [onInView]);

  return (
    <div ref={ref} className="m-0 inline p-0">
      {children}
    </div>
  );
};
