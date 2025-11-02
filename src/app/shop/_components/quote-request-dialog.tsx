'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import QuoteRequestForm from "./quote-request-form";

type QuoteRequestDialogProps = {
  productName: string;
  children: React.ReactNode;
};

export default function QuoteRequestDialog({ productName, children }: QuoteRequestDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Request a Quote</DialogTitle>
        </DialogHeader>
        <QuoteRequestForm productName={productName} />
      </DialogContent>
    </Dialog>
  );
}
