"use client";

import { useEffect, useId, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Check, CircleAlert, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { LogoMark } from "@/components/logo";
import { submitStart } from "@/app/[locale]/start/actions";
import { startSchema } from "@/lib/start-schema";
import { cn } from "@/lib/cn";

type Lang = "ar" | "fr" | "en";
type Form = {
  idea: string;
  kinds: number[];
  business: string;
  field: number;
  langs: number[];
  when: number;
  name: string;
  phone: string;
  email: string;
  replyIn: Lang;
  reach: number;
  consent: boolean;
};

const STORE = "bjb-start-v1";
const empty = (locale: Lang): Form => ({
  idea: "",
  kinds: [],
  business: "",
  field: -1,
  langs: [],
  when: -1,
  name: "",
  phone: "",
  email: "",
  replyIn: locale,
  reach: 0,
  consent: false,
});

type Errors = Partial<Record<keyof Form, string>>;

export function StartForm() {
  const t = useTranslations("start");
  const locale = useLocale() as Lang;
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(() => empty(locale));
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [pending, start] = useTransition();
  const [loaded, setLoaded] = useState(false);

  // Keep answers on this device so nothing is lost on a weak connection.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from storage after mount
      if (saved) setForm((f) => ({ ...f, ...JSON.parse(saved) }));
    } catch {}
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded && !sent) localStorage.setItem(STORE, JSON.stringify(form));
  }, [form, loaded, sent]);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const toggle = (k: "kinds" | "langs", i: number) =>
    set(k, form[k].includes(i) ? form[k].filter((x) => x !== i) : [...form[k], i]);

  const steps = t.raw("steps") as [string, string, string][];
  const kinds = t.raw("kinds") as string[];
  const fields = t.raw("fields") as string[];
  const langs = t.raw("langs") as string[];
  const whens = t.raw("whens") as string[];
  const reach = t.raw("reach") as string[];
  const next = t.raw("next") as [string, string][];

  const validate = (s: number): Errors => {
    const e: Errors = {};
    if (s === 0 && form.idea.trim().length < 10) e.idea = t("required");
    if (s === 1) {
      if (form.business.trim().length < 2) e.business = t("required");
      if (form.field < 0) e.field = t("required");
      if (form.langs.length === 0) e.langs = t("required");
      if (form.when < 0) e.when = t("required");
    }
    if (s === 2) {
      if (form.name.trim().length < 2) e.name = t("required");
      if (!/^\d{8}$/.test(form.phone.replace(/\s/g, ""))) e.phone = t("phoneErr");
      if (form.email && !startSchema.shape.email.safeParse(form.email.trim()).success) e.email = t("emailErr");
      if (!form.consent) e.consent = t("consentErr");
    }
    return e;
  };

  const goNext = () => {
    const e = validate(step);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const send = () => {
    setFailed(false);
    start(async () => {
      const res = await submitStart({
        ...form,
        phone: form.phone.replace(/\s/g, ""),
        email: form.email.trim(),
        locale,
      }).catch(() => ({ ok: false as const }));
      if (res.ok) {
        localStorage.removeItem(STORE);
        setSent(res.ref);
      } else setFailed(true);
    });
  };

  if (sent) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 rounded-[1.75rem] bg-white p-8 text-center md:p-12" role="status">
        <span className="grid size-20 place-items-center rounded-full bg-navy text-white"><Check className="size-10" aria-hidden /></span>
        <h1 className="font-display text-3xl leading-tight md:text-4xl">{t("sentH", { name: form.name.split(" ")[0] })}</h1>
        <p className="text-lg text-muted">{t("sentP", { channel: reach[form.reach] })}</p>
        <div className="w-full rounded-2xl bg-cloud p-5 text-start">
          <span className="text-sm text-subtle">{t("ref")}</span>
          <p className="font-display text-2xl tracking-wide" dir="ltr">{sent}</p>
        </div>
        <div className="flex w-full flex-col gap-3">
          <Link href="/work" className={buttonVariants({ size: "lg" })}>{t("sentClient")}</Link>
          <Link href="/" className={buttonVariants({ variant: "outline", size: "lg" })}>{t("home")}</Link>
        </div>
      </div>
    );
  }

  const [kicker, heading, sub] = steps[step];

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step < 3) goNext();
          else send();
        }}
        className="flex flex-col gap-6 rounded-[1.75rem] bg-white p-6 md:p-10"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm font-semibold text-subtle">
            <span>{t("stepOf", { n: step + 1 })}</span>
            <span className="flex-1" />
            <span className="text-xs font-normal">{t("saved")}</span>
          </div>
          <div
            className="grid grid-cols-4 gap-1.5"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={4}
            aria-valuenow={step + 1}
            aria-label={t("stepOf", { n: step + 1 })}
          >
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={cn("h-1.5 rounded-full", i <= step ? "bg-red" : "bg-navy-50")} />
            ))}
          </div>
        </div>

        <header className="flex flex-col gap-2">
          <span className="text-sm font-bold tracking-[.08em] text-red uppercase">{kicker}</span>
          <h1 className="font-display text-3xl leading-tight md:text-4xl">{heading}</h1>
          <p className="text-[16px] leading-relaxed text-muted">{sub}</p>
        </header>

        {step === 0 && (
          <>
            <Field label={t("idea")} hint={t("ideaHint")} error={errors.idea}>
              {(p) => (
                <textarea
                  {...p}
                  rows={5}
                  dir="auto"
                  value={form.idea}
                  placeholder={t("ideaPh")}
                  onChange={(e) => set("idea", e.target.value)}
                  className={cn(inputCls, "min-h-36 py-3 leading-relaxed")}
                />
              )}
            </Field>
            <Chips label={t("kindsL")} items={kinds} isOn={(i) => form.kinds.includes(i)} onPick={(i) => toggle("kinds", i)} />
            <div className="flex gap-3 rounded-2xl bg-night p-5 text-white lg:hidden">
              <Sparkles aria-hidden className="mt-0.5 size-5 shrink-0 text-red-bright" />
              <p className="text-[15px] leading-relaxed text-white/85">{t("draftSoon")}</p>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <Field label={t("business")} error={errors.business}>
              {(p) => <input {...p} dir="auto" autoComplete="organization" value={form.business} onChange={(e) => set("business", e.target.value)} className={inputCls} />}
            </Field>
            <Chips label={t("fieldL")} items={fields} isOn={(i) => form.field === i} onPick={(i) => set("field", i)} error={errors.field} single />
            <Chips label={t("langsL")} items={langs} isOn={(i) => form.langs.includes(i)} onPick={(i) => toggle("langs", i)} error={errors.langs} />
            <Chips label={t("whenL")} items={whens} isOn={(i) => form.when === i} onPick={(i) => set("when", i)} error={errors.when} single />
            <p className="rounded-2xl bg-navy-50 p-4 text-[15px] text-navy">{t("noBudget")}</p>
          </>
        )}

        {step === 2 && (
          <>
            <Field label={t("name")} error={errors.name}>
              {(p) => <input {...p} dir="auto" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} />}
            </Field>
            <Field label={t("phone")} error={errors.phone}>
              {(p) => (
                <div className="flex gap-2" dir="ltr">
                  <span className={cn(inputCls, "grid w-auto shrink-0 place-items-center font-semibold")}>+222</span>
                  <input {...p} inputMode="tel" autoComplete="tel-national" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputCls} />
                </div>
              )}
            </Field>
            <Field label={t("email")} error={errors.email}>
              {(p) => <input {...p} type="email" dir="ltr" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputCls} />}
            </Field>
            <Chips
              label={t("replyL")}
              items={["العربية", "Français", "English"]}
              isOn={(i) => form.replyIn === (["ar", "fr", "en"] as const)[i]}
              onPick={(i) => set("replyIn", (["ar", "fr", "en"] as const)[i])}
              single
            />
            <Chips label={t("reachL")} items={reach} isOn={(i) => form.reach === i} onPick={(i) => set("reach", i)} single />
            <div className="flex flex-col gap-2">
              <label className="flex cursor-pointer items-start gap-3 text-[15px] leading-relaxed">
                <input
                  type="checkbox"
                  checked={form.consent}
                  aria-invalid={!!errors.consent}
                  onChange={(e) => set("consent", e.target.checked)}
                  className="mt-0.5 size-6 shrink-0 accent-navy"
                />
                <span>
                  {t("consent")}{" "}
                  <Link href="/privacy" className="font-semibold text-navy underline">↗</Link>
                </span>
              </label>
              {errors.consent && <ErrorText>{errors.consent}</ErrorText>}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            {[
              [t("sumIdea"), form.idea + (form.kinds.length ? ` · ${form.kinds.map((i) => kinds[i]).join(", ")}` : ""), 0],
              [t("sumBusiness"), [form.business, fields[form.field], form.langs.map((i) => langs[i]).join(", "), whens[form.when]].filter(Boolean).join(" · "), 1],
              [t("sumContact"), [form.name, `\u2066+222 ${form.phone}\u2069`, form.email && `\u2066${form.email}\u2069`, reach[form.reach]].filter(Boolean).join(" · "), 2],
            ].map(([h, v, s]) => (
              <div key={h as string} className="flex flex-col gap-1 rounded-2xl bg-cloud p-4">
                <div className="flex items-center gap-2">
                  <b className="flex-1 text-xs tracking-wider text-subtle uppercase">{h}</b>
                  <button type="button" onClick={() => setStep(s as number)} className="min-h-11 px-2 text-sm font-semibold text-navy">
                    {t("edit")}
                  </button>
                </div>
                <p className="text-[15px] leading-relaxed" dir="auto">{v}</p>
              </div>
            ))}
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-xl">{t("nextH")}</h2>
              <ol className="flex flex-col gap-3">
                {next.map(([h, d], i) => (
                  <li key={h} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span>
                    <span><b>{h}</b><br /><span className="text-sm text-muted">{d}</span></span>
                  </li>
                ))}
              </ol>
            </div>
            {failed && <ErrorText>{t("error")}</ErrorText>}
          </>
        )}

        <div className="sticky bottom-2 z-10 -mx-2 flex items-center gap-3 rounded-full bg-white/95 p-2 backdrop-blur">
          {step > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={() => setStep((s) => s - 1)}>
              {t("back")}
            </Button>
          )}
          <span className="flex-1" />
          <Button type="submit" size="lg" disabled={pending} className="min-w-40">
            {step < 3 ? t("continue") : pending ? t("sending") : t("send")}
          </Button>
        </div>
      </form>

      <aside className="flex flex-col gap-4 lg:sticky lg:top-24">
        <div className="hidden flex-col gap-4 rounded-[1.75rem] bg-night p-7 text-white lg:flex">
          <span className="flex items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-red-soft">
            <Sparkles aria-hidden className="size-4" /> {t("draftK")}
          </span>
          <LogoMark tone="onDark" className="h-12 self-start" title="" />
          <p className="text-[16px] leading-relaxed text-white/85">{t("draftSoon")}</p>
        </div>
        <div className="flex flex-col gap-3 rounded-[1.75rem] bg-white p-6">
          <b>{t("talkH")}</b>
          <p className="text-[15px] text-muted">{t("talkP")}</p>
          <Link href="/contact" className={buttonVariants({ variant: "outline" })}>
            <MessageCircle aria-hidden /> WhatsApp
          </Link>
        </div>
      </aside>
    </div>
  );
}

