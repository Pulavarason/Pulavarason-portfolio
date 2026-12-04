export default function Words({ text }: { text: string }) {
  return (
    <span data-words>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((w, i) => (<span key={i}><span className="w"><span>{w}</span></span> </span>))}
      </span>
    </span>
  );
}
