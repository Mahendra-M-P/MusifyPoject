import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import { FaCreditCard, FaLock, FaCheckCircle, FaCrown } from "react-icons/fa";
import Confetti from "react-confetti";
import songService from "../../services/songService";

const Payment = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = useMemo(() => {
    return (
      location.state?.selectedPlan || {
        id: 2,
        name: "Monthly",
        price: "₹149",
        duration: "30 Days",
      }
    );
  }, [location.state]);

  const [formData, setFormData] = useState({
    cardNumber: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const today = new Date();

  const getPlanDays = () => {
    if (selectedPlan.name === "Weekly") return 7;
    if (selectedPlan.name === "Monthly") return 30;
    return 365;
  };

  const getExpiryDateObject = () => {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + getPlanDays());
    return expiry;
  };

  const getExpiryDateText = () => {
    return getExpiryDateObject().toLocaleDateString("en-IN");
  };

  const transactionId = `MUSIFY-${Date.now()}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cardNumber") {
      const onlyDigits = value.replace(/\D/g, "").slice(0, 16);
      setFormData((prev) => ({
        ...prev,
        [name]: onlyDigits,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.cardNumber.trim()) {
      newErrors.cardNumber = "Card number is required";
    } else if (formData.cardNumber.length < 4) {
      newErrors.cardNumber = "Enter at least 4 digits";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayNow = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setIsPaying(true);

      await new Promise((resolve) => setTimeout(resolve, 2000));
      await songService.activatePremium(getPlanDays());

      const expiryDate = getExpiryDateObject();

      localStorage.setItem(
        "musify_premium",
        JSON.stringify({
          isPremium: true,
          plan: selectedPlan.name,
          price: selectedPlan.price,
          duration: selectedPlan.duration,
          startDate: today.toISOString(),
          expiry: expiryDate.toISOString(),
          transactionId,
        })
      );

      setPaymentSuccess(true);
      setShowConfetti(true);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.Message ||
        (typeof error?.response?.data === "string" ? error.response.data : "") ||
        error?.message ||
        "Payment failed";

      alert(message);
    } finally {
      setIsPaying(false);
    }
  };

  useEffect(() => {
    if (!paymentSuccess) return;

    const confettiTimer = setTimeout(() => {
      setShowConfetti(false);
    }, 4000);

    const redirectTimer = setTimeout(() => {
      navigate("/user/profile");
    }, 5000);

    return () => {
      clearTimeout(confettiTimer);
      clearTimeout(redirectTimer);
    };
  }, [paymentSuccess, navigate]);

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto w-full">
        {showConfetti && <Confetti recycle={false} numberOfPieces={350} />}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#121826] border border-white/5 rounded-3xl p-6 md:p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-yellow-400/15 flex items-center justify-center">
                <FaCrown className="text-yellow-400 text-xl" />
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-yellow-300">
                  Dummy Secure Checkout
                </p>
                <h1 className="text-3xl font-bold mt-1">Premium Payment</h1>
              </div>
            </div>

            {!paymentSuccess ? (
              <form onSubmit={handlePayNow} className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Card Number
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-blue-400">
                    <FaCreditCard className="text-gray-400" />
                    <input
                      type="text"
                      name="cardNumber"
                      placeholder="Enter card number"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      className="w-full bg-transparent outline-none text-white placeholder-gray-500"
                    />
                  </div>
                  {errors.cardNumber && (
                    <p className="text-red-400 text-sm mt-2">
                      {errors.cardNumber}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    Password
                  </label>
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus-within:border-blue-400">
                    <FaLock className="text-gray-400" />
                    <input
                      type="password"
                      name="password"
                      placeholder="Enter secure password"
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full bg-transparent outline-none text-white placeholder-gray-500"
                    />
                  </div>
                  {errors.password && (
                    <p className="text-red-400 text-sm mt-2">
                      {errors.password}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold hover:scale-[1.02] transition disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isPaying ? "Processing Payment..." : `Pay ${selectedPlan.price}`}
                </button>
              </form>
            ) : (
              <div className="bg-green-500/10 border border-green-400/20 rounded-2xl p-6 text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-green-500/15 flex items-center justify-center mb-4">
                  <FaCheckCircle className="text-green-400 text-4xl" />
                </div>

                <h2 className="text-3xl font-bold mb-2">Payment Successful</h2>
                <p className="text-gray-300 mb-4">
                  Your premium plan has been activated successfully.
                </p>

                <div className="space-y-2 text-sm text-gray-300 bg-white/5 rounded-xl p-4">
                  <p>
                    <span className="text-gray-400">Plan:</span> {selectedPlan.name}
                  </p>
                  <p>
                    <span className="text-gray-400">Start Date:</span>{" "}
                    {today.toLocaleDateString("en-IN")}
                  </p>
                  <p>
                    <span className="text-gray-400">Expiry Date:</span>{" "}
                    {getExpiryDateText()}
                  </p>
                  <p>
                    <span className="text-gray-400">Transaction ID:</span>{" "}
                    {transactionId}
                  </p>
                </div>

                <p className="text-yellow-300 mt-5 font-medium">
                  Premium Activated 👑 Redirecting to profile...
                </p>
              </div>
            )}
          </div>

          <div className="bg-[#121826] border border-white/5 rounded-3xl p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="bg-white/5 rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Selected Plan</span>
                <span className="font-semibold">{selectedPlan.name}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">Price</span>
                <span className="font-semibold">{selectedPlan.price}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">Duration</span>
                <span className="font-semibold">{selectedPlan.duration}</span>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="text-sm text-gray-400">
                  This is a dummy payment screen for project use. It looks real,
                  but no actual payment is processed.
                </p>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 border border-yellow-400/15 rounded-2xl p-5">
              <h3 className="text-lg font-semibold mb-3">Premium Benefits</h3>

              <div className="space-y-2 text-gray-300">
                <p>• Download songs</p>
                <p>• Premium crown badge on profile</p>
                <p>• Download history section</p>
                <p>• Access until expiry date</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Payment;