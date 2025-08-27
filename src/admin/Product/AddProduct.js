
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from '../../context/AuthContext';
export default function AddProduct() {
    const [newProduct, setNewProduct] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
    });

    const navigate = useNavigate();
    const { user } = useAuth();
    function handleChange(e) {
        const { name, value } = e.target;
        setNewProduct({
            ...newProduct,
            [name]: name === 'price' || name === 'stock' ? Number(value) : value
        });
    }

    function handleSubmit() {
        if (!newProduct.name || !newProduct.description) {
            alert("Vui lòng nhập đầy đủ Tên và mô tả.");
            return;
        }

        if (newProduct.price <= 0 || newProduct.stock < 0) {
            alert("Giá phải > 0 và tồn kho không âm.");
            return;
        }

        axios.post("http://localhost:9999/products", {
            ...newProduct,
            id: 'p' + Date.now(),
            createdBy: user.id,
            createdAt: new Date().toISOString()
        }).then(() => {
            alert("Thêm sản phẩm thành công!");
            navigate("/admin/products");
        }).catch(err => {
            console.error("Lỗi thêm sản phẩm:", err);
            alert("Thêm sản phẩm thất bại!");
        });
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
                Thêm sản phẩm mới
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
                        value={newProduct.name}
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
                        value={newProduct.description}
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
                        value={newProduct.price}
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
                        value={newProduct.stock}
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
            <button
                onClick={handleSubmit}
                style={{
                    width: '100%',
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
                Thêm Sản Phẩm
            </button>
        </div>
    );
}
