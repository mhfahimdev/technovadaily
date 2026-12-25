export default function JoinFree({ className, label = "Join free" }: { className?: string; label?: string }) {
  return <a href="https://technovadaily.kit.com/signup" target="_blank" rel="noreferrer" className={className}>{label}</a>;
}
