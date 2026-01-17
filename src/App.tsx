import Content from "./components/Content";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<Routes>
				<Route path="/" element={<Home />}></Route>
			</Routes>
		</QueryClientProvider>
	);
}

function Home() {
	return (
		<div className="flex-col bg-white">
			<Navbar />
			<Content />
			<Footer />
		</div>
	);
}

export default App;
