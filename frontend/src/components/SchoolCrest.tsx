export default function SchoolCrest({
  src,
  alt = '',
  className = '',
  imageClassName = '',
}: {
  src?: string
  alt?: string
  className?: string
  imageClassName?: string
}) {
  return (
    <span className={`inline-grid flex-none place-items-center ${className}`}>
      {src && <img src={src} alt={alt} className={imageClassName} />}
    </span>
  )
}
