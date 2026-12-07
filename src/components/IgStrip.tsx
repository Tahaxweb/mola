import Image from "next/image";

export function IgStrip() {
  const row = [1, 2, 3, 4, 5, 6];
  return (
    <div className="ig">
      <div className="ig-track">
        {[...row, ...row].map((n, k) => (
          <div className="ig-item" key={k}><Image src={`/img/g/ig-${n}.png`} alt="MOLA topluluk fotoğrafı" width={420} height={420} /></div>
        ))}
      </div>
    </div>
  );
}
