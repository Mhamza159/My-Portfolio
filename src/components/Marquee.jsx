export const Marquee = ({ items, renderItem, className = "" }) => {
  return (
    <div className={`overflow-hidden group ${className}`}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] will-change-transform">
        <div className="flex items-center shrink-0">
          {items.map((item, idx) => renderItem(item, `a-${idx}`))}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((item, idx) => renderItem(item, `b-${idx}`))}
        </div>
      </div>
    </div>
  );
};
