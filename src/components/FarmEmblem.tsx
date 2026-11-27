export interface FarmEmblemProps {
  className?: string;
  variant?: 'seal' | 'compact';
}

export function FarmEmblem({className = 'w-28 h-28', variant = 'seal'}: FarmEmblemProps) {
  if (variant === 'compact') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Maluti Hoogland Poultry Crest"
      >
        <circle cx="32" cy="32" r="29" stroke="#1B4332" strokeWidth="2.5" />
        <circle cx="32" cy="32" r="24" stroke="#B87318" strokeWidth="1" strokeDasharray="2 2" />
        {/* Maluti sandstone ridge silhouette */}
        <path
          d="M12 40L21 29L28 34L38 22L52 40"
          stroke="#1B4332"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Stylized heritage rooster crest */}
        <path
          d="M27 33C27 26.5 31 22 35.5 22C37.5 22 39 23 39.5 24.5C41 24.8 42.5 26 42.5 27.5C42.5 28.5 41.2 29.2 40 29.4C39.2 33 36.5 36.5 32 37.5L35 42H26.5L28.5 37.5C27.5 36.3 27 34.8 27 33Z"
          fill="#1B4332"
        />
        {/* Comb */}
        <path
          d="M32.5 22C32.5 20.3 33.8 19 35.2 19C36 19 36.6 19.4 37 20C37.5 19.3 38.4 19 39.2 19.4C40 19.8 40.3 20.8 40 21.8"
          stroke="#B87318"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Base horizon line */}
        <path d="M14 45H50" stroke="#B87318" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Maluti Hoogland Poultry Official Agricultural Emblem"
    >
      {/* Outer agricultural seal ring */}
      <circle cx="120" cy="120" r="112" fill="#F7F7F4" stroke="#1B4332" strokeWidth="3.5" />
      <circle cx="120" cy="120" r="103" stroke="#B87318" strokeWidth="1.25" />
      <circle cx="120" cy="120" r="78" stroke="#1B4332" strokeWidth="1.5" />

      {/* Circular curved text paths */}
      <defs>
        <path id="emblemTopArc" d="M 36,120 A 84,84 0 1,1 204,120" />
        <path id="emblemBottomArc" d="M 204,120 A 84,84 0 1,1 36,120" />
      </defs>

      <text
        fill="#1B4332"
        fontSize="12.5"
        fontWeight="700"
        letterSpacing="3.2"
        fontFamily="Fraunces, Georgia, serif"
      >
        <textPath href="#emblemTopArc" startOffset="50%" textAnchor="middle">
          MALUTI HOOGLAND
        </textPath>
      </text>

      <text
        fill="#4A554E"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="2.8"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        <textPath href="#emblemBottomArc" startOffset="50%" textAnchor="middle">
          CLARENS · FREE STATE
        </textPath>
      </text>

      {/* Eastern Free State Sandstone Ridges */}
      <path
        d="M54 138L80 105L99 121L128 84L154 114L170 102L186 138"
        fill="#EFEFE9"
        stroke="#1B4332"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Sun disk behind Maluti crest */}
      <circle cx="152" cy="84" r="11" fill="#B87318" fillOpacity="0.22" stroke="#B87318" strokeWidth="1.5" />

      {/* Heritage Rooster Silhouette */}
      <path
        d="M93 136C91 124 96 112 105 106C109 103 114 98 117 92C119 88 124 86 128 88C130 89 131 92 131 94C134 94 137 96 137 99C137 101 134 103 131 104C131 109 129 116 124 123C120 129 113 134 106 136L112 151H96L100 138C97 138 94 137 93 136Z"
        fill="#1B4332"
      />
      {/* Tail feathers */}
      <path
        d="M95 123C83 119 76 111 75 103C82 105 88 110 94 116"
        stroke="#1B4332"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M92 128C81 127 74 122 71 115C78 117 85 120 91 124"
        stroke="#B87318"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Rooster Comb & Wattle */}
      <path
        d="M117 91C116 86 119 82 123 82C125 82 126 84 127 86C129 83 132 83 134 85C136 87 135 90 133 92"
        stroke="#B87318"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Highveld Maize / Wheat Sheaves Left & Right */}
      <path
        d="M66 154C75 162 88 166 104 166"
        stroke="#B87318"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M174 154C165 162 152 166 136 166"
        stroke="#B87318"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="120" cy="166" r="2.5" fill="#1B4332" />

      {/* Ground Horizon */}
      <path d="M56 144H184" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" />
      <text
        x="120"
        y="158"
        textAnchor="middle"
        fill="#1B4332"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="1.8"
        fontFamily="JetBrains Mono, monospace"
      >
        EST. 2011
      </text>
    </svg>
  );
}
