export default function MacbookFrame({ src, alt }) {
  return (
    <figure className="macbook">
      <div className="macbook-lid">
        <span className="macbook-camera" aria-hidden="true" />
        <img src={src} alt={alt} width="1280" height="720" loading="lazy" decoding="async" className="block aspect-video w-full rounded-[3px] object-cover" />
      </div>
      <div className="macbook-base" aria-hidden="true"><span className="macbook-notch" /></div>
    </figure>
  )
}
