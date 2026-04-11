import { useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { FaCrown, FaCheckCircle } from "react-icons/fa";

const plans = [
  {
    id: 1,
    name: "Weekly",
    price: "₹49",
    duration: "7 Days",
    description: "Perfect for short-term premium access.",
    features: [
      "Download songs",
      "Premium crown badge",
      "Access downloaded songs history",
      "Ad-free premium feel",
    ],
    popular: false,
  },
  {
    id: 2,
    name: "Monthly",
    price: "₹149",
    duration: "30 Days",
    description: "Best choice for regular listeners.",
    features: [
      "Download songs",
      "Premium crown badge",
      "Access downloaded songs history",
      "Ad-free premium feel",
    ],
    popular: true,
  },
  {
    id: 3,
    name: "Yearly",
    price: "₹999",
    duration: "365 Days",
    description: "Best value for long-term premium access.",
    features: [
      "Download songs",
      "Premium crown badge",
      "Access downloaded songs history",
      "Ad-free premium feel",
    ],
    popular: false,
  },
];

const Premium = () => {
  const navigate = useNavigate();

  const handleGetPremium = (plan) => {
    navigate("/user/payment", { state: { selectedPlan: plan } });
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="bg-gradient-to-r from-yellow-400/15 via-orange-400/10 to-amber-400/15 border border-yellow-400/10 rounded-3xl p-6 md:p-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-yellow-400/20 flex items-center justify-center">
              <FaCrown className="text-yellow-400 text-2xl" />
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-yellow-300">
                Premium Access
              </p>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                Choose Your Premium Plan
              </h1>
              <p className="text-gray-400 mt-2">
                Unlock downloads, premium badge, and more.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 border transition relative overflow-hidden ${
                plan.popular
                  ? "bg-gradient-to-br from-[#1b2233] to-[#151b29] border-yellow-400/30 shadow-[0_0_30px_rgba(250,204,21,0.08)]"
                  : "bg-[#121826] border-white/5"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h2 className="text-2xl font-bold">{plan.name}</h2>
                <p className="text-gray-400 mt-2">{plan.description}</p>
              </div>

              <div className="mb-6">
                <p className="text-4xl font-bold">{plan.price}</p>
                <p className="text-sm text-blue-300 mt-2">{plan.duration}</p>
              </div>

              <div className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <FaCheckCircle className="text-green-400 shrink-0" />
                    <p className="text-gray-200">{feature}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => handleGetPremium(plan)}
                className={`w-full py-3 rounded-xl font-semibold transition ${
                  plan.popular
                    ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-black hover:scale-[1.02]"
                    : "bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:scale-[1.02]"
                }`}
              >
                Get Premium
              </button>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Premium;