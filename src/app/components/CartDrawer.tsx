"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "../store/cartStore";
import { useLanguage } from "./LanguageContext";

export default function CartDrawer({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { language, t } = useLanguage();
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateItemQuantity = useCartStore((state) => state.updateItemQuantity);
  const getCartTotal = useCartStore((state) => state.getCartTotal);
  const loyaltyPoints = useCartStore((state) => state.loyaltyPoints);
  const usedPoints = useCartStore((state) => state.usedPoints);
  const applyPoints = useCartStore((state) => state.applyPoints);
  const clearUsedPoints = useCartStore((state) => state.clearUsedPoints);
  const getPointsEarned = useCartStore((state) => state.getPointsEarned);
  const getPointsValue = useCartStore((state) => state.getPointsValue);

  const [pointsInput, setPointsInput] = useState<string>("");
  const [successMsg, setSuccessMsg] = useState(false);

  const cartTotal = getCartTotal();
  const discount = getPointsValue(usedPoints);
  const finalTotal = cartTotal - discount;
  const pointsEarned = getPointsEarned();

  const handleApplyPoints = () => {
    const points = parseInt(pointsInput, 10);
    if (!Number.isNaN(points) && points > 0) {
      applyPoints(points);
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 3000);
    }
  };

  const handleClearPoints = () => {
    clearUsedPoints();
    setPointsInput("");
    setSuccessMsg(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-500 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-lg font-serif font-light tracking-wider">
              Your Cart
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-900 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="text-center py-20">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-10 w-10 text-gray-200 mx-auto mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <p className="text-sm text-gray-400 font-light">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-24 bg-[#FAFAFA] flex-shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[9px] text-rose-500 font-semibold uppercase tracking-[0.2em]">
                          {item.category}
                        </p>
                        <h3 className="font-serif text-sm font-medium text-gray-900 leading-snug">
                          {item.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200">
                          <button
                            onClick={() => {
                              if ((item.quantity || 1) > 1) {
                                updateItemQuantity(
                                  item.id,
                                  (item.quantity || 1) - 1
                                );
                              } else {
                                removeItem(item.id);
                              }
                            }}
                            className="px-2 py-1 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M20 12H4"
                              />
                            </svg>
                          </button>
                          <span className="px-3 py-1 text-xs font-medium text-gray-900 min-w-[30px] text-center">
                            {item.quantity || 1}
                          </span>
                          <button
                            onClick={() =>
                              updateItemQuantity(item.id, (item.quantity || 1) + 1)
                            }
                            className="px-2 py-1 text-gray-500 hover:bg-gray-50 transition-colors"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 4v16m8-8H4"
                              />
                            </svg>
                          </button>
                        </div>

                        <p className="text-sm text-gray-900 font-medium">
                          {item.price * (item.quantity || 1)} EGP
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-gray-100 p-6 bg-white">
              <div className="mb-5 pb-5 border-b border-gray-50">
                <div className="flex items-center gap-2 mb-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 text-rose-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                    />
                  </svg>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-gray-900 font-medium">
                    Use Loyalty Points?
                  </p>
                </div>

                <p className="text-[10px] text-gray-400 font-light mb-3">
                  You have{' '}
                  <span className="text-rose-600 font-medium">{loyaltyPoints} points</span>{' '}
                  (Worth {getPointsValue(loyaltyPoints)} EGP) available
                </p>

                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Enter points"
                    value={pointsInput}
                    onChange={(e) => setPointsInput(e.target.value)}
                    className="flex-1 bg-white border border-gray-200 px-3 py-2.5 text-sm font-light text-gray-900 placeholder:text-gray-300 outline-none focus:border-gray-900 transition-colors"
                  />
                  <button
                    onClick={handleApplyPoints}
                    className="px-5 py-2.5 bg-gray-900 text-white text-[9px] tracking-[0.15em] uppercase font-medium hover:bg-rose-700 transition-colors"
                  >
                    Apply
                  </button>
                </div>

                {successMsg && usedPoints > 0 && (
                  <div className="mt-3 flex items-center gap-2 text-green-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <p className="text-[10px] font-medium">
                      {usedPoints} Points applied successfully!
                    </p>
                  </div>
                )}

                {usedPoints > 0 && (
                  <button
                    onClick={handleClearPoints}
                    className="mt-2 text-[10px] text-gray-400 hover:text-rose-600 underline transition-colors"
                  >
                    Remove applied points
                  </button>
                )}
              </div>

              {usedPoints > 0 && (
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs text-rose-600 font-light">
                    Loyalty Discount
                  </span>
                  <span className="text-xs text-rose-600 font-medium">
                    -{discount} EGP
                  </span>
                </div>
              )}

              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-medium text-gray-900">Total</span>
                <div className="text-right">
                  {usedPoints > 0 && (
                    <span className="text-xs text-gray-400 line-through block">
                      {cartTotal} EGP
                    </span>
                  )}
                  <span className="text-lg font-medium text-gray-900">{finalTotal} EGP</span>
                </div>
              </div>

              <Link
                href="/checkout"
                onClick={onClose}
                className="block w-full bg-rose-700 text-white py-4 text-[11px] tracking-[0.25em] uppercase font-bold hover:bg-gray-900 transition-all duration-300 text-center mb-4"
              >
                PROCEED TO CHECKOUT
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

