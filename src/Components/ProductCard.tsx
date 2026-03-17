export interface Product{
    id: number;
    name: string;
    price: number;
    isLiked: boolean;
}

interface ProductCardProps{
    product: Product;
    onToggleLiked: (id: number) => void;
}

const ProductCard = ({product, onToggleLiked}: ProductCardProps) => {
    return(
        <div style={{
            border: '1px solid #ddd',
            padding:'15px',
            margin: '10px',
            borderRadius: '8px',
            backgroundColor: product.isLiked ? '#0476f8' : '#0030a1'
        }}>
            <h3>{product.name}</h3>
            <p>Giá: {product.price.toLocaleString()} VND</p>
            <button onClick={() => onToggleLiked(product.id)}>
                {product.isLiked ? '❤️ Đã thích' : '🤍 Yêu thích'}
            </button>
        </div>
    );
};

export default ProductCard;