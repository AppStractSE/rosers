"use client";

import { cn } from "@/lib/cn";
import { contact } from "@/lib/site";
import { ArrowRight, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm, type FieldError } from "react-hook-form";

interface FormValues {
  FullName: string;
  Email: string;
  BusinessName: string;
  PhoneNumber: string;
  Message: string;
}

type Status = "idle" | "success" | "error";

function Field({
  id,
  label,
  error,
  optional,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: FieldError;
  optional?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("group relative", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline justify-between font-sans text-[0.625rem] tracking-[0.24em] text-brass uppercase transition-colors group-focus-within:text-gold"
      >
        {label}
        {optional && (
          <span className="tracking-[0.1em] text-ivory/35 normal-case">
            {optional}
          </span>
        )}
      </label>
      {children}
      <p
        id={`${id}-error`}
        role="alert"
        className={cn(
          "font-sans text-xs tracking-wide text-[#e8907a] transition-all duration-300",
          error ? "mt-2 opacity-100" : "h-0 opacity-0",
        )}
      >
        {error?.message}
      </p>
    </div>
  );
}

const inputClass =
  "mt-2 w-full border-0 border-b border-ivory/20 bg-transparent px-0 py-3 font-serif text-xl text-ivory placeholder:text-ivory/25 transition-colors focus:border-gold focus:outline-none aria-[invalid=true]:border-[#e8907a]/70";

export default function ContactForm() {
  const t = useTranslations("ContactForm");
  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      FullName: "",
      Email: "",
      BusinessName: "",
      PhoneNumber: "",
      Message: "",
    },
    mode: "onTouched",
  });

  const v = (key: string) => t(`validationMessages.${key}`);

  const onSubmit = async (data: FormValues) => {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`Status ${res.status}`);
      setName(data.FullName.trim().split(/\s+/)[0]);
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  const describedBy = (key: keyof FormValues) =>
    errors[key] ? `${key}-error` : undefined;

  if (status === "success") {
    return (
      <div className="flex min-h-[28rem] flex-col items-start justify-center">
        <span className="grid size-14 place-items-center rounded-full border border-gold text-gold">
          <Check className="size-6" strokeWidth={1.25} />
        </span>
        <h3 className="mt-8 font-serif text-4xl font-extralight text-gold">
          {t("messageSent.title")}
        </h3>
        <p className="mt-4 font-serif text-xl text-ivory/75">
          {t("messageSent.description", { name })}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-10 font-sans text-xs tracking-[0.24em] text-brass uppercase underline-offset-8 hover:text-gold hover:underline"
        >
          {t("close")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid gap-x-8 gap-y-10 sm:grid-cols-2"
    >
      <Field id="FullName" label={t("fields.FullName")} error={errors.FullName}>
        <input
          id="FullName"
          autoComplete="name"
          aria-invalid={!!errors.FullName}
          aria-describedby={describedBy("FullName")}
          className={inputClass}
          {...register("FullName", {
            required: v("FullName.required"),
            minLength: { value: 2, message: v("FullName.minLength") },
            maxLength: { value: 50, message: v("FullName.maxLength") },
          })}
        />
      </Field>
      <Field id="Email" label={t("fields.Email")} error={errors.Email}>
        <input
          id="Email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors.Email}
          aria-describedby={describedBy("Email")}
          className={inputClass}
          {...register("Email", {
            required: v("Email.required"),
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: v("Email.pattern"),
            },
          })}
        />
      </Field>
      <Field
        id="BusinessName"
        label={t("fields.BusinessName")}
        optional={t("optional")}
      >
        <input
          id="BusinessName"
          autoComplete="organization"
          className={inputClass}
          {...register("BusinessName", { maxLength: 100 })}
        />
      </Field>
      <Field
        id="PhoneNumber"
        label={t("fields.PhoneNumber")}
        error={errors.PhoneNumber}
      >
        <input
          id="PhoneNumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          aria-invalid={!!errors.PhoneNumber}
          aria-describedby={describedBy("PhoneNumber")}
          className={inputClass}
          {...register("PhoneNumber", {
            setValueAs: (value: string) => value.replace(/[\s\-()]/g, ""),
            required: v("PhoneNumber.required"),
            pattern: { value: /^\+?[0-9]+$/, message: v("PhoneNumber.pattern") },
            minLength: { value: 10, message: v("PhoneNumber.minLength") },
            maxLength: { value: 15, message: v("PhoneNumber.maxLength") },
          })}
        />
      </Field>
      <Field
        id="Message"
        label={t("fields.Message")}
        error={errors.Message}
        className="sm:col-span-2"
      >
        <textarea
          id="Message"
          rows={5}
          maxLength={500}
          aria-invalid={!!errors.Message}
          aria-describedby={describedBy("Message")}
          className={cn(inputClass, "resize-none")}
          {...register("Message", {
            required: v("Message.required"),
            minLength: { value: 10, message: v("Message.minLength") },
            maxLength: { value: 500, message: v("Message.maxLength") },
          })}
        />
      </Field>

      <div className="flex flex-col gap-6 sm:col-span-2">
        {status === "error" && (
          <p role="alert" className="font-serif text-lg text-[#e8907a]">
            {t("error")}{" "}
            <a href={`mailto:${contact.email}`} className="underline underline-offset-4">
              {contact.email}
            </a>
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-8 py-5 font-sans text-xs tracking-[0.24em] text-ink-900 uppercase transition-colors duration-500 hover:bg-ivory disabled:opacity-60 sm:w-fit"
        >
          {isSubmitting ? t("sending") : t("submit")}
          <ArrowRight
            aria-hidden
            strokeWidth={1.25}
            className="size-4 transition-transform duration-500 group-hover:translate-x-1"
          />
        </button>
      </div>
    </form>
  );
}
