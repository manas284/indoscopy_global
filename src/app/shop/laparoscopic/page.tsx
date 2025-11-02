import ShopPage, { products } from "../page";

export default function LaparoscopicPage() {
    return (
        <ShopPage 
            title="Laparoscopic Instruments"
            description="High-quality instruments for minimally invasive surgery."
            filter={(p) => p.category === 'laparoscopic'}
        />
    );
}
