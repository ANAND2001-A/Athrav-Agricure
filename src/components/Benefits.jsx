const benefits = [
    "Trusted Brand",
    "High ROI",
    "Marketing Support",
    "Training & Setup",
  ];
  
  const Benefits = () => {
    return (
      <section className="py-16">
        <h2 className="text-center text-3xl font-bold mb-10">
          Why Choose Us
        </h2>
  
        <div className="grid md:grid-cols-4 gap-6 px-6">
          {benefits.map((item, index) => (
            <div key={index} className="p-6 shadow rounded-lg text-center">
              <p className="font-semibold">{item}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default Benefits;