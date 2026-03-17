# QUẢN LÝ TRẠNG THÁI VÀ TRUYỀN DỮ LIỆU
---

## 1. Định nghĩa kiểu dữ liệu (Interface)

Trước hết, cần xác định cấu trúc của một sản phẩm để TypeScript có thể kiểm soát chặt chẽ.

```tsx
// Định nghĩa cấu trúc của một đối tượng Sản phẩm
interface Product {
  id: number;
  name: string;
  price: number;
  isLiked: boolean;
}
```

---

## 2. Component Con: `ProductCard.tsx`

Component này đóng vai trò hiển thị thông tin của từng sản phẩm đơn lẻ. Nó không tự quản lý dữ liệu mà nhận mọi thứ từ Cha.

```tsx
// Định nghĩa các Props mà Component Con mong đợi nhận được từ Cha
interface ProductCardProps {
  product: Product;           // Dữ liệu của một sản phẩm
  onToggleLike: (id: number) => void; // Một hàm xử lý sự kiện truyền từ Cha xuống
}

const ProductCard = ({ product, onToggleLike }: ProductCardProps) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      padding: '15px',
      margin: '10px',
      borderRadius: '8px',
      backgroundColor: product.isLiked ? '#fff0f0' : '#fff'
    }}>
      <h3>{product.name}</h3>
      <p>Giá: {product.price.toLocaleString()} VNĐ</p>
      
      {/* Khi click nút, gọi hàm onToggleLike được Cha truyền xuống */}
      <button onClick={() => onToggleLike(product.id)}>
        {product.isLiked ? '❤️ Đã thích' : '🤍 Yêu thích'}
      </button>
    </div>
  );
};

export default ProductCard;
```

---

## 3. Component Cha: `ProductList.tsx`

Component này giữ vai trò "đầu não". Nó quản lý danh sách sản phẩm trong **State** và điều phối việc hiển thị các **Component Con**.

```tsx
import { useState } from 'react';
import ProductCard from './ProductCard'; // Import Component Con

const ProductList = () => {
  // KHỞI TẠO STATE: Danh sách sản phẩm ban đầu
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "iPhone 15 Pro", price: 28000000, isLiked: false },
    { id: 2, name: "MacBook Air M2", price: 24000000, isLiked: false },
    { id: 3, name: "AirPods Pro 2", price: 5000000, isLiked: true },
  ]);

  // HÀM CẬP NHẬT STATE: Xử lý khi người dùng nhấn nút "Yêu thích"
  const handleToggleLike = (productId: number) => {
    // Tạo một mảng mới dựa trên mảng cũ để React nhận biết sự thay đổi
    const updatedProducts = products.map(p => {
      if (p.id === productId) {
        return { ...p, isLiked: !p.isLiked }; // Đảo ngược trạng thái isLiked
      }
      return p;
    });

    // Cập nhật State -> React sẽ tự động render lại toàn bộ danh sách
    setProducts(updatedProducts);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Cửa hàng Công nghệ</h1>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {/* Duyệt qua mảng sản phẩm trong State để tạo ra các Component Con */}
        {products.map((item) => (
          <ProductCard 
            key={item.id}         // 'key' giúp Virtual DOM nhận diện phần tử thay đổi
            product={item}        // Truyền dữ liệu qua Prop 'product'
            onToggleLike={handleToggleLike} // Truyền hàm xử lý qua Prop 'onToggleLike'
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
```

---

## 4. Phân tích luồng dữ liệu trong ví dụ

### A. Từ Cha xuống Con (Dữ liệu - Props)
*   Component `ProductList` (Cha) giữ danh sách sản phẩm trong `useState`.
*   Nó sử dụng hàm `.map()` để lặp qua danh sách và gọi nhiều Component `ProductCard` (Con).
*   Mỗi Component Con nhận được một đối tượng `product` riêng biệt thông qua **Props**. Đây là cách truyền dữ liệu theo một chiều từ trên xuống.

### B. Từ Con lên Cha (Sự kiện - Callbacks)
*   Khi người dùng nhấn nút "Yêu thích" ở Component Con, bản thân nó không có quyền tự đổi giá trị `isLiked` (vì Props là chỉ đọc).
*   Thay vào đó, nó gọi hàm `onToggleLike` mà Cha đã đưa cho nó.
*   Hàm này chạy tại Component Cha, thực hiện cập nhật **State** của Cha bằng hàm `setProducts`.

### C. Cơ chế Virtual DOM cập nhật giao diện
1.  **Hành động:** Người dùng click nút "Yêu thích" ở sản phẩm số 1.
2.  **Xử lý:** Hàm `handleToggleLike` chạy -> `setProducts` được gọi với dữ liệu mới.
3.  **Virtual DOM:** React tạo ra một cây Virtual DOM mới. Nó so sánh và thấy rằng chỉ có `isLiked` của sản phẩm số 1 thay đổi từ `false` sang `true`.
4.  **Cập nhật:** React chỉ yêu cầu trình duyệt vẽ lại (re-render) đúng phần giao diện của sản phẩm số 1 (đổi màu nền và đổi icon nút), các phần khác như sản phẩm số 2 và 3 được giữ nguyên để tối ưu hiệu suất.

---

## 5. Các điểm cần ghi nhớ chuyên nghiệp
*   **Key Prop:** Luôn sử dụng thuộc tính `key` (thường là ID duy nhất từ dữ liệu) khi render danh sách để Virtual DOM hoạt động hiệu quả.
*   **Immutability (Tính bất biến):** Khi cập nhật State là mảng hoặc đối tượng, luôn tạo ra một bản sao mới (ví dụ dùng `map` hoặc `spread operator ...`) thay vì thay đổi trực tiếp biến cũ. Điều này giúp React nhận diện được sự thay đổi để kích hoạt render.
*   **Single Source of Truth:** Dữ liệu nên được quản lý tại một nơi duy nhất (Component Cha chung gần nhất) để đảm bảo tính đồng bộ của ứng dụng.