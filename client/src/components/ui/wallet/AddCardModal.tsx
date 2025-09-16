import { useState } from "react";
import axios from "axios";

type Errors = Partial<{
  holder: string;
  number: string;
  expMonth: string;
  expYear: string;
  cvc: string;
  submit: string;
}>;

export default function AddCardModal({
  open,
  onClose,
  onAdded,
}: {
  open: boolean;
  onClose: () => void;
  onAdded: () => void;
}) {
  const [holder, setHolder] = useState("");
  const [numberInput, setNumberInput] = useState("");
  const [cvc, setCvc] = useState("");
  const [expMonth, setExpMonth] = useState("");
  const [expYear, setExpYear] = useState("");
  const [isDefault, setIsDefault] = useState(true);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  if (!open) return null;

  // ===== helpers =====
  const digits = (s: string) => s.replace(/\D/g, "");
  const detectBrand = (rawDigits: string) => {
    if (/^3[47]\d{0,13}$/.test(rawDigits)) return "amex";
    if (/^4\d{0,18}$/.test(rawDigits)) return "visa";
    if (/^5[1-5]\d{0,14}$/.test(rawDigits)) return "mastercard";
    if (/^220[0-4]\d{0,12}$/.test(rawDigits)) return "mir";
    return "other";
  };

  const luhn = (raw: string) => {
    const s = digits(raw);
    let sum = 0, dbl = false;
    for (let i = s.length - 1; i >= 0; i--) {
      let n = +s[i];
      if (dbl) { n *= 2; if (n > 9) n -= 9; }
      sum += n; dbl = !dbl;
    }
    return s.length >= 13 && sum % 10 === 0;
  };

  const clampMonth = (m: string) => {
    const d = digits(m).slice(0, 2);
    if (!d) return "";
    let n = +d;
    if (n === 0) n = 1;
    if (n > 12) n = 12;
    return String(n);
  };

  const pad2 = (s: string) => (s.length === 1 ? `0${s}` : s);

  const numberDigits = digits(numberInput);
  const brand = detectBrand(numberDigits);
  const cvcMax = brand === "amex" ? 4 : 3;

  const formatCard = (raw: string) => {
    const d = digits(raw);
    const b = detectBrand(d);
    const maxLen = b === "amex" ? 15 : 19;
    const dd = d.slice(0, maxLen);
    if (b === "amex") {
      // 4-6-5
      const g1 = dd.slice(0, 4);
      const g2 = dd.slice(4, 10);
      const g3 = dd.slice(10, 15);
      return [g1, g2, g3].filter(Boolean).join(" ");
    }
    return dd.replace(/(.{4})/g, "$1 ").trim();
  };

  const validateAll = (): Errors => {
    const errs: Errors = {};
    if (!holder.trim()) errs.holder = "Укажите держателя карты";

    const nd = numberDigits;
    const lenOk = brand === "amex" ? nd.length === 15 : nd.length >= 13 && nd.length <= 19;
    if (!lenOk || !luhn(nd)) errs.number = "Неверный номер карты";

    const mm = +digits(expMonth);
    const yy = +digits(expYear);
    if (!(mm >= 1 && mm <= 12)) errs.expMonth = "Месяц от 01 до 12";
    if (!(yy >= 0 && yy <= 99)) errs.expYear = "Год в формате YY";
    if (!errs.expMonth && !errs.expYear) {
      const now = new Date();
      const curYY = now.getFullYear() % 100;
      const curMM = now.getMonth() + 1;
      if (yy < curYY || (yy === curYY && mm < curMM)) errs.expMonth = "Срок действия истёк";
    }

    const c = digits(cvc);
    if (c.length !== cvcMax) errs.cvc = `CVC должен быть из ${cvcMax} цифр`;

    return errs;
  };

  const setFieldError = (k: keyof Errors, msg?: string) =>
    setErrors((e) => ({ ...e, [k]: msg }));

  const onNumberChange = (v: string) => {
    const formatted = formatCard(v);
    setNumberInput(formatted);

    const nd = digits(formatted);
    setFieldError("number", nd.length >= 13 ? (luhn(nd) ? undefined : "Неверный номер карты") : undefined);

    const b = detectBrand(nd);
    const limit = b === "amex" ? 4 : 3;
    if (digits(cvc).length > limit) setCvc(digits(cvc).slice(0, limit));
  };

  const onMonthChange = (v: string) => {
    setExpMonth(clampMonth(v));
    setFieldError("expMonth", undefined);
  };
  const onMonthBlur = () => {
    if (!expMonth) return;
    setExpMonth(pad2(digits(expMonth)));
  };

  const onYearChange = (v: string) => {
    setExpYear(digits(v).slice(0, 2));
    setFieldError("expYear", undefined);
  };

  const onCvcChange = (v: string) => {
    setCvc(digits(v).slice(0, cvcMax));
    setFieldError("cvc", undefined);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateAll();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBusy(true);
    try {
      await axios.post("/api/wallet/cards", {
        holder: holder.trim(),
        number: numberDigits,
        cvc: digits(cvc),
        expMonth: +digits(expMonth),
        expYear: +digits(expYear),
        isDefault,
      });
      onAdded();
    } catch (e: any) {
      setErrors({ submit: e?.response?.data?.message ?? "Ошибка сохранения" });
    } finally {
      setBusy(false);
    }
  };

  const inputBase =
    "rounded-md bg-white/10 text-foreground-h p-2 text-sm outline-none ring-1 ring-transparent focus:ring-white/30 transition";
  const errorRing = "ring-red-500/60";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-3" onClick={onClose}>
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        noValidate
        className="w-full max-w-md rounded-2xl border border-outline-default/20 bg-[var(--card,rgba(0,0,0,0.5))] p-4 backdrop-blur"
      >
        <h3 className="text-lg font-semibold text-foreground-h">Add a new card</h3>

        <div className="mt-3 grid grid-cols-1 gap-3">
          <div>
            <input
              className={`${inputBase} w-full ${errors.holder ? errorRing : ""}`}
              placeholder="Card holder"
              autoComplete="cc-name"
              value={holder}
              onChange={(e) => { setHolder(e.target.value); setFieldError("holder", undefined); }}
            />
            {errors.holder && <p className="mt-1 text-xs text-red-400">{errors.holder}</p>}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <input
                className={`${inputBase} w-full ${errors.number ? errorRing : ""}`}
                placeholder="Card number"
                inputMode="numeric"
                autoComplete="cc-number"
                value={numberInput}
                onChange={(e) => onNumberChange(e.target.value)}
              />
              <span className="select-none rounded-md bg-white/10 px-2 py-1 text-[10px] text-foreground-h">
                {brand.toUpperCase()}
              </span>
            </div>
            {errors.number && <p className="mt-1 text-xs text-red-400">{errors.number}</p>}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <input
                className={`${inputBase} w-full ${errors.expMonth ? errorRing : ""}`}
                placeholder="MM"
                inputMode="numeric"
                autoComplete="cc-exp-month"
                value={expMonth}
                maxLength={2}
                onChange={(e) => onMonthChange(e.target.value)}
                onBlur={onMonthBlur}
              />
              {errors.expMonth && <p className="mt-1 text-xs text-red-400">{errors.expMonth}</p>}
            </div>
            <div>
              <input
                className={`${inputBase} w-full ${errors.expYear ? errorRing : ""}`}
                placeholder="YY"
                inputMode="numeric"
                autoComplete="cc-exp-year"
                value={expYear}
                maxLength={2}
                onChange={(e) => onYearChange(e.target.value)}
              />
              {errors.expYear && <p className="mt-1 text-xs text-red-400">{errors.expYear}</p>}
            </div>
            <div>
              <input
                className={`${inputBase} w-full ${errors.cvc ? errorRing : ""}`}
                placeholder="CVC"
                inputMode="numeric"
                autoComplete="cc-csc"
                value={cvc}
                maxLength={cvcMax}
                onChange={(e) => onCvcChange(e.target.value)}
              />
              {errors.cvc && <p className="mt-1 text-xs text-red-400">{errors.cvc}</p>}
            </div>
          </div>

          <label className="mt-1 inline-flex items-center gap-2 text-sm text-foreground-h">
            <input type="checkbox" checked={isDefault} onChange={(e) => setIsDefault(e.target.checked)} />
            Make default
          </label>

          {errors.submit && <p className="text-sm text-red-400">{errors.submit}</p>}
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md bg-white/10 px-3 py-1.5 text-sm text-foreground-h"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={busy}
            className="rounded-md bg-[var(--accent,var(--positive,#34d399))] px-3 py-1.5 text-sm text-black disabled:opacity-60"
          >
            {busy ? "Saving..." : "Save card"}
          </button>
        </div>
      </form>
    </div>
  );
}
