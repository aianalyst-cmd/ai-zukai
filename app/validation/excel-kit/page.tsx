import type { Metadata } from "next";
import { ValidationKitView } from "@/components/site/validation-kit-view";
import { SITE_NAME } from "@/lib/site-brand";
import { getValidationProduct } from "@/lib/validation";

const product = getValidationProduct("excel_kit");

export const metadata: Metadata = {
  title: `${product.name} | ${SITE_NAME}`,
  description: product.metaDescription,
  robots: {
    index: false,
    follow: true,
  },
};

export default function ExcelKitValidationPage() {
  return <ValidationKitView product={product} />;
}
