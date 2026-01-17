import { Product } from "../lib/products";

export const Card = ({ product }: { product: Product }) => {
	return (
		<div className=" bg-white drop-shadow-2xl rounded-2xl m-[20px]  justify-end overflow-hidden cursor-pointer relative group duration-300 hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)] w-full max-w-[360px] sm:w-auto  ">
			<div className="absolute top-[10px] right-[10px] bg-gradient-to-r from-[#a90329] via-[#c44848] to-[#aa2238] px-2.5 py-1 tracking-widest rounded-[10px] shadow-[0_3px_10px_rgba(0,0,0,0.2)]  text-white uppercase font-semibold">
				HOT SALE
			</div>
			<div className="overflow-hidden flex flex-col justify-between">
				<Image imageUrl={product.images[0]} slug={product.slug}></Image>
				<Description
					title={product.title}
					description={product.description}
					slug={product.slug}
					price={product.price}
				/>
			</div>
		</div>
	);
};

const Description = ({
	title,
	description,
	slug,
	price,
}: {
	title: string;
	description: string;
	slug: string;
	price: number;
}) => {
	return (
		<div className="p-[20px]">
			<div className="text-sm font-light uppercase text-[#71717a] mb-[5px] tracking-widest">
				{title}
			</div>
			<h2 className="text-lg font-semibold text-[#18181b] m-[0_0_10px] tracking-tight">
				{slug.replaceAll("-", " ")}
			</h2>
			<p className="text-sm text-[#52525b] mb-[12px]">{description}</p>
			<Tag></Tag>
			<div className="flex justify-between items-center mb-[12px]">
				<Price price={price} />
				<Button />
			</div>
			<Rating />
		</div>
	);
};

const Tag = () => {
	return (
		<div className="flex gap-[6px] mb-[15px]">
			<span className="[font-size:10px] bg-[#f4f4f5] text-[#71717a] p-[3px_8px] rounded-[10px] [font-weight:500]">
				4K Display
			</span>
			<span className="[font-size:10px] bg-[#f4f4f5] text-[#71717a] p-[3px_8px] rounded-[10px] [font-weight:500]">
				16-Hour Battery
			</span>
			<span className="[font-size:10px]  bg-[#f4f4f5] text-[#71717a] p-[3px_8px] rounded-[10px] [font-weight:500]">
				Thunderbolt 4
			</span>
		</div>
	);
};
const Button = () => {
	return (
		<button className="btn">
			<span>Add to Cart</span>
			<CartIcon />
		</button>
	);
};

const Price = ({ price }) => {
	return (
		<div className="flex flex-col ">
			<span className="[font-weight:700] [font-size:13px] text-[#a1a1aa] mb-2">
				{price + 50}
			</span>
			<span className="font-bold text-lg">{"$" + price}</span>
		</div>
	);
};

const Rating = () => {
	return (
		<div className="meta">
			<div className="rating">
				<Star />
				<Star />
				<Star />
				<Star />
				<Star />
				<span className="rcount">245 Reviews</span>
			</div>
			<div className="stock">In Stock</div>
		</div>
	);
};

const Image = ({ imageUrl, slug }: { imageUrl: string, slug: string }) => {
	// const proxyUrl = 'https://corsproxy.io/?url=';

	// const proxiedUrl = proxyUrl + imageUrl;

	return (
		<div className="h-[200px]  overflow-hidden">
			<img
				className="w-full h-full object-cover transition-all duration-500 scale-[1.05]"
				src={`${imageUrl}`}
				alt={slug}
			/>
		</div>
	);
};

const Star = () => {
	return (
		<>
			<svg
				width="16"
				height="16"
				viewBox="0 0 24 24"
				fill="#FFD700"
				stroke="#FFD700"
				strokeWidth="0.5"
			>
				<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
			</svg>
		</>
	);
};

const CartIcon = () => {
	return (
		<>
			<svg
				className="icon"
				width="20"
				height="20"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
			>
				<path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
				<line x1="3" y1="6" x2="21" y2="6" />
				<path d="M16 10a4 4 0 01-8 0" />
			</svg>
		</>
	);
};
