import { brand } from "@/brand/brand.config";

export const formatMoney = (n: number) => `${brand.currency} ${new Intl.NumberFormat("en-KE").format(n)}`;
