import React from 'react';
import './Skeletons.css';

const SkeletonRow = ({ title }) => (
  <div className="skeleton-row">
    {title && <div className="skeleton skeleton-row__title" />}
    <div className="skeleton-row__track">
      {Array.from({ length: 7 }).map((_, i) => (
        <div key={i} className="skeleton skeleton-row__card" />
      ))}
    </div>
  </div>
);

export default SkeletonRow;
