import React from 'react';
import './Skeletons.css';

const SkeletonHero = () => (
  <div className="skeleton-hero">
    <div className="skeleton-hero__content">
      <div className="skeleton skeleton-hero__genres" />
      <div className="skeleton skeleton-hero__title" />
      <div className="skeleton skeleton-hero__title skeleton-hero__title--short" />
      <div className="skeleton skeleton-hero__meta" />
      <div className="skeleton skeleton-hero__desc" />
      <div className="skeleton skeleton-hero__desc skeleton-hero__desc--short" />
      <div className="skeleton-hero__buttons">
        <div className="skeleton skeleton-hero__btn" />
        <div className="skeleton skeleton-hero__btn skeleton-hero__btn--wide" />
        <div className="skeleton skeleton-hero__btn skeleton-hero__btn--circle" />
      </div>
    </div>
  </div>
);

export default SkeletonHero;
