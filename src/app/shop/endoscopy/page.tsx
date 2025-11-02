import ShopPage from "../page";

export default function EndoscopyPage() {
    return (
        <ShopPage 
            title="Endoscopy Equipment"
            description="State-of-the-art equipment for endoscopic procedures."
            filter={(p) => p.category === 'endoscopy'}
        />
    );
}
