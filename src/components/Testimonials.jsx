const testimonials = [
  {
    name: "Ayesha R.",
    role: "Customer",
    text: "The prescription upload process was very smooth and the delivery was fast.",
  },
  {
    name: "Dr. Salman K.",
    role: "Pharmacist",
    text: "A clean platform like this helps customers find what they need quickly and safely.",
  },
  {
    name: "M. Hasan",
    role: "Regular Buyer",
    text: "I liked the simple layout and the clear support options on the homepage.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="text-2xl font-bold text-slate-900">Testimonials</h3>
        <p className="mt-2 text-slate-600">
          Feedback from customers and pharmacy users.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-6"
            >
              <p className="text-slate-700">“{item.text}”</p>
              <div className="mt-5">
                <p className="font-semibold text-slate-900">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
