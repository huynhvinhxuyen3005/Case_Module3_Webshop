
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:9999/products/${id}`)
            .then((res) => {
                setProduct(res.data);
            })
            .catch(err => {
                console.error("Lỗi tải sản phẩm:", err);
                alert("Không tìm thấy sản phẩm!");
                navigate("/admin/products");
            });
    }, [id, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: name === 'price' || name === 'stock' ? Number(value) : value
        });
    };

    const handleSave = () => {
        if (!product.name || !product.description || product.price <= 0 || product.stock < 0) {
            alert("Vui lòng điền đầy đủ và đúng thông tin sản phẩm.");
            return;
        }

        axios.put(`http://localhost:9999/products/${id}`, product)
            .then(() => {
                alert("Cập nhật sản phẩm thành công!");
                navigate('/admin/products');
            })
            .catch(err => {
                console.error("Lỗi cập nhật sản phẩm:", err);
                alert("Cập nhật sản phẩm thất bại!");
            });
    };

    if (!product) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '200px',
                fontSize: '18px',
                color: '#666'
            }}>
                Đang tải dữ liệu sản phẩm...
            </div>
        );
    }

    return (
        <div style={{
            margin: "auto",
            maxWidth: "500px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            padding: "30px",
            backgroundColor: "#fff",
            borderRadius: "12px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}>
            <h2 style={{ 
                margin: 0, 
                fontSize: 28, 
                fontWeight: 'bold', 
                color: '#333',
                textAlign: 'center'
            }}>
                Chỉnh sửa sản phẩm
            </h2>
            
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: '#333' }}>
                        Tên sản phẩm *
                    </label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Nhập tên sản phẩm"
                        value={product.name}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d9d9d9',
                            borderRadius: '8px',
                            fontSize: '16px',
                            outline: 'none'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: '#333' }}>
                        Mô tả *
                    </label>
                    <textarea
                        name="description"
                        placeholder="Nhập mô tả sản phẩm"
                        value={product.description}
                        onChange={handleChange}
                        rows="4"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d9d9d9',
                            borderRadius: '8px',
                            fontSize: '16px',
                            outline: 'none',
                            resize: 'vertical'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: '#333' }}>
                        Giá (VNĐ) *
                    </label>
                    <input
                        type="number"
                        name="price"
                        placeholder="Nhập giá sản phẩm"
                        value={product.price}
                        onChange={handleChange}
                        min="0"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d9d9d9',
                            borderRadius: '8px',
                            fontSize: '16px',
                            outline: 'none'
                        }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: 8, fontWeight: 500, color: '#333' }}>
                        Tồn kho *
                    </label>
                    <input
                        type="number"
                        name="stock"
                        placeholder="Nhập số lượng tồn kho"
                        value={product.stock}
                        onChange={handleChange}
                        min="0"
                        style={{
                            width: '100%',
                            padding: '12px 16px',
                            border: '1px solid #d9d9d9',
                            borderRadius: '8px',
                            fontSize: '16px',
                            outline: 'none'
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                <button
                    onClick={() => navigate('/admin/products')}
                    style={{
                        flex: 1,
                        padding: '14px 24px',
                        backgroundColor: '#f5f5f5',
                        color: '#666',
                        border: '1px solid #d9d9d9',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: '500',
                        transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#e6e6e6'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#f5f5f5'}
                >
                    Hủy
                </button>
                
                <button
                    onClick={handleSave}
                    style={{
                        flex: 1,
                        padding: '14px 24px',
                        backgroundColor: '#1677ff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: '500',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = '#0958d9'}
                    onMouseOut={(e) => e.target.style.backgroundColor = '#1677ff'}
                >
                    Lưu thay đổi
                </button>
            </div>
        </div>
    );
}
