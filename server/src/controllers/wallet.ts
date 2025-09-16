import { RequestHandler } from "express";
import { Card } from "../models/vallet/card";
import { Income } from "../models/vallet/income";
import { Invoice } from "../models/vallet/invoice";
import { encrypt } from "../utils/crypto";

const SECRET = process.env.CARD_SECRET || "dev-secret-change-me";

function luhn(num: string) {
  const s = num.replace(/\s+/g, "");
  let sum = 0, dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = +s[i];
    d = dbl ? ((d *= 2) > 9 ? d - 9 : d) : d;
    sum += d; dbl = !dbl;
  }
  return sum % 10 === 0;
}

function detectNetwork(n: string) {
  const s = n.replace(/\D/g, "");
  if (/^4\d{12,18}$/.test(s)) return { brand: "visa", network: "VISA" as const };
  if (/^5[1-5]\d{14}$/.test(s)) return { brand: "mastercard", network: "MASTERCARD" as const };
  if (/^220[0-4]\d{12}$/.test(s)) return { brand: "mir", network: "MIR" as const };
  if (/^3[47]\d{13}$/.test(s)) return { brand: "amex", network: "AMEX" as const };
  return { brand: "other" as const, network: "OTHER" as const };
}

export const listCards: RequestHandler = async (_req, res, next) => {
  try {
    const rows = await Card.find().sort({ isDefault: -1, createdAt: -1 }).lean();
    res.json(rows.map(r => ({
      _id: r._id, holder: r.holder, brand: r.brand, network: r.network,
      last4: r.last4, expMonth: r.expMonth, expYear: r.expYear, isDefault: r.isDefault
    })));
  } catch (e) { next(e); }
};

export const addCard: RequestHandler = async (req, res, next) => {
  try {
    const { holder, number, cvc, expMonth, expYear, isDefault } = req.body as Record<string, any>;
    if (!holder || !number || !cvc || !expMonth || !expYear) {
      res.status(400).json({ message: "Missing fields" }); return;
    }
    const digits = String(number).replace(/\D/g, "");
    if (!luhn(digits)) { res.status(400).json({ message: "Card number invalid" }); return; }

    const { brand, network } = detectNetwork(digits);
    const last4 = digits.slice(-4);

    if (isDefault) await Card.updateMany({ isDefault: true }, { $set: { isDefault: false } });

    const doc = await Card.create({
      holder, brand, network, last4, expMonth, expYear,
      numberEnc: encrypt(digits, SECRET),
      cvcEnc: encrypt(String(cvc), SECRET),
      isDefault: !!isDefault
    });

    res.status(201).json({
      _id: doc._id, holder, brand, network, last4, expMonth, expYear, isDefault: !!isDefault
    });
  } catch (e) { next(e); }
};

export const removeCard: RequestHandler = async (req, res, next) => {
  try { await Card.findByIdAndDelete(req.params.id); res.json({ ok: true }); }
  catch (e) { next(e); }
};

export const getIncome: RequestHandler = async (_req, res, next) => {
  try { res.json(await Income.find().sort({ order: 1 }).lean()); }
  catch (e) { next(e); }
};
export const getInvoices: RequestHandler = async (_req, res, next) => {
  try { res.json(await Invoice.find().sort({ date: -1 }).limit(6).lean()); }
  catch (e) { next(e); }
};
