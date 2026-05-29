export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-indigo-600">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to transform how your team works?
        </h2>
        <p className="mt-4 text-lg text-indigo-200 max-w-2xl mx-auto">
          Join over 10,000 teams already using FlowBoard to ship better
          products, faster.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-3.5 text-base font-medium text-indigo-600 bg-white rounded-xl hover:bg-indigo-50 transition-all">
            Start Your Free Trial
          </button>
          <button className="w-full sm:w-auto px-8 py-3.5 text-base font-medium text-white border border-indigo-400 rounded-xl hover:bg-indigo-500 transition-all">
            Schedule a Demo
          </button>
        </div>
      </div>
    </section>
  );
}
