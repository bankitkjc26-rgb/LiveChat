export default function NotificationMessage({ text }: { text: string }) {
  return <div className="inline-block rounded-full bg-neutral-100 px-3 py-1 text-neutral-600">{text}</div>;
}
