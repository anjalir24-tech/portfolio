import { ticker } from "@/content/ticker";

function Track({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="ticker-copy" aria-hidden={hidden || undefined}>
      {ticker.items.map((item) => (
        <li key={item}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4Z" />
          </svg>
          {item}
        </li>
      ))}
      {Array.from({ length: 3 }, (_, copy) =>
        ticker.items.map((item) => (
          <li className="ticker-repeat" key={`${copy}-${item}`} aria-hidden="true">
            <svg viewBox="0 0 12 12">
              <path d="M6 0 7.4 4.6 12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4Z" />
            </svg>
            {item}
          </li>
        )),
      )}
    </ul>
  );
}

export function TickerSection() {
  return (
    <div className="ticker-mask">
      <div className="ticker-track">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
