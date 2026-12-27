// Repeated petal outlines keep the edges sharp at every display size.
const repeat = (count, mark) =>
  Array.from({ length: count }, (_, i) => (
    <g key={i} transform={'rotate(' + (i * 360) / count + ')'}>
      {mark}
    </g>
  ));

export default function LotusHalo() {
  return (
    <svg
      className="lotus-halo"
      width="560"
      height="560"
      viewBox="-280 -280 560 560"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden="true"
    >
      <g className="halo-outer">
        <circle r="259" strokeWidth=".7" opacity=".6" />
        <circle r="249" strokeDasharray="1.6 6.55" strokeWidth="2" />
        {repeat(
          24,
          <g>
            <path d="M-24 -191 Q-25 -217 0 -245 Q25 -217 24 -191" />
            <path d="M-14 -193 Q-13 -217 0 -231 Q13 -217 14 -193 M0 -202V-219" />
            <circle cy="-198" r="3" />
            <path
              transform="rotate(7.5)"
              d="M0 -211Q-11 -227 0 -240Q11 -227 0 -211Z"
              fill="currentColor"
              opacity=".64"
            />
          </g>,
        )}
        {repeat(
          12,
          <g>
            <path d="M-7 -259 L0 -271 L7 -259 L0 -247Z" fill="#fff6e7" />
            <circle cy="-259" r="2.5" fill="#c6461d" stroke="none" />
          </g>,
        )}
      </g>
      <g className="halo-inner">
        <circle r="193" />
        <circle r="188" strokeWidth="2" />
        <circle r="167" />
        {repeat(
          48,
          <g>
            <path d="M-10 -167Q-10 -179 0 -184Q10 -179 10 -167" />
            <circle cy="-175" r="3" fill="currentColor" />
          </g>,
        )}
      </g>
    </svg>
  );
}
