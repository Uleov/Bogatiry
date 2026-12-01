interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Минималистичный богатырский щит с технологичной монограммой «Б» */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Контур щита */}
        <path
          d="M18 2.5L31 7.2V16.8C31 25.1 25.5 30.8 18 33.5C10.5 30.8 5 25.1 5 16.8V7.2L18 2.5Z"
          fill={inverted ? '#1E2F4D' : '#1D3557'}
          stroke={inverted ? '#F59E0B' : '#1D3557'}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {/* Геометрическая буква «Б» внутри щита */}
        <path
          d="M12.5 10.5H23V13.6H16V16.6H20.4C22.9 16.6 24.5 18 24.5 20.4C24.5 22.9 22.8 24.5 20.2 24.5H12.5V10.5ZM16 19.4V21.6H19.7C20.7 21.6 21.2 21.1 21.2 20.5C21.2 19.8 20.7 19.4 19.7 19.4H16Z"
          fill="#FFFFFF"
        />
        {/* Янтарный технологичный акцент на верхней перекладине «Б» */}
        <rect x="20.2" y="10.5" width="3.3" height="3.1" rx="0.6" fill={inverted ? '#F59E0B' : '#D97706'} />
      </svg>

      <span
        className={`text-[19px] font-semibold tracking-[-0.02em] leading-none ${
          inverted ? 'text-white' : 'text-[#141923]'
        }`}
      >
        Богатыри <span className={inverted ? 'text-[#F59E0B]' : 'text-[#D97706]'}>в IT</span>
      </span>
    </span>
  );
}
