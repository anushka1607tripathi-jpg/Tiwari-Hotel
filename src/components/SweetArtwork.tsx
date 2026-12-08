import React from 'react';
import { SweetVisualKey } from '../data/sweets';

interface SweetArtworkProps {
  visualKey: SweetVisualKey;
  name: string;
}

export const SweetArtwork: React.FC<SweetArtworkProps> = ({ visualKey, name }) => {
  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden bg-[#F8F1E5] flex items-center justify-center"
      role="img"
      aria-label={`${name} traditional Indian mithai illustration`}
    >
      {/* Subtle neutral backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-80"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(248,241,229,0.95) 0%, rgba(213,193,165,0.45) 75%, rgba(216,227,208,0.28) 100%)',
        }}
      />

      <svg
        viewBox="0 0 280 210"
        className="relative w-full h-full max-w-[260px] max-h-[195px] drop-shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative silver/brass serving platter base */}
        <ellipse cx="140" cy="154" rx="102" ry="26" fill="#E5C158" fillOpacity="0.28" />
        <ellipse cx="140" cy="148" rx="96" ry="23" fill="#FFFDF7" stroke="#D97706" strokeOpacity="0.45" strokeWidth="1.5" />
        <ellipse cx="140" cy="147" rx="84" ry="18" stroke="#B45309" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" />

        {visualKey === 'kaju-burfi' && (
          <g>
            {/* Diamond Kaju Katli pieces with silver varq */}
            <polygon points="105,112 142,92 178,112 142,132" fill="#F3EFE0" stroke="#D6CCB5" strokeWidth="1.2" />
            <polygon points="116,112 142,98 166,112 142,125" fill="#E5E7EB" fillOpacity="0.7" />
            <polygon points="75,130 112,110 148,130 112,150" fill="#F7F3E6" stroke="#D6CCB5" strokeWidth="1.2" />
            <polygon points="88,130 112,116 135,130 112,143" fill="#D1D5DB" fillOpacity="0.65" />
            <polygon points="134,132 171,112 208,132 171,152" fill="#EFE9D5" stroke="#D6CCB5" strokeWidth="1.2" />
            <polygon points="146,132 171,119 194,132 171,145" fill="#E5E7EB" fillOpacity="0.7" />
            <path d="M138 106 C142 103, 146 105, 148 108" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {visualKey === 'motichoor-laddu' && (
          <g>
            {/* Three saffron Motichoor Boondi Laddus */}
            <circle cx="102" cy="132" r="24" fill="#EA580C" />
            <circle cx="102" cy="132" r="24" fill="url(#boondiGrad)" />
            <circle cx="176" cy="132" r="24" fill="#EA580C" />
            <circle cx="176" cy="132" r="24" fill="url(#boondiGrad)" />
            <circle cx="140" cy="108" r="27" fill="#F59E0B" />
            <circle cx="140" cy="108" r="27" fill="url(#boondiTopGrad)" />
            {/* Tiny boondi pearls & melon seeds */}
            <g fill="#FEF3C7">
              <ellipse cx="132" cy="101" rx="2.5" ry="1.3" transform="rotate(-25 132 101)" />
              <ellipse cx="149" cy="106" rx="2.5" ry="1.3" transform="rotate(20 149 106)" />
              <ellipse cx="139" cy="118" rx="2.5" ry="1.3" transform="rotate(-10 139 118)" />
              <ellipse cx="97" cy="127" rx="2.2" ry="1.2" transform="rotate(15 97 127)" />
              <ellipse cx="178" cy="128" rx="2.2" ry="1.2" transform="rotate(-20 178 128)" />
            </g>
            {/* Pistachio crown */}
            <ellipse cx="140" cy="83" rx="5" ry="3" fill="#4D7C0F" />
          </g>
        )}

        {visualKey === 'magaj-laddu' && (
          <g>
            {/* Golden Besan / Magaj Laddus */}
            <circle cx="104" cy="134" r="23" fill="#CA8A04" />
            <circle cx="104" cy="131" r="21" fill="#EAB308" />
            <circle cx="174" cy="134" r="23" fill="#CA8A04" />
            <circle cx="174" cy="131" r="21" fill="#EAB308" />
            <circle cx="140" cy="110" r="26" fill="#D97706" />
            <circle cx="140" cy="107" r="24" fill="#FACC15" />
            {/* Almond & magaj seeds */}
            <ellipse cx="133" cy="98" rx="4" ry="2.2" fill="#FEF9C3" transform="rotate(-18 133 98)" />
            <ellipse cx="148" cy="104" rx="4" ry="2.2" fill="#FEF9C3" transform="rotate(24 148 104)" />
            <ellipse cx="138" cy="116" rx="4" ry="2.2" fill="#FEF9C3" transform="rotate(-8 138 116)" />
            <circle cx="140" cy="85" r="3.5" fill="#78350F" />
          </g>
        )}

        {visualKey === 'kala-jamun' && (
          <g>
            {/* Dark caramelized syrup-glazed Kala Jamuns */}
            <ellipse cx="140" cy="144" rx="68" ry="13" fill="#B45309" fillOpacity="0.22" />
            <circle cx="103" cy="131" r="22" fill="#3B170E" />
            <ellipse cx="96" cy="123" rx="6" ry="3.5" fill="#7C2D12" fillOpacity="0.65" transform="rotate(-25 96 123)" />
            <circle cx="177" cy="131" r="22" fill="#3B170E" />
            <ellipse cx="170" cy="123" rx="6" ry="3.5" fill="#7C2D12" fillOpacity="0.65" transform="rotate(-25 170 123)" />
            <circle cx="140" cy="111" r="25" fill="#2A0F08" />
            <ellipse cx="132" cy="100" rx="8" ry="4" fill="#9A3412" fillOpacity="0.6" transform="rotate(-25 132 100)" />
            {/* Pistachio flecks */}
            <ellipse cx="143" cy="91" rx="4.5" ry="2.5" fill="#65A30D" />
            <ellipse cx="105" cy="116" rx="3.5" ry="2" fill="#65A30D" />
            <ellipse cx="175" cy="116" rx="3.5" ry="2" fill="#65A30D" />
          </g>
        )}

        {visualKey === 'milk-cake' && (
          <g>
            {/* Layered Milk Cake / Alwar Kalakand blocks */}
            <rect x="78" y="106" width="56" height="36" rx="4" fill="#FDE68A" stroke="#D97706" strokeOpacity="0.35" />
            <rect x="78" y="117" width="56" height="14" fill="#92400E" fillOpacity="0.55" />
            <rect x="144" y="108" width="56" height="36" rx="4" fill="#FDE68A" stroke="#D97706" strokeOpacity="0.35" />
            <rect x="144" y="119" width="56" height="14" fill="#92400E" fillOpacity="0.55" />
            <rect x="110" y="84" width="60" height="38" rx="4" fill="#FEF3C7" stroke="#D97706" strokeOpacity="0.4" />
            <rect x="110" y="96" width="60" height="15" fill="#78350F" fillOpacity="0.62" />
            {/* Grainy texture dots */}
            <circle cx="125" cy="90" r="1.2" fill="#B45309" fillOpacity="0.45" />
            <circle cx="152" cy="91" r="1.2" fill="#B45309" fillOpacity="0.45" />
            <circle cx="140" cy="116" r="1.2" fill="#B45309" fillOpacity="0.45" />
          </g>
        )}

        {visualKey === 'mawa-peda' && (
          <g>
            {/* Creamy embossed Mawa Pedas with saffron */}
            <ellipse cx="102" cy="133" rx="23" ry="15" fill="#F3E2B3" stroke="#D4B475" />
            <ellipse cx="102" cy="130" rx="10" ry="5" fill="#E6CF96" />
            <circle cx="102" cy="130" r="2.2" fill="#D97706" />

            <ellipse cx="178" cy="133" rx="23" ry="15" fill="#F3E2B3" stroke="#D4B475" />
            <ellipse cx="178" cy="130" rx="10" ry="5" fill="#E6CF96" />
            <circle cx="178" cy="130" r="2.2" fill="#D97706" />

            <ellipse cx="140" cy="112" rx="26" ry="17" fill="#F7E8C1" stroke="#D4B475" />
            <ellipse cx="140" cy="109" rx="11" ry="6" fill="#E6CF96" />
            <path d="M137 109 Q140 105 144 109" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="140" cy="107" rx="3" ry="1.8" fill="#65A30D" />
          </g>
        )}

        {visualKey === 'mawa-roll' && (
          <g>
            {/* Coiled Mawa Rolls with green pista heart */}
            <g transform="translate(86, 110)">
              <rect x="0" y="10" width="44" height="30" rx="14" fill="#F6E7C8" stroke="#D4B475" />
              <ellipse cx="22" cy="25" rx="16" ry="11" fill="#FDF6E2" stroke="#D97706" strokeOpacity="0.4" />
              <circle cx="22" cy="25" r="6" fill="#65A30D" fillOpacity="0.85" />
            </g>
            <g transform="translate(150, 110)">
              <rect x="0" y="10" width="44" height="30" rx="14" fill="#F6E7C8" stroke="#D4B475" />
              <ellipse cx="22" cy="25" rx="16" ry="11" fill="#FDF6E2" stroke="#D97706" strokeOpacity="0.4" />
              <circle cx="22" cy="25" r="6" fill="#65A30D" fillOpacity="0.85" />
            </g>
            <g transform="translate(116, 86)">
              <rect x="0" y="8" width="48" height="32" rx="15" fill="#FAF0D7" stroke="#D4B475" />
              <ellipse cx="24" cy="24" rx="18" ry="12" fill="#FFFDF7" stroke="#D97706" strokeOpacity="0.45" />
              <circle cx="24" cy="24" r="7" fill="#65A30D" />
              <circle cx="24" cy="24" r="2.5" fill="#D97706" />
            </g>
          </g>
        )}

        {visualKey === 'badam-barfi' && (
          <g>
            {/* Almond-topped creamy saffron Badam Barfi squares */}
            <rect x="82" y="112" width="52" height="34" rx="4" fill="#FDE68A" stroke="#D97706" strokeOpacity="0.4" />
            <rect x="146" y="112" width="52" height="34" rx="4" fill="#FCD34D" stroke="#D97706" strokeOpacity="0.4" />
            <rect x="114" y="88" width="54" height="36" rx="4" fill="#FEF08A" stroke="#B45309" strokeOpacity="0.38" />
            {/* Slivered almonds */}
            <ellipse cx="141" cy="102" rx="8" ry="4" fill="#92400E" />
            <ellipse cx="141" cy="102" rx="6" ry="2.6" fill="#FDE68A" />
            <ellipse cx="108" cy="126" rx="7" ry="3.5" fill="#92400E" />
            <ellipse cx="172" cy="126" rx="7" ry="3.5" fill="#92400E" />
          </g>
        )}

        {visualKey === 'gujiya-mava-barfi' && (
          <g>
            {/* Festive crescent-accented Gujiya Mava Barfi */}
            <path d="M84 136 C84 114, 134 114, 134 136 Z" fill="#F5D08A" stroke="#B45309" strokeOpacity="0.45" />
            <path d="M146 136 C146 114, 196 114, 196 136 Z" fill="#F5D08A" stroke="#B45309" strokeOpacity="0.45" />
            <path d="M110 116 C110 88, 170 88, 170 116 Z" fill="#FBE1A6" stroke="#B45309" strokeWidth="1.2" />
            <path d="M114 115 C124 108, 156 108, 166 115" stroke="#D97706" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="140" cy="99" r="3" fill="#65A30D" />
            <circle cx="132" cy="103" r="2" fill="#D97706" />
          </g>
        )}

        {visualKey === 'khoya-burfi' && (
          <g>
            {/* Classic white-ivory Khoya Burfi squares with silver varq & almond */}
            <rect x="82" y="114" width="52" height="32" rx="3" fill="#FFFDF5" stroke="#D6CCB5" />
            <rect x="146" y="114" width="52" height="32" rx="3" fill="#FAF5E6" stroke="#D6CCB5" />
            <rect x="112" y="90" width="56" height="35" rx="3" fill="#FFFFFF" stroke="#D6CCB5" />
            <rect x="120" y="95" width="40" height="14" fill="#E5E7EB" fillOpacity="0.65" />
            <ellipse cx="140" cy="102" rx="4.5" ry="2.5" fill="#65A30D" />
            <ellipse cx="108" cy="124" rx="4" ry="2.2" fill="#92400E" />
            <ellipse cx="172" cy="124" rx="4" ry="2.2" fill="#92400E" />
          </g>
        )}

        {visualKey === 'khoya-pista-burfi' && (
          <g>
            {/* Creamy Khoya Pista Burfi heavily studded with green pistachios */}
            <rect x="82" y="114" width="52" height="32" rx="3" fill="#F3F7E8" stroke="#A3B18A" />
            <rect x="146" y="114" width="52" height="32" rx="3" fill="#ECF3DC" stroke="#A3B18A" />
            <rect x="112" y="90" width="56" height="35" rx="3" fill="#F9FBF2" stroke="#84A98C" />
            {/* Generous pistachio slices */}
            <g fill="#4D7C0F">
              <ellipse cx="126" cy="100" rx="4" ry="2.2" transform="rotate(-15 126 100)" />
              <ellipse cx="142" cy="98" rx="4.5" ry="2.2" transform="rotate(20 142 98)" />
              <ellipse cx="155" cy="104" rx="4" ry="2" transform="rotate(-25 155 104)" />
              <ellipse cx="133" cy="110" rx="3.5" ry="2" transform="rotate(10 133 110)" />
              <ellipse cx="104" cy="124" rx="4" ry="2" />
              <ellipse cx="174" cy="124" rx="4" ry="2" />
            </g>
          </g>
        )}

        <defs>
          <radialGradient id="boondiGrad" cx="0.35" cy="0.35" r="0.7">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.9" />
          </radialGradient>
          <radialGradient id="boondiTopGrad" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0.88" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};
