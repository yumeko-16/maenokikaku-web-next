export function Seiran496Points() {
  return (
    <ul>
      {POINTS.map((point, index) => (
        <li
          key={point}
          className="flex items-center gap-[22] border-be border-(--sub-light) py-[15] leading-[2] font-medium first-of-type:border-t first-of-type:border-(--sub-light)"
        >
          <span className="font-(family-name:--font-en) text-[calc(var(--body)*1.15)] text-(--accent)">
            {String(index + 1).padStart(2, '0')}
          </span>
          <p className="font-(family-name:--font-gothic) text-[calc(var(--body)*0.875)]">
            {point}
          </p>
        </li>
      ))}
    </ul>
  );
}

const POINTS = [
  '寺院管理ソフトの決定版',
  '檀家・会計管理を連動',
  '豊富な帳票で業務効率化',
  '安心の保守機能',
  '寺院内LANで信徒検索',
];
