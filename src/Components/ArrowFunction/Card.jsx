// src/components/Card.jsx
function Card({ image, title, description, price, onClick }) {
    return (
        <div
            className="
        w-full max-w-[300px]
        bg-white rounded-xl shadow-lg overflow-hidden
        transition-all duration-300
        hover:shadow-xl hover:scale-[1.03]
        border border-gray-200
      "
        >
            {/* Hình ảnh */}
            <img
                src={image}
                alt={title}
                className="w-full h-52 object-cover"
            />

            {/* Nội dung */}
            <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                    {title}
                </h3>

                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {description}
                </p>

                <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-orange-600">
            {price.toLocaleString('vi-VN')}đ
          </span>

                    <button
                        onClick={onClick}
                        className="
              px-4 py-2
              bg-blue-600 text-white
              text-sm font-medium
              rounded-lg
              hover:bg-blue-700
              transition-colors
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            "
                    >
                        Thêm vào giỏ
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Card;