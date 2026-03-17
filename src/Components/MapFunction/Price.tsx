const Price = () => {
    const products = [
        { id: 101, name: "Điện thoại", price: 500, discount: 50 },
        { id: 102, name: "Laptop", price: 1500, discount: 200 },
        { id: 103, name: "Tai nghe", price: 100, discount: 10 }
    ];
    return (
        <div>
            <h2>Giá sản phẩm</h2>
                <ol>
                    {products.map((product) => (
                    <li> Mã {product.id}: {product.name}
                        <ul>
                            <li>Giá gốc: {product.price}</li>
                            <li>Sau khi giảm giá: {product.price - product.discount}</li></ul>
                    </li>
                    ))}
                </ol>
        </div>
    )
}

export default Price;