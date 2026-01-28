import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../api/productsApi";
import type { Product } from "../types/Product";

import Card from "../components/Card";
import FilterBar from "../components/FilterBar";
import Pagination from "../components/Pagination";

import { useCart } from "../context/useCart";
import { useNavigate, useSearchParams } from "react-router-dom";

export default function ProductPage() {
	const [searchParams, setSearchParams] = useSearchParams();

	// ✅ leer desde URL (con defaults)
	const currentPage = Number(searchParams.get("page") ?? "1");
	const categoriaSeleccionada = searchParams.get("cat") ?? "Todas";
	const textoBusqueda = searchParams.get("q") ?? "";

	const pageSize = 20;

	// ✅ productos desde API
	const [products, setProducts] = useState<Product[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string>("");

	useEffect(() => {
		document.title = "Productos";
	}, []);

	// ✅ cargar productos al montar
	useEffect(() => {
		let cancelled = false;

		async function load() {
			try {
				setLoading(true);
				setError("");
				const data = await getProducts();
				if (!cancelled) setProducts(data);
			} catch (e) {
				if (!cancelled) setError(String(e));
			} finally {
				if (!cancelled) setLoading(false);
			}
		}

		load();
		return () => {
			cancelled = true;
		};
	}, []);

	const categories = useMemo(() => {
		return Array.from(
			new Set(products.map((p) => p.category).filter(Boolean)),
		).sort();
	}, [products]);

	const productosFiltrados = useMemo(() => {
		return products.filter((p) => {
			const coincideCategoria =
				categoriaSeleccionada === "Todas" ||
				p.category === categoriaSeleccionada;

			const coincideTexto =
				textoBusqueda.trim() === "" ||
				p.name.toLowerCase().includes(textoBusqueda.trim().toLowerCase());

			return coincideCategoria && coincideTexto;
		});
	}, [products, categoriaSeleccionada, textoBusqueda]);

	const totalItems = productosFiltrados.length;
	const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

	// ✅ si el URL trae page inválida, lo corregimos (ej: filtros bajan totalPages)
	useEffect(() => {
		if (currentPage < 1 || currentPage > totalPages) {
			setSearchParams((prev) => {
				const next = new URLSearchParams(prev);
				next.set("page", "1");
				return next;
			});
		}
	}, [currentPage, totalPages, setSearchParams]);

	const safePage = Math.min(Math.max(currentPage, 1), totalPages);
	const startIndex = (safePage - 1) * pageSize;

	const productosPaginados = useMemo(() => {
		return productosFiltrados.slice(startIndex, startIndex + pageSize);
	}, [productosFiltrados, startIndex, pageSize]);

	// ✅ handlers que actualizan el URL
	const handleCategoryChange = (value: string) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			next.set("cat", value);
			next.set("page", "1");
			return next;
		});
	};

	const handleSearchChange = (value: string) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			next.set("q", value);
			next.set("page", "1");
			return next;
		});
	};

	const handlePageChange = (page: number) => {
		setSearchParams((prev) => {
			const next = new URLSearchParams(prev);
			next.set("page", String(page));
			return next;
		});
	};

	const limpiar = () => {
		setSearchParams({ page: "1", cat: "Todas", q: "" });
	};

	const { dispatch } = useCart();
	const navigate = useNavigate();

	if (loading) {
		return (
			<div>
				<h1 className="text-center text-white">Productos</h1>
				<div className="text-center text-white">Cargando productos...</div>
			</div>
		);
	}

	if (error) {
		return (
			<div>
				<h1 className="text-center text-white">Productos</h1>
				<div className="alert alert-danger">
					Error cargando productos: {error}
				</div>
			</div>
		);
	}

	return (
		<div>
			<h1 className="text-center text-white">Productos</h1>

			<FilterBar
				categories={categories}
				selectedCategory={categoriaSeleccionada}
				searchText={textoBusqueda}
				onCategoryChange={handleCategoryChange}
				onSearchChange={handleSearchChange}
				onClear={limpiar}
			/>

			<div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 g-3">
				{productosPaginados.map((product) => (
					<div key={product.id} className="col">
						<Card
							name={product.name}
							category={product.category}
							price={product.price}
							stock={product.stock}
							brand={product.brand}
							imageUrl={product.imageUrl}
							onAdd={() =>
								dispatch({
									type: "ADD_ITEM",
									product,
									quantity: 1,
								})
							}
							onDetails={() => navigate(`/productos/${product.id}`)}
						/>
					</div>
				))}
			</div>

			<Pagination
				currentPage={safePage}
				totalPages={totalPages}
				onPageChange={handlePageChange}
			/>
		</div>
	);
}
