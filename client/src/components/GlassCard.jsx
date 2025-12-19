import React from 'react';
import styles from './GlassCard.module.scss';
import classNames from 'classnames';

const GlassCard = ({ children, className, ...props }) => {
    return (
        <div className={classNames(styles.card, className)} {...props}>
            {children}
        </div>
    );
};

export default GlassCard;
