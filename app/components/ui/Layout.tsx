import React from "react";

interface ContainerProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

/**
 * Centered container with max-width and consistent horizontal padding.
 */
export const Container = ({ children, className = "", id }: ContainerProps) => {
    return (
        <div id={id} className={`mx-auto w-full max-w-[1440px] px-6 md:px-12 lg:px-24 ${className}`}>
            {children}
        </div>
    );
};

interface GridProps {
    children: React.ReactNode;
    className?: string;
}

/**
 * Responsive CSS Grid wrapper.
 * Mobile: 4 cols | Tablet: 8 cols | Desktop: 12 cols
 */
export const Grid = ({ children, className = "" }: GridProps) => {
    return (
        <div className={`grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-x-4 md:gap-x-6 lg:gap-x-8 gap-y-8 ${className}`}>
            {children}
        </div>
    );
};
