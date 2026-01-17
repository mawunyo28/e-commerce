import "./Content.css";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../lib/products";
import { Card } from "./Card";
import Loading from "./Loading";

export default function Content() {
	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["products"],
		queryFn: fetchProducts,
	});

	if (isLoading) {
		return <Loading />;
	}

	if (isError) {
		return <div>Error: {error.message}</div>;
	}

	//	console.log(data);

	return (
		<div className="flex flex-wrap justify-center">
			{data.map((product) => (
				<Card key={product.id} product={product} />
			))}
		</div>
	);
}
