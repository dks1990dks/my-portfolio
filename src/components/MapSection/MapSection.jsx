function MapSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="glass p-6 rounded-3xl">

          <iframe
            title="map"
            className="w-full h-96 rounded-2xl"
            src="https://maps.google.com/maps?q=Surat&t=&z=13&ie=UTF8&iwloc=&output=embed"
          />

        </div>

      </div>
    </section>
  );
}

export default MapSection;