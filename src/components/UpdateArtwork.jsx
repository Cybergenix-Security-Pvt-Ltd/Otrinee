export default function UpdateArtwork({ visual }) {
  const symbol = visual === 'network' ? '⌖' : visual === 'media' ? '↗' : visual === 'patents' ? '✳' : visual === 'research' ? '⌘' : 'O'

  return (
    <div className={`update-art update-art-${visual}`} aria-hidden="true">
      <span className="update-art-orbit orbit-a" />
      <span className="update-art-orbit orbit-b" />
      <span className="update-art-symbol">{symbol}</span>
      <span className="update-art-caption">OTRINEE · INNOVATION</span>
    </div>
  )
}
