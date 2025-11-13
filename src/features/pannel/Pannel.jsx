// src/pages/admin/Pannel.jsx
import useGetAllProducts from "../../hooks/useGetAllProducts";
import useCreateProduct from "../../hooks/useCreateProduct";
import useDeleteProduct from "../../hooks/useDeleteProduct";
import useAuthGuard from "../../hooks/useAuthGuard";
import toast from "react-hot-toast";
import useAuth from "../../stores/useAuth";
import EditProductForm from "./components/EditProductForm";
import PannelHeader from "./components/PannelHeader";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useTheme from "../../stores/useTheme";

export default function Pannel() {
  useAuthGuard();

  const navigate = useNavigate();
  const { clearToken } = useAuth();
  const { data, isLoading, isError } = useGetAllProducts();
  const create = useCreateProduct();
  const remove = useDeleteProduct();
  const [editingId, setEditingId] = useState(null);
  const { theme } = useTheme();

  const handleCreate = async (formData) => {
    try {
      const res = await create.mutateAsync(formData);
      if (res?.id) {
        toast.success("Product created successfully!");
      } else {
        toast.error("Failed to create product.");
      }
    } catch (err) {
      toast.error("Server error. Try again.");
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await remove.mutateAsync(id);
      if (res) {
        toast.success("Product deleted!");
      } else {
        toast.error("Delete failed.");
      }
    } catch (err) {
      toast.error("Server error.");
    }
  };

  const handleLogout = useCallback(() => {
    clearToken();
    navigate("/login", { replace: true });
  }, [clearToken, navigate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`min-h-screen`}
    >
      <PannelHeader onLogout={handleLogout} />
      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {editingId ? (
            <EditProductForm
              id={editingId}
              onSuccess={() => setEditingId(null)}
              onCancel={() => setEditingId(null)}
            />
          ) : (
            <ProductForm onSubmit={handleCreate} />
          )}
          <ProductList
            data={data}
            isLoading={isLoading}
            isError={isError}
            onUpdate={(id) => setEditingId(id)}
            onDelete={handleDelete}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}