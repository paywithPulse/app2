"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface OnboardingSlidesProps {
  onComplete: () => void;
}

const slides = [
  {
    id: 1,
    title: "Spend Crypto like cash",
    description:
      "Convert crypto fiat instantly and pay anywhere using your Pulse debit card",
    image: "/iPhone 13 & 14 - 56.png",
  },
  {
    id: 2,
    title: "Send & Receive Easily",
    description:
      "Transfer crypto across multiple chains with zero fees on supported networks",
    image: "/iPhone 13 & 14 - 76.png",
  },
  {
    id: 3,
    title: "Grow Your Savings",
    description:
      "Create locked savings goals and watch your crypto grow over time",
    image: "/iPhone 13 & 14 - 106.png",
  },
  {
    id: 4,
    title: "Your Keys, Your Crypto",
    description:
      "Secure wallet with seed phrase backup and social recovery options",
    image: "/iPhone 13 & 14 - 76.png",
  },
];

export function OnboardingSlides({ onComplete }: OnboardingSlidesProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="relative w-full max-w-sm aspect-[9/16] rounded-3xl overflow-hidden bg-card shadow-lg border border-border">
              <Image
                src={slides[currentSlide].image || "/placeholder.svg"}
                alt={slides[currentSlide].title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="px-6 pb-8">
            <div className="flex justify-center gap-2 mb-6">
              {slides.map((_, index) => (
                <div
                  key={slides[index].id}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "w-8 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>

            <h2 className="text-2xl font-bold text-foreground mb-2">
              {slides[currentSlide].title}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {slides[currentSlide].description}
            </p>

            <div className="flex gap-4">
              <Button
                onClick={handleSkip}
                className="flex-1 h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                Skip
              </Button>
              <Button
                onClick={handleNext}
                variant="outline"
                size="icon"
                className="h-14 w-14 rounded-full border-2 bg-transparent"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