const inputCls =
  "min-h-14 w-full rounded-2xl border border-line bg-white px-4 text-[16px] font-normal text-ink outline-none focus:border-navy aria-[invalid=true]:border-danger aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-danger";

function ErrorText({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <span id={id} className="flex items-center gap-1.5 text-sm font-semibold text-danger">
      <CircleAlert aria-hidden className="size-4" /> {children}
    </span>
  );
}

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: (p: { id: string; "aria-invalid": boolean; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = useId();
  const desc = [hint && `${id}-h`, error && `${id}-e`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[15px] font-semibold">{label}</label>
      {children({ id, "aria-invalid": !!error, "aria-describedby": desc })}
      {hint && <span id={`${id}-h`} className="text-sm text-subtle">{hint}</span>}
      {error && <ErrorText id={`${id}-e`}>{error}</ErrorText>}
    </div>
  );
}

function Chips({
  label,
  items,
  isOn,
  onPick,
  error,
  single,
}: {
  label: string;
  items: string[];
  isOn: (i: number) => boolean;
  onPick: (i: number) => void;
  error?: string;
  single?: boolean;
}) {
  const id = useId();
  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={error ? `${id}-e` : undefined}>
      <legend className="mb-3 text-[15px] font-semibold">{label}</legend>
      <div className="flex flex-wrap gap-2" role={single ? "radiogroup" : undefined} aria-label={single ? label : undefined}>
        {items.map((name, i) => (
          <button
            key={name}
            type="button"
            role={single ? "radio" : undefined}
            aria-checked={single ? isOn(i) : undefined}
            aria-pressed={single ? undefined : isOn(i)}
            aria-invalid={i === 0 && !!error ? true : undefined}
            onClick={() => onPick(i)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-[14.5px] font-semibold transition-colors",
              isOn(i) ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      {error && <ErrorText id={`${id}-e`}>{error}</ErrorText>}
    </fieldset>
  );
}
