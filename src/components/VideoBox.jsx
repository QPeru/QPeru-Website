export default function VideoBox() {
  return (
    <section className="videobox">
      <video
        src="/videos/paisajes/places.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
    </section>
  );
}