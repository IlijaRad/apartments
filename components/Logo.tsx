export default function Logo() {
  return (
    <svg
      role="img"
      aria-label="Green Leaf Studio Apartments"
      viewBox="22 0 194 56"
      className="h-auto w-[180px] max-w-full lg:w-[202px]"
    >
      <image href="/leaf.svg" x="23" y="11.5" width="24" height="38" />
      <text
        x="55"
        y="33"
        fill="#25282a"
        fontSize="28"
        fontWeight="500"
        letterSpacing="-.8"
      >
        Green Leaf
      </text>
      <text
        x="57"
        y="49"
        fill="#454a4e"
        fontSize="9"
        fontWeight="600"
        letterSpacing="2.7"
      >
        STUDIO APARTMENTS
      </text>
    </svg>
  );
}
