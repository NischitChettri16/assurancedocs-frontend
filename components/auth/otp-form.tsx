"use client";

import { useRef } from "react";

interface OTPFormProps {
  value: string;
  onChange: (otp: string) => void;
}

export default function OTPForm({
  value,
  onChange,
}: OTPFormProps) {
  const inputsRef = useRef<
    (HTMLInputElement | null)[]
  >([]);

  const otpArray =
    value
      .split("")
      .concat(
        Array(
          Math.max(
            0,
            6 - value.length
          )
        ).fill("")
      );

  const handleChange = (
    index: number,
    digit: string
  ) => {
    if (!/^\d*$/.test(digit))
      return;

    const newOtp = [
      ...otpArray,
    ];

    newOtp[index] =
      digit.slice(-1);

    onChange(
      newOtp.join("")
    );

    if (
      digit &&
      index < 5
    ) {
      inputsRef.current[
        index + 1
      ]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (
      e.key ===
        "Backspace" &&
      !otpArray[index] &&
      index > 0
    ) {
      inputsRef.current[
        index - 1
      ]?.focus();
    }
  };

  const handlePaste = (
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    e.preventDefault();

    const pasted =
      e.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, 6);

    onChange(pasted);

    const nextIndex =
      Math.min(
        pasted.length,
        5
      );

    inputsRef.current[
      nextIndex
    ]?.focus();
  };

  return (
    <div className="flex justify-center gap-3">
      {Array.from({
        length: 6,
      }).map((_, index) => (
        <input
          key={index}
          ref={(el) => {
            inputsRef.current[
              index
            ] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={
            otpArray[index] ||
            ""
          }
          onChange={(e) =>
            handleChange(
              index,
              e.target.value
            )
          }
          onKeyDown={(e) =>
            handleKeyDown(
              index,
              e
            )
          }
          onPaste={
            handlePaste
          }
          className="
            h-14
            w-14
            rounded-xl
            border
            border-slate-300
            text-center
            text-xl
            font-semibold
            outline-none
            transition
            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-500/20
          "
        />
      ))}
    </div>
  );
}