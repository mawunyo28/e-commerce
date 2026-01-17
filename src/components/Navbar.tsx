const Navbar = ({}) => {
	return (
		<div className="flex  rounded-3xl justify-between items-center gap-4 bg-white  shadow-grey shadow-2xl px-8 py-2 my-4  mx-4 sticky ">
			<span className="text-4xl">Commerce</span>
			<div className="flex gap-4   items-center ">
				<a className="bg-blue-100 hover:cursor-pointer hover:bg-black hover:text-white rounded-xl px-2 py-2">
					Home
				</a>
				<a className=" bg-blue-100 hover:cursor-pointer hover:bg-black hover:text-white rounded-xl px-2 py-2">
					Shopping Cart
				</a>
				<a className="bg-blue-100 hover:cursor-pointer hover:bg-black hover:text-white rounded-xl px-2 py-2">
					About
				</a>
			</div>
			<input
				type="text"
				placeholder="search"
				className=" w-2xl  border-black outline-2 outline-black focus:outline-2 focus:outline-black rounded-3xl px-8"
			/>
			<div className="flex gap-8">
				<a className="hover:underline hover:cursor-pointer">Sign Up</a>
				<a className="hover:underline hover:cursor-pointer">Login</a>
			</div>
		</div>
	);
};

export default Navbar;
