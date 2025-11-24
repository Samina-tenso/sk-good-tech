import React from "react";
type BackgroundProps = {
  lineColor: string;
  position?: string;
  patternId?: string;
};

const Background = ({ patternId, lineColor, position }: BackgroundProps) => {
  return (
    <div
      className={` ${position} inset-0 w-[100%] h-[100%] pointer-events-none bg-center z-0`}
    >
      <svg className="h-[100%] w-[100%] z-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* adjust width/height to the tile size you want */}
          <pattern
            id={patternId}
            patternUnits="userSpaceOnUse"
            width="40"
            height="40"
          >
            <g>
              <path
                d="M0 0H40M0 20H40M0 40H40M0 0V40M20 0V40M40 0V40"
                fill="none"
                stroke={lineColor}
                opacity="0.2"
                strokeWidth={1}
              />
            </g>
          </pattern>
        </defs>

        {/* fill the whole area with the repeating tile */}
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
};

export default Background;
