"use client";

import { linkClass } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";
import { contact } from "@/lib/site";
import { Check } from "lucide-react";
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
        className="text-gold group-focus-within:text-ivory flex items-baseline justify-between font-sans text-[0.75rem] tracking-[0.16em] uppercase transition-colors"
      >
        {label}
        {optional && (
          <span className="text-brass tracking-[0.1em] normal-case">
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
  "mt-2 w-full border-0 border-b border-brass-deep bg-ivory/[0.025] px-3 py-2.5 font-serif text-xl text-ivory placeholder:text-brass transition-colors focus:bg-ivory/[0.04] focus:border-gold focus:shadow-[0_1px_0_var(--color-gold)] focus:outline-none aria-[invalid=true]:border-[#e8907a]/70";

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
      <div
        role="status"
        className="flex min-h-[28rem] flex-col items-start justify-center"
      >
        <span className="border-gold text-gold grid size-14 place-items-center rounded-full border">
          <Check className="size-6" strokeWidth={1.25} />
        </span>
        <h3 className="text-gold mt-8 font-serif text-4xl font-extralight">
          {t("messageSent.title")}
        </h3>
        <p className="text-ivory mt-4 font-serif text-xl">
          {t("messageSent.description", { name })}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-brass hover:text-gold mt-10 font-sans text-xs tracking-[0.24em] uppercase underline-offset-8 hover:underline"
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
      className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:gap-y-9"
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
        error={errors.BusinessName}
      >
        <input
          id="BusinessName"
          autoComplete="organization"
          aria-invalid={!!errors.BusinessName}
          aria-describedby={describedBy("BusinessName")}
          className={inputClass}
          {...register("BusinessName", {
            maxLength: { value: 100, message: v("BusinessName.maxLength") },
          })}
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
            pattern: {
              value: /^\+?[0-9]+$/,
              message: v("PhoneNumber.pattern"),
            },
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
          rows={4}
          placeholder={t("messageHint")}
          maxLength={500}
          aria-invalid={!!errors.Message}
          aria-describedby={describedBy("Message")}
          className={cn(
            inputClass,
            "resize-y placeholder:text-lg placeholder:font-light",
          )}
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
            <a
              href={`mailto:${contact.email}`}
              className="underline underline-offset-4"
            >
              {contact.email}
            </a>
          </p>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(linkClass, "w-fit font-bold disabled:opacity-60")}
        >
          {isSubmitting ? t("sending") : t("submit")}
        </button>
      </div>
    </form>
  );
}
