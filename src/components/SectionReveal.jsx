import React from "react";
import { useInView } from "../hooks/useInView";

const SectionReveal = ({ as: Tag = "div", className = "", children, ...rest }) => {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default SectionReveal;
